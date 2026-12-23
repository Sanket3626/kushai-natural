# Deploy Kushai Naturals to Render (free static hosting)

## 1. Prepare files
Keep `index.html`, `styles.css`, `engine3d.js`, `app.js`, `privacy.html`, `README.md`, and the `assets` folder together from `kushai_organics_site/`.

## 2. Create a GitHub repository
1. Sign in at https://github.com/.
2. Create a new repository named `kushai-naturals`.
3. Upload all extracted site files into the repository root (`index.html` must be at the root, not inside an extra nested folder).

## 3. Create a Render Static Site
1. Sign in at https://render.com/ and connect GitHub.
2. Select **New → Static Site**.
3. Select the `kushai-naturals` repository and branch `main`.
4. Set **Build Command** to blank (no build required).
5. Set **Publish Directory** to `.`.
6. Deploy the site. Choose a site name containing `kushai-naturals` if available.

## 4. Check after deployment
- Open the public URL on a phone and a computer.
- Test the 3D hero drag/tap interaction and `EN | मराठी | हिन्दी` language switcher.
- Test category filters, adding products & combos to the Order Basket, and the WhatsApp order message to `+91 93569 66488`.
- Test Google Maps and WhatsApp Catalog links.
- Confirm HTTPS is active.
