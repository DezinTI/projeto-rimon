# Rimon Calçados & Vestuários — Vitrine Digital

Site estático para Netlify. Catálogo de calçados com pedido via WhatsApp.

## Deploy na Netlify

1. Crie um site novo em [netlify.com](https://www.netlify.com)
2. Arraste a pasta do projeto ou conecte ao Git
3. **Build command:** (vazio)
4. **Publish directory:** `.` (raiz)
5. Deploy

URL gratuita: `sualoja.netlify.app`

## Configurar WhatsApp

Edite `js/config.js` e troque o número:

```js
whatsappNumero: '5511999999999', // DDI + DDD + número, só dígitos
```

## Atualizar catálogo

Edite `data/produtos.json`:

- Adicione/remova produtos no array `produtos`
- Coloque fotos em `assets/images/produtos/` (WebP ou SVG)
- Atualize preços, tamanhos e cores

Depois, faça novo deploy (ou push no Git se conectado).

## Estrutura

```
index.html          → página principal
css/style.css       → estilos
js/config.js        → WhatsApp + dados da loja
js/app.js           → lógica (catálogo, produto, confirmação)
data/produtos.json  → catálogo de produtos
```

## Testar localmente

```bash
npx serve .
```

Abra `http://localhost:3000` — o `fetch` do JSON precisa de servidor local (não abra `index.html` direto no arquivo).

## Pendências do Erick

- [ ] Número real do WhatsApp (D-01)
- [ ] Fotos reais dos produtos (D-05)
- [ ] Confirmar se há linha masculina (D-07)
