/**
 * axiosConfig.js
 *
 * Shared Axios instance for all API service modules.
 * - Base URL sourced from VITE_API_BASE_URL (baked in at build time).
 * - Request interceptor logs all outgoing requests to the Antigravity console.
 * - Response error interceptor normalises backend validation errors from the
 *   GlobalExceptionHandler (400 fieldErrors map → readable message).
 *
 * Contract reference: CONTRACT.md — Base URL: /api/v1
 */

import axios from 'axios';

const BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8082/api/v1';

const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10_000, // 10 s — prevent hanging requests
});

// ── Request Interceptor ────────────────────────────────────────────────────────
// Logs every outgoing request for debugging in the Antigravity/DevTools console.
apiClient.interceptors.request.use(
    (config) => {
        console.debug(
            `[API →] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
            config.data ? config.data : '',
        );
        return config;
    },
    (error) => {
        console.error('[API request error]', error);
        return Promise.reject(error);
    },
);

// ── Response Interceptor ───────────────────────────────────────────────────────
// Normalises Spring Boot validation errors (400 with fieldErrors) into a single
// human-readable message so callers don't need to inspect the raw response.
apiClient.interceptors.response.use(
    (response) => {
        console.debug(
            `[API ←] ${response.status} ${response.config.url}`,
        );
        return response;
    },
    (error) => {
        const status = error.response?.status;
        const data = error.response?.data;

        // Spring Boot validation 400: { fieldErrors: { email: "must not be blank" } }
        if (status === 400 && data?.fieldErrors) {
            const messages = Object.entries(data.fieldErrors)
                .map(([field, msg]) => `${field}: ${msg}`)
                .join('; ');
            error.friendlyMessage = `Validation error — ${messages}`;
        } else if (status === 409) {
            error.friendlyMessage = data?.message || 'Conflict: a duplicate record may already exist.';
        } else if (status === 404) {
            error.friendlyMessage = data?.message || 'Record not found.';
        } else {
            error.friendlyMessage =
                data?.message || error.message || 'An unexpected error occurred.';
        }

        console.error(`[API ←] ${status ?? 'ERR'} ${error.config?.url}`, error.friendlyMessage);
        return Promise.reject(error);
    },
);

export default apiClient;
