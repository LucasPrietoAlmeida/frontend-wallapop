export function ErrorBox(message = 'Error') {
    const div = document.createElement('div');
    div.className = 'p-4 bg-red-100 text-red-700 rounded';
    div.textContent = message;
    return div;
}