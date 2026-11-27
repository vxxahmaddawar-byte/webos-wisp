# webOS Wisp

Public Wisp server for Scramjet / webOS Safari, using [@mercuryworkshop/wisp-js](https://www.npmjs.com/package/@mercuryworkshop/wisp-js).

## Wisp URL (after deploy)

```text
wss://YOUR-HOST/wisp/
```

## Deploy on Railway (from iPad)

1. Open [railway.app](https://railway.app) in Safari → login with GitHub  
2. **New Project** → **Deploy from GitHub repo** → choose `webos-wisp`  
3. Railway detects Node and runs `npm start`  
4. Open the generated domain → you should see **online**  
5. Copy the `wss://…/wisp/` URL shown on the page  

## Local

```bash
npm install
npm start
```

Then: `ws://localhost:8080/wisp/`

## Wire into webOS Safari

In the browser config / `WISP_URL`:

```js
const WISP_URL = 'wss://YOUR-HOST/wisp/';
```

## Notes

- Needs a host that supports **WebSockets** (Railway does)  
- Prefer **HTTPS** so the browser can use **wss://**  
- Public Wisp = shared tunnel; rate limits / abuse controls may apply on free tiers  
