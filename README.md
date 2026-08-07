# 🎬 AnimeGen Studio — vendouple/seedream-5-lite & Open-Sora 2.0 GitHub Pages Studio

[![GitHub Pages Mobile-Ready](https://img.shields.io/badge/GitHub%20Pages-Mobile--Ready-10B981)](https://pages.github.com)
[![Pollinations.ai Image & Video](https://img.shields.io/badge/Pollinations.ai-seedream--5--lite-ff69b4)](https://pollinations.ai)
[![Hugging Face Hub](https://img.shields.io/badge/%F0%9F%A4%97%20Hugging%20Face-Open--Sora--v2-yellow)](https://huggingface.co/hpcai-tech/Open-Sora-v2)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

A lightweight, **mobile-ready GitHub Pages web application** for generating anime art and videos powered by **`vendouple/seedream-5-lite`** (via Pollinations.ai), **Seedance 2.0 / Veo**, and **Open-Sora 2.0 (FLUX.1-dev + 11B DiT)**.

---

## 📱 How to Deploy on GitHub Pages from Your Phone (2 Minutes)

1. Open your repository on **github.com** on your phone.
2. Go to **Settings** ➔ **Pages**.
3. Under **Build and deployment** ➔ **Source**, select **Deploy from a branch**.
4. Choose **`main` (or `arena/019fda63-animegen`) branch** and **`/ (root)` folder**, then tap **Save**.
5. Within 60 seconds, your site will be live at:  
   `https://<your-username>.github.io/animegen/`

---

## 🔑 2 Ways to Use Your `POLLINATIONS_API_KEY`

### Method 1: Mobile Settings Modal (Instant & Private on Your Phone)
* Tap the **⚙️ Settings icon** in the top navigation bar of your deployed app.
* Enter your `POLLINATIONS_API_KEY`. It is saved **100% privately in your phone browser's `localStorage`**—never sent to servers, git, or chat.
* You can also leave it blank to use Pollinations.ai's **Free Tier**!

### Method 2: GitHub Actions Secret Auto-Injection (Optional)
If you created a repository secret named **`POLLINATIONS_API_KEY`** (**Settings ➔ Secrets and variables ➔ Actions ➔ New repository secret**) and want GitHub Actions to automatically build and inject it into your site, create a file named `.github/workflows/deploy-pages.yml` in your repository with this YAML:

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
              DEFAULT_IMAGE_MODEL: "vendouple/seedream-5-lite",
              DEFAULT_VIDEO_MODEL: "seedance"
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

## ❓ What Image Generation Model Does Open-Sora 2.0 Use?

**Open-Sora 2.0 uses [FLUX.1-dev](https://huggingface.co/black-forest-labs/FLUX.1-dev) (11B parameters by Black Forest Labs) as its core text-to-image foundation.**

In the official Open-Sora 2.0 technical report (`t2i2v` pipeline), video generation works as a 3-step **Text-to-Image-to-Video** process:
1. **Frame 0 Generation (FLUX.1-dev):** When you submit a prompt, the system first calls **FLUX.1-dev** to generate an ultra-sharp, high-fidelity initial image frame.
2. **Latent Compression (3D Video DC-AE):** The FLUX image is compressed into latent space using the high-compression HunyuanVideo-based 3D autoencoder.
3. **Temporal Animation (Open-Sora 2.0 11B DiT):** The 11-billion parameter Diffusion Transformer takes the FLUX starting frame and animates realistic temporal motion across up to 128 frames (5 seconds at 24 FPS).

> *Why use FLUX?* Training an Image-to-Video (I2V) model that animates a high-quality FLUX frame is 5–10× more cost-efficient and produces much sharper, more aesthetically pleasing anime/cinematic videos than generating video from random noise from scratch.

---

## 🎨 Supported AI Generation Engines

1. **🌸 Pollinations: `vendouple/seedream-5-lite` (Default Anime Art Engine)**
   * Generates custom anime illustrations in your browser via Pollinations.ai.
   * Uses your `POLLINATIONS_API_KEY` secret automatically when deployed.
2. **🎬 Pollinations: Seedance 2.0 & Google Veo Video Gen**
   * Synthesizes 5–10 second anime video clips directly from text prompts.
3. **⚡ Open-Sora 2.0 (FLUX.1-dev + 11B DiT - Custom GPU Backend)**
   * Ready to connect to any self-hosted or cloud GPU endpoint running the Open-Sora 2.0 pipeline.

---

## 📱 Mobile-First Design & Standalone Features

* **Touch-Optimized UX:** `44px+` min tap targets for buttons, selectors, and modals on iPhone & Android.
* **No iOS Auto-Zoom:** Textareas and inputs use `16px` font size so Safari won't zoom in when typing prompts.
* **✨ AI Prompt Enhancer:** Instantly expands short prompts with cinematic anime modifiers (*Makoto Shinkai*, *Cyberpunk Anime*, *Action Mecha*, *Fantasy Isekai*).
* **🌟 Interactive Gallery:** Pre-loaded with cinematic anime samples so visitors can test the player immediately.

---

## 📚 Acknowledgements
* **[Pollinations.ai](https://pollinations.ai):** Open-access AI image & video generation API (`vendouple/seedream-5-lite`).
* **[Open-Sora 2.0 (HPC-AI Tech)](https://github.com/hpcaitech/Open-Sora):** Democratizing efficient video production for all.
* **[FLUX.1-dev (Black Forest Labs)](https://huggingface.co/black-forest-labs/FLUX.1-dev):** 11B text-to-image model powering Frame 0 generation.
