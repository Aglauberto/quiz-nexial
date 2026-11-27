import { describe, expect, it } from 'vitest';
import { buildCheckoutUrl, parseUtms, validateCheckoutUrl } from './checkout';

describe('parseUtms', () => {
  it('captura apenas as 5 UTMs', () => {
    expect(
      parseUtms('?utm_source=meta&utm_medium=paid&utm_campaign=quiz&utm_content=ad1&utm_term=x&fbclid=abc'),
    ).toEqual({ utm_source: 'meta', utm_medium: 'paid', utm_campaign: 'quiz', utm_content: 'ad1', utm_term: 'x' });
  });
  it('ignora valores vazios', () => {
    expect(parseUtms('?utm_source=&utm_medium=%20')).toEqual({});
  });
});

describe('validateCheckoutUrl', () => {
  it('aceita https real', () => {
    expect(validateCheckoutUrl('https://pay.hotmart.com/ABC123')).toBe('https://pay.hotmart.com/ABC123');
  });
  it('rejeita vazio, inválido, http e domínios fictícios', () => {
    expect(validateCheckoutUrl('')).toBeNull();
    expect(validateCheckoutUrl(undefined)).toBeNull();
    expect(validateCheckoutUrl('checkout')).toBeNull();
    expect(validateCheckoutUrl('http://pay.site.com')).toBeNull();
    expect(validateCheckoutUrl('javascript:alert(1)')).toBeNull();
    expect(validateCheckoutUrl('https://example.com/checkout')).toBeNull();
  });
  it('permite http apenas em desenvolvimento', () => {
    expect(validateCheckoutUrl('http://localhost:3000/x', true)).toBe('http://localhost:3000/x');
  });
});

describe('buildCheckoutUrl', () => {
  const utms = { utm_source: 'meta', utm_campaign: 'quiz 2027' };
  it('acrescenta UTMs preservando parâmetros e hash existentes', () => {
    expect(buildCheckoutUrl('https://pay.site.com/p/1?off=abc#form', utms)).toBe(
      'https://pay.site.com/p/1?off=abc&utm_source=meta&utm_campaign=quiz+2027#form',
    );
  });
  it('não sobrescreve UTMs já presentes na URL configurada', () => {
    expect(buildCheckoutUrl('https://pay.site.com/p?utm_source=fixo', utms)).toBe(
      'https://pay.site.com/p?utm_source=fixo&utm_campaign=quiz+2027',
    );
  });
  it('sem UTMs, mantém a URL', () => {
    expect(buildCheckoutUrl('https://pay.site.com/p', {})).toBe('https://pay.site.com/p');
  });
});
