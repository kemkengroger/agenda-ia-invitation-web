const configuredApiBase = document
    .querySelector('meta[name="agenda-api-base"]')
    ?.getAttribute('content')
    ?.trim();
const localHostname = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
const apiBase = configuredApiBase || (
    localHostname
    ? `${window.location.protocol}//${window.location.hostname}:8080/api/v1`
    : `${window.location.origin}/api/v1`
);
window.AGENDA_API_BASE = apiBase.replace(/\/+$/, '');
