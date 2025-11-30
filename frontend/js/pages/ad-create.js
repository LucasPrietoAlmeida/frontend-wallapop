import { apiPost, apiUploadFile } from '../api.js';
import { isLogged, getCurrentUser } from '../auth.js';

export default function AdCreatePage(main) {
    main.innerHTML = '';

    if (!isLogged()) {
        alert('Debes estar logado para crear un anuncio');
        location.hash = '#/';
        return;
    }

    const formHtml = `
        <div class="bg-white p-4 rounded shadow max-w-xl">
            <h2 class="text-xl font-bold mb-3">Crear anuncio</h2>
            <form id="adForm" class="space-y-3">
                <div>
                    <label class="block text-sm">Foto (opcional)</label>
                    <input type="file" name="photo" id="photo" accept="image/*" />
                </div>
                <div>
                    <label class="block text-sm">Nombre</label>
                    <input name="name" required class="w-full border px-2 py-1" />
                </div>
                <div>
                    <label class="block text-sm">Descripción</label>
                    <textarea name="description" required class="w-full border px-2 py-1"></textarea>
                </div>
                <div>
                    <label class="block text-sm">Precio</label>
                    <input name="price" type="number" required class="w-full border px-2 py-1" />
                </div>
                <div>
                    <label class="block text-sm">Tipo</label>
                    <select name="type" class="w-full border px-2 py-1">
                        <option value="sell">Venta</option>
                        <option value="buy">Compra</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm">Tags (separados por coma)</label>
                    <input name="tags" class="w-full border px-2 py-1" />
                </div>
                <div>
                    <button type="submit" id="submitBtn" class="px-4 py-2 bg-blue-600 text-white rounded">Crear</button>
                </div>
                <div id="msg" class="mt-2"></div>
            </form>
        </div>
    `;

    main.innerHTML = formHtml;

    const form = document.getElementById('adForm');
    const msg = document.getElementById('msg');

    form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        msg.textContent = '';

        const fd = new FormData(form);
        const name = fd.get('name').trim();
        const description = fd.get('description').trim();
        const price = parseFloat(fd.get('price'));
        const type = fd.get('type');
        const tags = (fd.get('tags') || '').split(',').map(t => t.trim()).filter(Boolean);

        const fileInput = document.getElementById('photo');
        let photoUrl = null;

        if (fileInput.files && fileInput.files.length > 0) {
            const fdata = new FormData();
            fdata.append('file', fileInput.files[0]);

            try {
                msg.textContent = 'Subiendo foto...';

                const uploadRes = await apiUploadFile(fdata);
                if (uploadRes?.path) {
                    photoUrl = uploadRes.path.replace(':///', '://').replace('//file', '/file');
                } else if (uploadRes?.url) {
                    photoUrl = uploadRes.url;
                } else if (uploadRes?.filename) {
                    photoUrl = `http://127.0.0.1:8000/uploads/${uploadRes.filename}`;
                } else {
                    photoUrl = null;
                }

            } catch (err) {
                msg.textContent = 'Error subiendo foto.';
                console.error(err);
                return;
            }
        }

        const user = getCurrentUser();

        const body = {
            name,
            description,
            price,
            type,
            photo: photoUrl, 
            tags,
            userId: user?.id ?? 1
        };

        try {
            msg.textContent = 'Creando anuncio...';
            await apiPost('/api/ads', body);
            location.hash = '#/';
        } catch (err) {
            msg.textContent = 'Error creando anuncio.';
            console.error(err);
        }
    });
}
