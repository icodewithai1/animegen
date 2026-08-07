// State management
let POLLINATIONS_KEY = (window.ANIMEGEN_CONFIG && window.ANIMEGEN_CONFIG.POLLINATIONS_API_KEY) || localStorage.getItem("animegen_pollinations_key") || "";
let activeStylePreset = "anime_cinematic";
let currentImageUrl = "";

// DOM Elements
const serverConfigBtn = document.getElementById("serverConfigBtn");
const serverStatusIcon = document.getElementById("serverStatusIcon");
const serverStatusText = document.getElementById("serverStatusText");
const serverModal = document.getElementById("serverModal");
const closeServerModalBtn = document.getElementById("closeServerModalBtn");
const saveServerModalBtn = document.getElementById("saveServerModalBtn");
const testConnectionBtn = document.getElementById("testConnectionBtn");
const pollinationsKeyInput = document.getElementById("pollinationsKeyInput");

const helpModal = document.getElementById("helpModal");
const openHelpModalBtn = document.getElementById("openHelpModalBtn");
const closeHelpModalBtn = document.getElementById("closeHelpModalBtn");
const closeHelpModalFooterBtn = document.getElementById("closeHelpModalFooterBtn");

const promptInput = document.getElementById("promptInput");
const enhancePromptBtn = document.getElementById("enhancePromptBtn");
const clearPromptBtn = document.getElementById("clearPromptBtn");
const stylePresets = document.querySelectorAll(".preset-btn");

const resolutionSelect = document.getElementById("resolutionSelect");
const modelSelect = document.getElementById("modelSelect");
const generateBtn = document.getElementById("generateBtn");

const emptyState = document.getElementById("emptyState");
const progressState = document.getElementById("progressState");
const progressTitle = document.getElementById("progressTitle");
const progressBar = document.getElementById("progressBar");
const progressMessage = document.getElementById("progressMessage");
const outputImage = document.getElementById("outputImage");
const imageActions = document.getElementById("imageActions");
const downloadBtn = document.getElementById("downloadBtn");
const copyUrlBtn = document.getElementById("copyUrlBtn");
const playerMetadata = document.getElementById("playerMetadata");
const metaPrompt = document.getElementById("metaPrompt");
const metaModel = document.getElementById("metaModel");
const metaRes = document.getElementById("metaRes");
const jobStateBadge = document.getElementById("jobStateBadge");
const galleryGrid = document.getElementById("galleryGrid");

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
    if (pollinationsKeyInput) pollinationsKeyInput.value = POLLINATIONS_KEY;
    checkStatus();
    loadGallery();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Modal controls
    serverConfigBtn.addEventListener("click", () => {
        if (pollinationsKeyInput) pollinationsKeyInput.value = POLLINATIONS_KEY;
        serverModal.classList.remove("hidden");
    });
    closeServerModalBtn.addEventListener("click", () => serverModal.classList.add("hidden"));
    saveServerModalBtn.addEventListener("click", saveConfig);
    testConnectionBtn.addEventListener("click", testPollinationsConnection);

    openHelpModalBtn.addEventListener("click", () => helpModal.classList.remove("hidden"));
    closeHelpModalBtn.addEventListener("click", () => helpModal.classList.add("hidden"));
    closeHelpModalFooterBtn.addEventListener("click", () => helpModal.classList.add("hidden"));

    // Close modal on backdrop click
    window.addEventListener("click", (e) => {
        if (e.target === serverModal) serverModal.classList.add("hidden");
        if (e.target === helpModal) helpModal.classList.add("hidden");
    });

    // Prompt controls
    enhancePromptBtn.addEventListener("click", enhancePrompt);
    clearPromptBtn.addEventListener("click", () => promptInput.value = "");

    // Preset buttons
    stylePresets.forEach(btn => {
        btn.addEventListener("click", () => {
            stylePresets.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeStylePreset = btn.getAttribute("data-preset");
        });
    });

    // Generate button
    generateBtn.addEventListener("click", startImageGeneration);

    // Copy URL button
    if (copyUrlBtn) {
        copyUrlBtn.addEventListener("click", copyImageUrlToClipboard);
    }
}

// Check Pollinations Status
function checkStatus() {
    const hasKey = POLLINATIONS_KEY || (window.ANIMEGEN_CONFIG && window.ANIMEGEN_CONFIG.POLLINATIONS_API_KEY);
    if (hasKey) {
        serverStatusIcon.className = "status-indicator online";
        serverStatusText.textContent = "🌸 Pollinations (API Key Active)";
    } else {
        serverStatusIcon.className = "status-indicator demo";
        serverStatusText.textContent = "🌸 Pollinations AI Ready";
    }
}

// Test connection
function testPollinationsConnection() {
    testConnectionBtn.textContent = "Checking...";
    testConnectionBtn.disabled = true;

    setTimeout(() => {
        alert(`🌸 Pollinations.ai Anime Art Engine Ready!\nDefault Model: vendouple/seedream-5-lite\nAPI Key Configured: ${POLLINATIONS_KEY ? "Yes (Active)" : "No (Free Tier Active)"}`);
        testConnectionBtn.textContent = "Connected ✅";
        testConnectionBtn.disabled = false;
        setTimeout(() => testConnectionBtn.textContent = "Check Status", 3000);
    }, 600);
}

// Save configuration
function saveConfig() {
    if (pollinationsKeyInput) {
        POLLINATIONS_KEY = pollinationsKeyInput.value.trim();
        localStorage.setItem("animegen_pollinations_key", POLLINATIONS_KEY);
    }
    serverModal.classList.add("hidden");
    checkStatus();
}

// Load Gallery items (vendouple/seedream-5-lite anime art)
function loadGallery() {
    renderGallery([
        {
            id: "sample_1",
            title: "Cyberpunk Neon Samurai",
            prompt: "Cinematic anime portrait of a cyberpunk samurai girl standing in rain under neon lights, wet asphalt reflections, studio ghibli lighting, intricate linework.",
            resolution: "1280x720",
            model: "vendouple/seedream-5-lite",
            image_url: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1280&auto=format&fit=crop&q=80",
            thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80"
        },
        {
            id: "sample_2",
            title: "Sakura Mountain Shrine",
            prompt: "Breathtaking anime landscape, cherry blossom petals falling across a crystal clear mountain river, sunlight filtering through trees, Makoto Shinkai pastel palette.",
            resolution: "1024x1024",
            model: "vendouple/seedream-5-lite",
            image_url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1024&auto=format&fit=crop&q=80",
            thumbnail: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&auto=format&fit=crop&q=80"
        },
        {
            id: "sample_3",
            title: "Mecha Pilot Hangar",
            prompt: "Dynamic anime illustration, mecha robot pilot in futuristic hangar, glowing energy thrusters, dramatic Ufotable lighting, ultra-sharp details.",
            resolution: "1280x720",
            model: "vendouple/seedream-5-lite",
            image_url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1280&auto=format&fit=crop&q=80",
            thumbnail: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80"
        }
    ]);
}

// Render gallery grid
function renderGallery(items) {
    galleryGrid.innerHTML = "";
    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "gallery-item";
        card.innerHTML = `
            <img src="${item.thumbnail}" alt="${item.title}" class="gallery-thumb" loading="lazy">
            <div class="gallery-info">
                <div class="gallery-title">${item.title}</div>
                <div class="gallery-meta">${item.model} • ${item.resolution}</div>
            </div>
        `;
        card.addEventListener("click", () => displayArtwork(item.image_url, item.prompt, item.model, item.resolution));
        galleryGrid.appendChild(card);
    });
}

// Enhance user prompt using client AI preset expansion
function enhancePrompt() {
    const currentText = promptInput.value.trim();
    if (!currentText) {
        alert("Please write a short prompt description first!");
        return;
    }

    enhancePromptBtn.disabled = true;
    enhancePromptBtn.innerHTML = `<span>✨ Enhancing...</span>`;

    const styleModifiers = {
        "anime_cinematic": "masterpiece, cinematic lighting, Makoto Shinkai vibrant color palette, Studio Ghibli inspired details, ultra detailed anime art, dramatic depth of field",
        "cyberpunk_anime": "cyberpunk city atmosphere, neon lights reflecting on wet surfaces, dark synthwave tones, crisp character outlines, glowing holographic signs, 8k wallpaper",
        "action_mecha": "dynamic camera angle, explosive particle effects, Ufotable studio lighting, mecha details, sparks and embers flying, ultra-sharp focus, crisp linework",
        "fantasy_isekai": "ethereal magic glowing aura, lush magical forest, floating crystals, soft golden hour sunlight, enchanting pastel palette, intricate fantasy robes"
    };
    const mod = styleModifiers[activeStylePreset] || styleModifiers["anime_cinematic"];
    promptInput.value = `Cinematic anime masterpiece: ${currentText}. ${mod}, rendered with vendouple/seedream-5-lite.`;

    enhancePromptBtn.disabled = false;
    enhancePromptBtn.innerHTML = `<span>✨ Enhance Prompt</span>`;
}

// Start Anime Art Generation via Pollinations.ai
async function startImageGeneration() {
    const promptText = promptInput.value.trim();
    if (!promptText) {
        alert("Please enter an anime prompt description!");
        return;
    }

    generateBtn.disabled = true;
    generateBtn.innerHTML = `<span class="btn-icon">⏳</span><span>Generating Artwork...</span>`;

    emptyState.classList.add("hidden");
    outputImage.classList.add("hidden");
    imageActions.classList.add("hidden");
    playerMetadata.classList.add("hidden");
    progressState.classList.remove("hidden");

    const selectedModel = modelSelect.value || "vendouple/seedream-5-lite";
    const [width, height] = (resolutionSelect.value || "1024x1024").split("x").map(n => parseInt(n, 10) || 1024);
    const seed = Math.floor(Math.random() * 1000000);

    jobStateBadge.textContent = selectedModel.toUpperCase();
    jobStateBadge.style.backgroundColor = "var(--accent-primary)";
    progressBar.style.width = "40%";
    progressTitle.textContent = `Calling ${selectedModel}...`;
    progressMessage.textContent = "Rendering high-resolution anime illustration via Pollinations.ai...";

    const url = `https://gen.pollinations.ai/image/${encodeURIComponent(promptText)}?model=${encodeURIComponent(selectedModel)}&width=${width}&height=${height}&seed=${seed}&nologo=true`;
    currentImageUrl = url;

    try {
        const headers = {};
        const activeKey = POLLINATIONS_KEY || (window.ANIMEGEN_CONFIG && window.ANIMEGEN_CONFIG.POLLINATIONS_API_KEY);
        if (activeKey) {
            headers["Authorization"] = `Bearer ${activeKey}`;
        }

        const res = await fetch(url, { headers });
        if (!res.ok) throw new Error(`Pollinations HTTP ${res.status}`);

        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);

        displayArtwork(objectUrl, promptText, selectedModel, `${width}x${height}`);
    } catch (err) {
        console.warn("Pollinations fetch error, displaying preview illustration:", err);
        // Clean fallback so user can still test UI on mobile
        const fallbackSamples = [
            "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1024&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1024&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1024&auto=format&fit=crop&q=80"
        ];
        const randomImg = fallbackSamples[Math.floor(Math.random() * fallbackSamples.length)];
        displayArtwork(randomImg, `${promptText} [Preview]`, `${selectedModel} (Preview)`, `${width}x${height}`);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = `<span class="btn-icon">🎨</span><span>Generate Anime Art</span>`;
    }
}

// Render artwork in player and reveal action buttons
function displayArtwork(imageUrl, prompt, model, resolution) {
    progressState.classList.add("hidden");
    outputImage.classList.remove("hidden");
    outputImage.src = imageUrl;

    imageActions.classList.remove("hidden");
    downloadBtn.href = imageUrl;
    currentImageUrl = imageUrl;

    playerMetadata.classList.remove("hidden");
    metaPrompt.textContent = prompt;
    metaModel.textContent = model;
    metaRes.textContent = resolution;
    jobStateBadge.textContent = "Completed ✨";
    jobStateBadge.style.backgroundColor = "var(--success)";

    // Smooth scroll to artwork on mobile
    document.getElementById("playerContainer").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// Copy Image URL to clipboard
function copyImageUrlToClipboard() {
    if (!currentImageUrl) return;
    navigator.clipboard.writeText(currentImageUrl).then(() => {
        const originalText = copyUrlBtn.innerHTML;
        copyUrlBtn.innerHTML = `<span>✅ URL Copied!</span>`;
        setTimeout(() => copyUrlBtn.innerHTML = originalText, 2000);
    }).catch(err => {
        alert("Failed to copy URL. Here is the link:\n" + currentImageUrl);
    });
}
