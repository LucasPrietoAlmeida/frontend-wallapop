export function AdCard(ad) {
    const div = document.createElement('div');
    div.className = 'ad-card bg-white p-4 rounded shadow mb-3 cursor-pointer flex space-x-4';
    div.innerHTML = `
        <div class="w-32 h-24 bg-gray-100 flex items-center justify-center overflow-hidden">
            ${ad.photo ?
                `<img src="${ad.photo}" class="object-cover w-full h-full" />` :
                '<span class="text-sm text-gray-500">Sin foto</span>'}
        </div>
        <div class="flex-1">
            <h3 class="text-lg font-semibold">${ad.name}</h3>
            <p class="text-sm text-gray-600">${ad.description?.slice(0,120) ?? ''}</p>
            <div class="mt-2 flex items-center justify-between">
                <span class="font-bold">${ad.price} €</span>
                <span class="text-xs py-1 px-2 rounded ${ad.type==='sell' ? 'bg-green-100' : 'bg-blue-100'}">${ad.type==='sell' ? 'Venta' : 'Compra'}</span>
            </div>
        </div>
    `;
    div.addEventListener('click', () => location.hash = `#/ads/${ad.id}`);
    return div;
}
