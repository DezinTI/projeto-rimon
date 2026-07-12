# SPEC — Plataforma Grátis (Vitrine Digital Rimon Calçados & Vestuários)

**Status:** Aguardando confirmação final do Erick (D-07) antes de gerar `PLAN.md`.
**Metodologia:** SDD (Spec-Driven Development) — Etapa 1 de 3.
**Revisão:** v2 — atualizada com dados reais do Instagram [@rimonvest](https://www.instagram.com/rimonvest).

---

## 0. Documentos de Referência

| Documento | Conteúdo relevante |
|---|---|
| Proposta Comercial (`proposta Erick (1).pdf`) | Comparativo Grátis vs Pago, fluxos, custos de infra, prós/contras, glossário técnico |
| Diagrama de Fluxo | Mapa visual dos dois modelos — Grátis (esquerda) e Pago (direita, Admin + Cliente) |
| Instagram [@rimonvest](https://www.instagram.com/rimonvest) | Nome real da loja, bio, marcas parceiras, categoria de negócio, referência de produto |
| Logo Rimon (PNG) | Identidade visual — cor de marca extraída via análise de pixel |

### 0.1 Mapeamento: Diagrama → Telas desta spec

```
[Diagrama]                          [Spec — telas/estados]
─────────────────────────────────────────────────────────────
Itens + Cat. Digital          →     Landing Page + Catálogo
Escolher itens                →     Detalhe do Item (tamanho/cor)
Escolheu sapato?              →     Decisão do visitante
  └─ Não → volta navegação    →     Retorno ao Catálogo
  └─ Sim → pedido via WhatsApp →    Resumo do Pedido → link wa.me
```

### 0.5 Dados confirmados via Instagram (@rimonvest)

| Campo | Valor confirmado |
|---|---|
| Nome oficial da loja | **Rimon Calçados & Vestuários** |
| Bio / posicionamento | "Vestindo sucesso, calçando confiança." |
| Cor de marca | `#7A0D1B` — bordô/vinho escuro |
| Marcas parceiras | Ipanema, KLIN, Molekinho, Molekinha, Beira Rio, Via Uno, Vizzano |

---

## 8. Decisões em Aberto

| # | Decisão | Status |
|---|---|---|
| D-01 | Número do WhatsApp | ⏳ Pendente |
| D-02 | Cor de destaque | ✅ bordô `#7A0D1B` + dourado `#C99A4B` |
| D-03 | Nome da loja | ✅ Rimon Calçados & Vestuários |
| D-04 | Quantidade inicial de produtos | ⏳ Pendente |
| D-05 | Fotos dos produtos | ⏳ Pendente |
| D-06 | Navegação interna | ✅ hash-based |
| D-07 | Linha masculina? | ⏳ Pendente |
| D-08 | Open Graph | ⏳ Pendente |

---

*Implementação iniciada em 11/07/2026 — versão simplificada HTML/CSS/JS para Netlify.*
