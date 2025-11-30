import { getToken } from './auth.js';

const BASE = 'http://127.0.0.1:8000';

async function request(path, opts = {}) {
    const url = BASE + path;
    const res = await fetch(url, opts);
    if (res.status === 204) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok) {
        const text = contentType.includes('application/json') ? await res.json() : await res.text();
        const err = new Error('API Error');
        err.info = text;
        err.status = res.status;
        throw err;
    }
    if (contentType.includes('application/json')) return res.json();
    return res.text();
}

export async function apiGet(path) {
    return request(path);
}

export async function apiPost(path, body = {}) {
    const token = getToken();
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return request(path, { method: 'POST', headers, body: JSON.stringify(body) });
}

export async function apiPut(path, body = {}) {
    const token = getToken();
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return request(path, { method: 'PUT', headers, body: JSON.stringify(body) });
}

export async function apiDelete(path) {
    const token = getToken();
    const headers = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return request(path, { method: 'DELETE', headers });
}

export async function apiUploadFile(formData) {
    const token = getToken();
    const headers = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return request('/upload', { method: 'POST', headers, body: formData });
}
