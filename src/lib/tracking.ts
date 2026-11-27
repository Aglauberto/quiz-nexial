import { config } from './config';
import { loadLocal, loadSession, saveLocal, saveSession } from './storage';

/**
 * Integração Meta Pixel (ID 4682397725370806):
 * - Carrega fbevents.js uma única vez na abertura do SPA (sem duplicar em trocas internas de tela).
 * - Dispara PageView (padrão), QuizStart (personalizado, 1x por sessão), InitiateCheckout (padrão, com value/currency).
 * - Nenhum texto de resposta ou dado pessoal é enviado.
 * - Purchase NUNCA é disparado aqui: deve vir somente da confirmação real de pagamento no checkout/CAPI com event_id.
 */

export type TrackEvent =
  | 'PageView'
  | 'QuizStart'
  | 'QuizQuestionAnswered'
  | 'QuizMidpoint'
  | 'QuizComplete'
  | 'QuizResultViewed'
  | 'CheckoutClick';

type Params = Record<string, string | number>;
type Consent = 'granted' | 'denied';
interface QueuedEvent {
  name: TrackEvent;
  params: Params;
  eventId: string;
}

const CONSENT_KEY = 'nexial_consent_v1';
const SENT_KEY = 'nexial_tracked_v1';
export const OPEN_CONSENT_EVENT = 'nexial:open-consent';

/** Eventos padrão da Meta; os demais são registrados via trackCustom. */
const META_STANDARD: Partial<Record<TrackEvent, string>> = {
  PageView: 'PageView',
  CheckoutClick: 'InitiateCheckout',
};

const pageOnce = new Set<string>();
let pixelReady = false;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FbqWindow = Window & { fbq?: any; _fbq?: any; dataLayer?: unknown[] };
const w = () => window as FbqWindow;

function uid(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function ensurePixel(): void {
  if (pixelReady || !config.metaPixelId) return;
  const win = w();
  if (!win.fbq) {
    // Snippet oficial do Meta Pixel, sem duplicar carregamento no SPA.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const n: any = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue.push(args);
    };
    win.fbq = n;
    if (!win._fbq) win._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const first = document.getElementsByTagName('script')[0];
    if (first?.parentNode) first.parentNode.insertBefore(s, first);
    else document.head.appendChild(s);
  }
  win.fbq('init', config.metaPixelId);
  pixelReady = true;
}

function send(evt: QueuedEvent): void {
  const win = w();
  (win.dataLayer = win.dataLayer || []).push({ event: evt.name, ...evt.params, event_id: evt.eventId });
  if (!pixelReady || !win.fbq) return;
  const standard = META_STANDARD[evt.name];
  if (standard) win.fbq('track', standard, evt.params, { eventID: evt.eventId });
  else win.fbq('trackCustom', evt.name, evt.params, { eventID: evt.eventId });
}

export function getConsent(): Consent | null {
  const v = loadLocal<string>(CONSENT_KEY);
  return v === 'granted' || v === 'denied' ? v : null;
}

export function setConsent(value: Consent): void {
  saveLocal(CONSENT_KEY, value);
  if (value === 'granted') {
    ensurePixel();
    if (pixelReady) w().fbq?.('consent', 'grant');
  } else if (pixelReady) {
    w().fbq?.('consent', 'revoke');
  }
}

export function initTracking(): void {
  if (getConsent() !== 'denied') ensurePixel();
}

/**
 * @param once  chave de deduplicação. scope 'session' (padrão) = uma vez por sessão;
 *              'page' = uma vez por carregamento de página.
 */
export function track(
  name: TrackEvent,
  params?: Params,
  opts?: { once?: string; scope?: 'page' | 'session' },
): void {
  if (getConsent() === 'denied') return;

  if (opts?.once) {
    if (opts.scope === 'page') {
      if (pageOnce.has(opts.once)) return;
      pageOnce.add(opts.once);
    } else {
      const sent = new Set(loadSession<string[]>(SENT_KEY) ?? []);
      if (sent.has(opts.once)) return;
      sent.add(opts.once);
      saveSession(SENT_KEY, [...sent]);
    }
  }

  ensurePixel();
  const evt: QueuedEvent = { name, params: params ?? {}, eventId: uid() };
  if (config.isDev) console.info('[tracking]', name, evt.params);
  send(evt);
}

export function openConsentPreferences(): void {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
