# webOS Wisp

Wisp server for Scramjet / webOS Safari (`@mercuryworkshop/wisp-js`).

**Wisp URL after deploy:** `wss://YOUR-HOST/wisp/`

Repo: https://github.com/vxxahmaddawar-byte/webos-wisp

---

## Option 1 — Render.com (recommended if no Railway)

1. Open https://render.com → Sign up with **GitHub**
2. **New +** → **Web Service**
3. Connect repo **`webos-wisp`**
4. Settings:
   - **Runtime:** Node
   - **Build command:** `npm install`
   - **Start command:** `npm start`
   - **Instance type:** Free
5. Create Web Service → wait for deploy
6. Open your `https://….onrender.com` page → copy `wss://….onrender.com/wisp/`

Free tier may spin down when idle (first request can be slow).

---

## Option 2 — Replit (easy on iPad)

1. Open https://replit.com → Sign in with GitHub
2. **Create Repl** → **Import from GitHub** → `vxxahmaddawar-byte/webos-wisp`
3. Click **Run**
4. Open the webview / public URL
5. Use `wss://YOUR-REPL-HOST/wisp/`  
   (Replit URL format varies; check the address bar and add `/wisp/`)

---

## Option 3 — Koyeb

1. https://www.koyeb.com → GitHub login  
2. **Create App** → deploy from `webos-wisp`  
3. Start command: `npm start`  
4. Use `wss://YOUR-KOYEB-HOST/wisp/`

---

## Option 4 — Docker (any VPS)

```bash
docker build -t webos-wisp .
docker run -p 8080:8080 webos-wisp
```

---

## Local

```bash
npm install
npm start
```

`ws://localhost:8080/wisp/`

---

## Wire into webOS

```js
const WISP_URL = 'wss://YOUR-HOST/wisp/';
```
