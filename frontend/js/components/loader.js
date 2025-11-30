export function Loader() {
    const div = document.createElement('div');
    div.className = 'p-4 text-center';
    div.innerHTML = `<div class="inline-block animate-spin border-4 border-gray-300 border-t-blue-600 rounded-full w-8 h-8"></div>`;
    return div;
}
