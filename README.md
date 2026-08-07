# 🎨 AnimeGen Studio — `vendouple/seedream-5-lite` Anime Art Generator

[![GitHub Pages Mobile-Ready](https://img.shields.io/badge/GitHub%20Pages-Mobile--Ready-10B981)](https://pages.github.com)
[![Pollinations.ai Image Gen](https://img.shields.io/badge/Pollinations.ai-seedream--5--lite-ff69b4)](https://pollinations.ai)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

A lightweight, **100% mobile-ready GitHub Pages web application** for generating stunning anime art and illustrations powered by **`vendouple/seedream-5-lite`**, **`FLUX.1-dev`**, and **`Turbo`** via [Pollinations.ai](https://pollinations.ai).

---

## 📱 Deploy from Your Phone to GitHub Pages (2 Minutes)

You can deploy this entire anime art studio **directly from your phone browser** in under 2 minutes:

1. Open your repository on **github.com** on your phone.
2. Tap **Settings** ➔ **Pages**.
3. Under **Build and deployment** ➔ **Source**, select **Deploy from a branch**.
4. Choose **`main` (or `arena/019fda63-animegen`) branch** and **`/ (root)` folder**, then tap **Save**.
5. Within 60 seconds, your Anime Art Studio will be live at:  
   `https://<your-username>.github.io/animegen/`

---

## 🔑 How to Use Your `POLLINATIONS_API_KEY` Secret

This app supports **Pollinations.ai's Free Tier** out of the box without any key! However, if you want to use your personal **`POLLINATIONS_API_KEY`** for higher limits or private generations, you have two simple options:

### Method 1: Mobile Settings Modal (Instant & 100% Private on Your Phone)
* Tap the **⚙️ Settings icon** in the top navigation bar of your deployed app.
* Paste your `POLLINATIONS_API_KEY`. It is stored **securely & privately in your phone browser's `localStorage`** only—never sent to git, servers, or chat.

### Method 2: GitHub Actions Secret Auto-Injection (Optional)
If you created a repository secret named **`POLLINATIONS_API_KEY`** (**Settings ➔ Secrets and variables ➔ Actions ➔ New repository secret**) and want GitHub Actions to automatically inject it into `config.js` when building your site, create `.github/workflows/deploy-pages.yml` in your repository with this YAML:

```yaml
name: Deploy AnimeGen Studio to GitHub Pages

on:
  push:
    branches: ["main", "arena/019fda63-animegen"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Inject Secret into Runtime Config
        run: |
          cat << 'EOF' > config.js
          window.ANIMEGEN_CONFIG = {
              POLLINATIONS_API_KEY: "${{ secrets.POLLINATIONS_API_KEY || '' }}",
              DEFAULT_IMAGE_MODEL: "vendouple/seedream-5-lite"
          };
          EOF

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload Artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: '.'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

---

## 🌸 Supported Anime Image Engines

1. **`vendouple/seedream-5-lite` (Default Anime Art Engine)**
   * High-resolution anime illustrations with crisp linework and cinematic lighting.
   * Calls `https://gen.pollinations.ai/image/{prompt}?model=vendouple%2Fseedream-5-lite`.
2. **`flux` (FLUX.1-dev High Quality General)**
   * Exceptional detail and photorealistic/stylized blending.
3. **`turbo` (Ultra Fast Preview)**
   * Rapid generation in seconds for quick concept testing.

---

## 🎨 Key Features

* **📱 Touch-Optimized UX:** Minimum `44px–52px` tap height for buttons and selectors on iPhone & Android.
* **🚫 No iOS Auto-Zoom:** Textareas and inputs use `16px` font size so Safari won't zoom in when typing prompts.
* **✨ AI Prompt Enhancer:** Instantly expands short prompts with cinematic anime modifiers (*Makoto Shinkai*, *Cyberpunk Anime*, *Action Mecha*, *Fantasy Isekai*).
* **📥 One-Tap Download & Copy URL:** Instantly download high-resolution JPG artwork or copy the image URL to your clipboard.
* **🌟 Interactive Anime Gallery:** Comes pre-loaded with sample artwork so you can test the viewer immediately.

---

## 💻 Local Preview & Testing

Run a static web server locally on port `8000`:

```bash
python3 -m http.server 8000
```
Open **`http://localhost:8000`** in your browser.

---

## 📚 Acknowledgements
* **[Pollinations.ai](https://pollinations.ai):** Open-access AI image generation API (`vendouple/seedream-5-lite`, `flux`, `turbo`).
