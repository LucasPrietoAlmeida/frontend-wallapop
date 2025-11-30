import AdsListPage from './pages/ads-list.js';
import LoginPage from './pages/login.js';
import RegisterPage from './pages/register.js';
import AdDetailPage from './pages/ad-detail.js';
import AdCreatePage from './pages/ad-create.js';

export function router() {
    const main = document.getElementById('app');
    const hash = location.hash || '#/';
    main.innerHTML = '';
    try {
        if (hash.startsWith('#/login')) return LoginPage(main);
        if (hash.startsWith('#/register')) return RegisterPage(main);
        if (hash.startsWith('#/ads/create')) return AdCreatePage(main);
        if (hash.startsWith('#/ads/')) {
            const id = hash.split('/')[2];
            return AdDetailPage(main, id);
        }
        return AdsListPage(main);
    } catch (err) {
        main.innerHTML = `<p class="text-red-600">Error cargando la página: ${err.message}</p>`;
    }
}
