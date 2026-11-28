import { validateCheckoutUrl } from './checkout';

const env = import.meta.env;
const clean = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

const pixelId = clean(env.VITE_META_PIXEL_ID);

const DEFAULT_CHECKOUT_URL = 'https://plataforma-de-eventos-bb34d.goskip.app/evento/8jjuz0eknrpiszp';

/** Configuração com valores oficiais do evento, sobrescrevíveis via variáveis VITE_*. */
export const config = {
  checkoutUrl: validateCheckoutUrl(clean(env.VITE_CHECKOUT_URL) || DEFAULT_CHECKOUT_URL, env.DEV),
  eventDate: clean(env.VITE_EVENT_DATE) || '09 de dezembro de 2026',
  eventTime: clean(env.VITE_EVENT_TIME) || 'A partir das 13h',
  eventVenue: clean(env.VITE_EVENT_VENUE) || 'Edifício Giovanni Gronchi Offices Center',
  eventAddress: clean(env.VITE_EVENT_ADDRESS) || 'Av. Giovanni Gronchi, 6195',
  metaPixelId: /^\d{5,20}$/.test(pixelId) ? pixelId : '4682397725370806',
  sendResultAxis: clean(env.VITE_SEND_RESULT_AXIS).toLowerCase() === 'true',
  privacyUrl: clean(env.VITE_PRIVACY_URL) || '/privacidade.html',
  logoUrl: clean(env.VITE_BRAND_LOGO_URL) || '/logo.png',
  isDev: Boolean(env.DEV),
};
