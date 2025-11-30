import { apiPost } from '../api.js';
import { saveToken } from '../auth.js';

export default function LoginPage(main) {
    main.innerHTML = `
        <div class="max-w-md bg-white p-4 rounded shadow">
            <h2 class="text-xl font-bold mb-2">Login</h2>
            <form id="loginForm" class="space-y-2">
                <input name="username" placeholder="Usuario" required class="w-full border px-2 py-1" />
                <input name="password" placeholder="Contraseña" type="password" required class="w-full border px-2 py-1" />
                <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded">Entrar</button>
            </form>
            <div id="msg" class="mt-2"></div>
        </div>
    `;

    const form = document.getElementById('loginForm');
    const msg = document.getElementById('msg');

    form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(form);
        const body = {
            username: fd.get('username'),
            password: fd.get('password')
        };

        try {
            msg.textContent = 'Entrando...';

            const res = await apiPost('/auth/login', body);

            const token = res.accessToken || res.token || res.jwt;

            if (token) {
                saveToken(token);
                location.hash = '#/';
            } else {
                msg.textContent = 'Respuesta inválida del servidor';
                console.error("Respuesta inesperada del backend:", res);
            }

        } catch (err) {
            msg.textContent = 'Error en login.';
            console.error(err);
        }
    });
}
