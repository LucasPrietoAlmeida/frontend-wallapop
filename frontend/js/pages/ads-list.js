import { apiGet } from '../api.js';
import { Loader } from '../components/loader.js';
import { ErrorBox } from '../components/error.js';
import { AdCard } from '../components/ad-card.js';

export default async function AdsListPage(main) {
    main.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'mb-4 flex justify-between items-center';
    header.innerHTML = `
        <div>
            <input id="search" placeholder="Buscar anuncios..." class="px-3 py-2 border rounded" />
            <button id="btnSearch" class="ml-2 px-3 py-2 bg-blue-500 text-white rounded">Buscar</button>
        </div>
        <div>
            <button id="btnRefresh" class="px-3 py-2 border rounded">Recargar</button>
        </div>
    `;
    main.appendChild(header);

    const listContainer = document.createElement('div');
    main.appendChild(listContainer);

    const pagination = document.createElement('div');
    pagination.className = 'flex justify-between mt-4';
    pagination.innerHTML = `
        <button id="prevPage" class="px-3 py-2 bg-gray-200 rounded">Anterior</button>
        <span id="pageNumber" class="font-bold"></span>
        <button id="nextPage" class="px-3 py-2 bg-gray-200 rounded">Siguiente</button>
    `;
    main.appendChild(pagination);

    let currentPage = 1;
    let currentQuery = '';

    async function load() {
        listContainer.innerHTML = '';
        listContainer.appendChild(Loader());

        try {
            const params = new URLSearchParams();
            params.set('_page', currentPage);
            params.set('_limit', 10);
            if (currentQuery) params.set('q', currentQuery);
            
            const ads = await apiGet(`/api/ads?${params.toString()}`);
            
            listContainer.innerHTML = '';
            document.getElementById('pageNumber').textContent = `Página ${currentPage}`;
            
            if (!ads || ads.length === 0) {
                listContainer.innerHTML = '<p>No hay anuncios.</p>';
                return;
            }
            
            ads.forEach(ad => listContainer.appendChild(AdCard(ad)));
            
            document.getElementById('prevPage').disabled = currentPage === 1;
            document.getElementById('nextPage').disabled = ads.length < 10;
        } catch (err) {
            listContainer.innerHTML = '';
            listContainer.appendChild(ErrorBox('Error cargando anuncios.'));
        }
    }

    document.getElementById('btnSearch').addEventListener('click', () => {
        currentQuery = document.getElementById('search').value.trim();
        currentPage = 1;
        load();
    });

    document.getElementById('btnRefresh').addEventListener('click', () => {
        currentQuery = '';
        currentPage = 1;
        load();
    });

    document.getElementById('prevPage').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            load();
        }
    });

    document.getElementById('nextPage').addEventListener('click', () => {
        currentPage++;
        load();
    });

    load();
}
