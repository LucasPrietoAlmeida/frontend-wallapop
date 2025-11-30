export function createEl(tag = 'div', props = {}, html = '') {
    const el = document.createElement(tag);
    Object.entries(props).forEach(([k,v]) => {
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else el.setAttribute(k, v);
    });
    if (html) el.innerHTML = html;
    return el;
    }

    export function parseJwt(token) {
    if (!token) return null;
    try {
        const payload = token.split('.')[1];
        const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
        return JSON.parse(decodeURIComponent(escape(json)));
    } catch (e) {
        return null;
    }
}
