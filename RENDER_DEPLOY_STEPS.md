# Deploy Kushai Naturals to Vercel or Render

## Vercel (Recommended — Automatic via GitHub)
1. Push `kushai_organics_site/` to `Sanket3626/kushai-naturals` (`main`).
2. `vercel.json` automatically configures **Framework Preset: `vite`**, **Build Command: `npm run build`**, and **Output Directory: `dist`**.
3. If Vercel ever shows an older cached preset in **Project Settings → Build and Deployment**, set:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`

## Render Static Site (Alternative Free Hosting)
1. Connect GitHub repository `kushai-naturals` (`main`).
2. Set **Build Command** to `npm install && npm run build`.
3. Set **Publish Directory** to `dist`.
4. Deploy Static Site.

