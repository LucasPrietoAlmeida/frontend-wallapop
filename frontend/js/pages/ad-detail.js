import { apiGet, apiDelete } from '../api.js';
import { Loader } from '../components/loader.js';
import { ErrorBox } from '../components/error.js';
import { isLogged, getCurrentUser, getToken } from '../auth.js';

export default async function AdDetailPage(main, id) {
    main.innerHTML = '';
    const container = document.createElement('div');
    main.appendChild(container);
    container.appendChild(Loader());

    try {
        const ad = await apiGet(`/api/ads/${id}`);
        if (!ad) {
            container.innerHTML = '<p>Anuncio no encontrado.</p>';
            return;
        }
        container.innerHTML = `
            <div class="bg-white p-4 rounded shadow">
                <h2 class="text-2xl font-bold">${ad.name}</h2>
                <div class="mt-3">
                    ${ad.photo ? `<img src="${ad.photo}" alt="${ad.name}" class="w-64 h-48 object-cover" />` : '<div class="w-64 h-48 bg-gray-100 flex items-center justify-center">Sin foto</div>'}
                </div>
                <p class="mt-3 text-gray-700">${ad.description}</p>
                <p class="mt-2 text-lg font-semibold">${ad.price} €</p>
                <p class="mt-2">Tipo: ${ad.type === 'sell' ? 'Venta' : 'Compra'}</p>
                <div id="controls" class="mt-4"></div>
            </div>
        `;

        const current = getCurrentUser();
        const controls = document.getElementById('controls');
        if (isLogged() && current && (String(current.id) === String(ad.userId))) {
            const btnDel = document.createElement('button');
            btnDel.className = 'px-3 py-2 bg-red-500 text-white rounded';
            btnDel.textContent = 'Eliminar anuncio';
            btnDel.addEventListener('click', async () => {
            if (!confirm('¿Seguro que quieres eliminar este anuncio?')) return;
                try {
                    await apiDelete(`/api/ads/${id}`);
                    location.hash = '#/';
                } catch (err) {
                    controls.appendChild(ErrorBox('Error borrando anuncio.'));
                }
            });
            controls.appendChild(btnDel);
        }
    } catch (err) {
        container.innerHTML = '';
        container.appendChild(ErrorBox('Error cargando anuncio.'));
        console.error(err);
    }
}
