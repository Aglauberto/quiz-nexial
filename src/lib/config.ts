import { validateCheckoutUrl } from './checkout';

const env = import.meta.env;
const clean = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

const pixelId = clean(env.VITE_META_PIXEL_ID);

/** Configuração vinda de variáveis de ambiente. Campos vazios = pendentes (nunca inventar). */
export const config = {
  checkoutUrl: validateCheckoutUrl(clean(env.VITE_CHECKOUT_URL), env.DEV),
  eventDate: clean(env.VITE_EVENT_DATE) || '12 de dezembro',
  eventTime: clean(env.VITE_EVENT_TIME),
  eventVenue: clean(env.VITE_EVENT_VENUE),
  eventAddress: clean(env.VITE_EVENT_ADDRESS),
  metaPixelId: /^\d{5,20}$/.test(pixelId) ? pixelId : '4682397725370806',
  sendResultAxis: clean(env.VITE_SEND_RESULT_AXIS).toLowerCase() === 'true',
  privacyUrl: clean(env.VITE_PRIVACY_URL) || '/privacidade.html',
  logoUrl: clean(env.VITE_BRAND_LOGO_URL) || '/logo.png',
  isDev: Boolean(env.DEV),
};
