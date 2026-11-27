# Quiz Instituto Nexial: O Novo Jogo do Mercado Contábil

Quiz de diagnóstico (6 perguntas) que leva o dono de pequeno escritório contábil a um resultado personalizado e à oferta da imersão presencial de R$ 97. Sem captura de lead.

**Stack:** Vite + React 18 + TypeScript. Site 100% estático (pasta `dist/`).

## Rodar localmente

```bash
npm install
cp .env.example .env      # preencha o que já estiver confirmado
npm run dev               # http://localhost:5173
npm test                  # testes de pontuação, UTMs e checkout
npm run build             # gera dist/ (avisa campos pendentes)
npm run preview           # serve o build
```

> Windows/PowerShell com scripts bloqueados: use `npm.cmd` no lugar de `npm`.

## Deploy

Qualquer hospedagem estática (Vercel, Netlify, Cloudflare Pages, S3...):

- Comando de build: `npm run build` · Pasta de saída: `dist`
- Configure as variáveis `VITE_*` no painel da hospedagem **antes** do build (são embutidas no build).
- `public/404.html` é a página de erro.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Perguntas e opções | `src/data/questions.ts` |
| Tela inicial e reflexão (após Q4) | `src/data/content.ts` |
| Textos dos 4 resultados e pontos secundários | `src/data/results.ts` |
| Oferta, palestrantes e depoimentos (opcionais) | `src/data/offer.ts` |
| Regra de pontuação | `src/lib/scoring.ts` |
| Cores e fontes | variáveis no topo de `src/styles.css` |
| Política de privacidade (modelo) | `public/privacidade.html` |

## Pontuação (heurística)

- Perguntas (6): Dono, Desafio 2026, Rentabilidade, Tempo, Honorários, Prioridade 2027. A pergunta original de serviços complementares foi removida.
- Eixos: `operacao` (Dono + Tempo), `rentabilidade` (Rentabilidade + Honorários), `crescimento` (só pelas categorias declaradas), índices A=0…D=3.
- Desafio 2026 e Prioridade 2027 são categorias, não gravidade: somam +2 apenas ao eixo escolhido.
- Empate: eixo da Prioridade 2027 → eixo do Desafio 2026 → operação/rentabilidade/crescimento.
- Dono, Rentabilidade, Tempo e Honorários todas “A” → resultado positivo **Gestão relativamente estruturada**.
- Respostas quase todas “A” mostram um aviso de “aperfeiçoamento, não crise”.
- Pontos secundários (até 2) aparecem só quando há respostas que os sustentam.

## Rastreamento

O Pixel Meta só carrega após o consentimento. Eventos: `PageView`, `QuizStart`, `QuizQuestionAnswered` (só `question_number`), `QuizMidpoint`, `QuizComplete`, `QuizResultViewed` (eixo só se `VITE_SEND_RESULT_AXIS=true`), `CheckoutClick` (enviado à Meta como `InitiateCheckout`). Cada evento é enviado uma vez por sessão e tem `eventID`.

**`Purchase` não é disparado pelo quiz.** Ele deve vir da plataforma de checkout (pixel/CAPI), somente com compra confirmada, usando `event_id` para deduplicar.

As UTMs (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) da URL de entrada são guardadas na sessão e anexadas ao link do checkout, sem sobrescrever parâmetros já existentes na URL configurada.

## ⚠️ Pendências antes de publicar

| Campo | Variável / arquivo | Sem isso… |
| --- | --- | --- |
| URL real do checkout (https) | `VITE_CHECKOUT_URL` | botão fica desabilitado: “Checkout a configurar” |
| Data e horário | `VITE_EVENT_DATE`, `VITE_EVENT_TIME` | aparece “A confirmar” |
| Local e endereço em São Paulo | `VITE_EVENT_VENUE`, `VITE_EVENT_ADDRESS` | aparece “Endereço a confirmar” |
| Pixel Meta (e CAPI na plataforma de checkout) | `VITE_META_PIXEL_ID` | nenhum rastreamento é feito |
| Identidade visual / logotipo | `VITE_BRAND_LOGO_URL` + `src/styles.css` | visual neutro, nome em texto |
| Palestrantes, fotos e depoimentos reais | `src/data/offer.ts` | a seção não aparece |
| Domínio, og:image e og:url | `index.html` | compartilhamento sem imagem |
| Política de privacidade e responsável pelos dados | `public/privacidade.html` | modelo com campos `[A PREENCHER]` |

Nada disso foi inventado: onde não há dado real, o app mostra o estado pendente.
