const TOKEN_KEY = 'wallapop_token';

import { parseJwt } from './utils.js';

export function saveToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function isLogged() {
    return !!getToken();
}

export function logout() {
    localStorage.removeItem(TOKEN_KEY);
    location.hash = '#/';
}

export function getCurrentUser() {
    const token = getToken();
    const payload = parseJwt(token);
    if (!payload) return null;
    return {
        id: payload.userId ?? payload.id ?? payload.sub ?? null,
        username: payload.username ?? payload.user ?? null,
        raw: payload
    };
}
