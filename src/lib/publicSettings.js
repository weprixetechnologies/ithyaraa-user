const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://backend.ithyaraa.com/api';

export const DEFAULT_PUBLIC_SETTINGS = {
    shipping_fee: '50',
    free_shipping_enabled: 'true',
    free_shipping_threshold: '999',
    cod_handling_fee: '8',
    contact_email: 'support@ithyaraa.com',
    contact_phone: '+91 1234567890',
    contact_address: '123 Shopping Street, City, State 12345',
};

let cachedSettings = null;
let inFlightPromise = null;

export async function getPublicSettings() {
    if (cachedSettings) return cachedSettings;
    if (inFlightPromise) return inFlightPromise;

    inFlightPromise = fetch(`${API_BASE}/settings`)
        .then((res) => (res.ok ? res.json() : null))
        .then((json) => {
            if (json?.success && json.data) {
                cachedSettings = { ...DEFAULT_PUBLIC_SETTINGS, ...json.data };
                return cachedSettings;
            }
            return DEFAULT_PUBLIC_SETTINGS;
        })
        .catch(() => DEFAULT_PUBLIC_SETTINGS)
        .finally(() => {
            inFlightPromise = null;
        });

    return inFlightPromise;
}
