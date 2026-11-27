import { config } from './config';
import { loadLocal, loadSession, saveLocal, saveSession } from './storage';

/**
 * Rastreamento com consentimento:
 * - O Pixel Meta só é carregado depois que o visitante aceita.
 * - Eventos anteriores ao consentimento ficam em memória e são enviados se ele aceitar;
 *   se recusar, são descartados.
 * - Nenhum texto de resposta ou dado pessoal é enviado; apenas o número da pergunta.
 * - Purchase NUNCA é disparado aqui: deve vir do checkout (pixel da plataforma / CAPI
 *   com event_id para deduplicação), somente com compra confirmada.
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

/** Eventos padrão da Meta quando adequados; os demais vão como eventos personalizados. */
const META_STANDARD: Partial<Record<TrackEvent, string>> = {
  PageView: 'PageView',
  CheckoutClick: 'InitiateCheckout',
};

const pageOnce = new Set<string>();
let pending: QueuedEvent[] = [];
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
    // Snippet oficial do Meta Pixel, em TypeScript.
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
    document.head.appendChild(s);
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

function flush(): void {
  const queue = pending;
  pending = [];
  queue.forEach(send);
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
    flush();
  } else {
    pending = [];
    if (pixelReady) w().fbq?.('consent', 'revoke');
  }
}

export function initTracking(): void {
  if (getConsent() === 'granted') ensurePixel();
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

  const evt: QueuedEvent = { name, params: params ?? {}, eventId: uid() };
  if (config.isDev) console.info('[tracking]', name, evt.params);

  const consent = getConsent();
  if (consent === 'granted') send(evt);
  else if (consent === null && pending.length < 50) pending.push(evt);
}

export function openConsentPreferences(): void {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
