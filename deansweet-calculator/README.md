# Dean Sweet PT — Takeaway Calculator

Lead magnet calculator: finds daily calorie + protein target, builds a fast food order, shows how it fits.

Built with React + Vite.

---

## Quick deploy to Vercel (recommended)

### 1. Push this folder to GitHub

Create a new repo on github.com (e.g. `deansweet-calculator`). Then in terminal, from this folder:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/deansweet-calculator.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Select the `deansweet-calculator` repo → click **Import**
4. Vercel auto-detects Vite → click **Deploy**
5. Wait ~30 seconds
6. You'll get a URL like `deansweet-calculator.vercel.app`

### 3. Embed in Wix

1. Edit your Wix page at `deansweetpt.com/calculator`
2. Add an **Embed → HTML iFrame** element
3. Paste your Vercel URL
4. Set height to `1600px` (can adjust later)
5. Set width to `100%`
6. Publish

---

## Before going live — update the webhook

Open `src/App.jsx` and find this line:

```js
await fetch("https://hook.make.com/YOUR_WEBHOOK_ID", {
```

Replace `https://hook.make.com/YOUR_WEBHOOK_ID` with your actual Make.com webhook URL, commit + push to GitHub, and Vercel will auto-redeploy.

---

## Run locally (for testing changes)

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`.

---

## Making changes later

1. Edit `src/App.jsx` locally (or directly on GitHub for quick tweaks)
2. Commit + push → Vercel redeploys automatically in ~30 seconds
3. Hard refresh the Wix page to see updates (the iFrame caches)

---

## Optional: custom subdomain

Instead of `deansweet-calculator.vercel.app`, you can use something like `calculator.deansweetpt.com`:

1. In Vercel project → **Settings → Domains**
2. Add `calculator.deansweetpt.com`
3. Vercel shows you a DNS record to add in your domain provider (e.g. GoDaddy, Namecheap)
4. Add the CNAME, wait a few minutes, it's live on your own domain
