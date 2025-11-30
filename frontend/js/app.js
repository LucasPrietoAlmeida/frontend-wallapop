import { router } from './router.js';
import { isLogged, getCurrentUser, logout } from './auth.js';

function renderHeaderControls() {
    const header = document.querySelector('header .container');
    let right = header.querySelector('.header-right');
    if (!right) {
        right = document.createElement('div');
        right.className = 'header-right flex items-center space-x-4';
        header.appendChild(right);
    }
    right.innerHTML = '';
    if (isLogged()) {
        const user = getCurrentUser();
        const span = document.createElement('span');
        span.textContent = user?.username ?? 'Usuario';
        right.appendChild(span);
        const btn = document.createElement('button');
        btn.className = 'px-3 py-1 bg-red-500 text-white rounded';
        btn.textContent = 'Salir';
        btn.addEventListener('click', () => {
            logout();
            renderHeaderControls();
            router();
        });
        right.appendChild(btn);
    } else {
        const a1 = document.createElement('a');
        a1.href = '#/login';
        a1.textContent = 'Login';
        a1.className = 'text-blue-600';
        right.appendChild(a1);
        const a2 = document.createElement('a');
        a2.href = '#/register';
        a2.textContent = 'Registro';
        a2.className = 'text-blue-600';
        right.appendChild(a2);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    renderHeaderControls();
    router();
});
window.addEventListener('hashchange', () => {
    renderHeaderControls();
    router();
});
