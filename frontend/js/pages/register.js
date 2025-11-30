import { apiPost } from '../api.js';

export default function RegisterPage(main) {
    main.innerHTML = `
        <div class="max-w-md bg-white p-4 rounded shadow">
            <h2 class="text-xl font-bold mb-2">Registro</h2>
            <form id="regForm" class="space-y-2">
                <input name="username" placeholder="Usuario" required class="w-full border px-2 py-1" />
                <input name="password" placeholder="Contraseña" type="password" required class="w-full border px-2 py-1" />
                <button type="submit" class="px-4 py-2 bg-green-600 text-white rounded">
                    Registrar
                </button>
            </form>
            <div id="msg" class="mt-2"></div>
        </div>
    `;

    const form = document.getElementById('regForm');
    const msg = document.getElementById('msg');

    form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(form);

        const body = {
            username: fd.get('username'),
            password: fd.get('password')
        };

        try {
            msg.textContent = 'Registrando...';

            const res = await apiPost('/auth/register', body);

            msg.textContent = 'Registrado correctamente. Ahora inicia sesión.';
            setTimeout(() => (location.hash = '#/login'), 1200);

        } catch (err) {
            msg.textContent = 'Error registrando.';
            console.error(err);
        }
    });
}
