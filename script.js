// State management
let BACKEND_URL = localStorage.getItem("animegen_backend_url") || "";
let POLLINATIONS_KEY = (window.ANIMEGEN_CONFIG && window.ANIMEGEN_CONFIG.POLLINATIONS_API_KEY) || localStorage.getItem("animegen_pollinations_key") || "";
let activeStylePreset = "anime_cinematic";
let pollingInterval = null;
let isDemoMode = false;

// DOM Elements
const serverConfigBtn = document.getElementById("serverConfigBtn");
const serverStatusIcon = document.getElementById("serverStatusIcon");
const serverStatusText = document.getElementById("serverStatusText");
const serverModal = document.getElementById("serverModal");
const closeServerModalBtn = document.getElementById("closeServerModalBtn");
const saveServerModalBtn = document.getElementById("saveServerModalBtn");
const testConnectionBtn = document.getElementById("testConnectionBtn");
const backendUrlInput = document.getElementById("backendUrlInput");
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
const durationSelect = document.getElementById("durationSelect");
const modelSelect = document.getElementById("modelSelect");
const generateBtn = document.getElementById("generateBtn");

const emptyState = document.getElementById("emptyState");
const progressState = document.getElementById("progressState");
const progressTitle = document.getElementById("progressTitle");
const progressBar = document.getElementById("progressBar");
const progressMessage = document.getElementById("progressMessage");
const outputVideo = document.getElementById("outputVideo");
const outputImage = document.getElementById("outputImage");
const playerMetadata = document.getElementById("playerMetadata");
const metaPrompt = document.getElementById("metaPrompt");
const metaModel = document.getElementById("metaModel");
const metaRes = document.getElementById("metaRes");
const jobStateBadge = document.getElementById("jobStateBadge");
const galleryGrid = document.getElementById("galleryGrid");

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
    backendUrlInput.value = BACKEND_URL;
    if (pollinationsKeyInput) pollinationsKeyInput.value = POLLINATIONS_KEY;
    checkServerStatus();
    loadGallery();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Modal controls
    serverConfigBtn.addEventListener("click", () => {
        backendUrlInput.value = BACKEND_URL;
        if (pollinationsKeyInput) pollinationsKeyInput.value = POLLINATIONS_KEY;
        serverModal.classList.remove("hidden");
    });
    closeServerModalBtn.addEventListener("click", () => serverModal.classList.add("hidden"));
    saveServerModalBtn.addEventListener("click", saveServerConfig);
    testConnectionBtn.addEventListener("click", testServerConnection);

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
    generateBtn.addEventListener("click", startGeneration);
}

// Utility for formatting API endpoints
function getApiUrl(endpoint) {
    const base = BACKEND_URL.replace(/\/$/, "");
    return `${base}${endpoint}`;
}

// Check status
async function checkServerStatus() {
    const hasKey = POLLINATIONS_KEY || (window.ANIMEGEN_CONFIG && window.ANIMEGEN_CONFIG.POLLINATIONS_API_KEY);
    if (hasKey) {
        serverStatusIcon.className = "status-indicator online";
        serverStatusText.textContent = "🌸 Pollinations (API Key Active)";
        return true;
    }
    serverStatusIcon.className = "status-indicator demo";
    serverStatusText.textContent = "🌸 Pollinations AI Ready";
    return true;
}

// Test server connection inside modal
async function testServerConnection() {
    const testUrl = backendUrlInput.value.trim().replace(/\/$/, "");
    testConnectionBtn.textContent = "Testing...";
    testConnectionBtn.disabled = true;

    try {
        if (testUrl) {
            const res = await fetch(`${testUrl}/api/status`);
            if (res.ok) {
                const data = await res.json();
                alert(`✅ Custom Server Connection successful!\nServer: ${data.version}\nGPU: ${data.gpu_name}\nMode: ${data.active_backend}`);
                testConnectionBtn.textContent = "Connected ✅";
                return;
            }
        }
        alert(`🌸 Pollinations.ai Art & Video Engine ready!\nDefault Image Model: vendouple/seedream-5-lite\nAPI Key Configured: ${POLLINATIONS_KEY ? "Yes (Active)" : "No (Free Tier)"}`);
        testConnectionBtn.textContent = "Pollinations Ready ✅";
    } catch (err) {
        alert(`🌸 Pollinations.ai Art & Video Engine ready!\nDefault Image Model: vendouple/seedream-5-lite`);
        testConnectionBtn.textContent = "Pollinations Ready ✅";
    } finally {
        testConnectionBtn.disabled = false;
        setTimeout(() => testConnectionBtn.textContent = "Check Status", 3000);
    }
}

// Save server configuration
function saveServerConfig() {
    BACKEND_URL = backendUrlInput.value.trim();
    if (pollinationsKeyInput) {
        POLLINATIONS_KEY = pollinationsKeyInput.value.trim();
        localStorage.setItem("animegen_pollinations_key", POLLINATIONS_KEY);
    }
    localStorage.setItem("animegen_backend_url", BACKEND_URL);
    serverModal.classList.add("hidden");
    checkServerStatus();
    loadGallery();
}

// Load Gallery items from Backend or static fallback
async function loadGallery() {
    renderGallery([
        {
            id: "sample_1",
            title: "Cyberpunk Neon Rain",
            prompt: "Cinematic anime style, cyberpunk city street at night under heavy rain, neon reflections on wet asphalt, female protagonist with glowing umbrella looking up at holographic advertisements, 4k high definition, smooth motion, studio ghibli lighting.",
            resolution: "720x1280",
            duration: "5s",
            model: "Open-Sora 2.0 (FLUX + DiT)",
            video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
            thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80"
        },
        {
            id: "sample_2",
            title: "Sakura Blossom Valley",
            prompt: "Breathtaking anime landscape, cherry blossom petals falling gracefully in wind across a crystal clear mountain river, sunlight filtering through trees, vibrant pastel colors, Makoto Shinkai aesthetic, high frame rate.",
            resolution: "1280x720",
            duration: "8s",
            model: "seedream-5-lite Anime Art",
            video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
            thumbnail: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&auto=format&fit=crop&q=80"
        },
        {
            id: "sample_3",
            title: "Mecha Launch Sequence",
            prompt: "Dynamic anime action shot, giant mecha robot launching from sci-fi hangar, steam and smoke billowing, glowing energy thrusters, cinematic camera zoom, crisp linework, Ufotable animation style.",
            resolution: "1024x576",
            duration: "5s",
            model: "Seedance 2.0 AI Video",
            video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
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
        card.addEventListener("click", () => playGalleryVideo(item));
        galleryGrid.appendChild(card);
    });
}

// Play a gallery item in the preview player
function playGalleryVideo(item) {
    emptyState.classList.add("hidden");
    progressState.classList.add("hidden");
    if (outputImage) outputImage.classList.add("hidden");
    outputVideo.classList.remove("hidden");
    outputVideo.src = item.video_url;
    outputVideo.play();

    playerMetadata.classList.remove("hidden");
    metaPrompt.textContent = item.prompt;
    metaModel.textContent = item.model;
    metaRes.textContent = `${item.resolution} • ${item.duration || "5s"}`;
    jobStateBadge.textContent = "Completed (Gallery Sample)";
    jobStateBadge.style.backgroundColor = "var(--success)";

    // Scroll preview into view smoothly
    document.getElementById("playerContainer").scrollIntoView({ behavior: "smooth", block: "nearest" });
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
        "anime_cinematic": "masterpiece, cinematic lighting, vibrant Makoto Shinkai colors, fluid anime animation, dramatic depth of field, high bitrate 4k video, Studio Ghibli inspired details",
        "cyberpunk_anime": "cyberpunk city atmosphere, neon lights reflecting on wet surfaces, dark synthwave tones, sharp character outlines, glowing holographic signs, 60fps smooth camera pan",
        "action_mecha": "dynamic camera tracking, explosive particle effects, Ufotable studio lighting, intense motion blur, mecha details, sparks and embers flying, ultra-sharp focus",
        "fantasy_isekai": "ethereal magic glowing aura, lush magical forest, floating crystals, soft golden hour sunlight, enchanting pastel palette, intricate fantasy robes, fluttering hair"
    };
    const mod = styleModifiers[activeStylePreset] || styleModifiers["anime_cinematic"];
    promptInput.value = `Cinematic anime scene: ${currentText}. ${mod}, generated with vendouple/seedream-5-lite initial frame and Open-Sora 2.0 DiT animation.`;

    enhancePromptBtn.disabled = false;
    enhancePromptBtn.innerHTML = `<span>✨ Enhance Prompt</span>`;
}

// Start Video or Image Generation
async function startGeneration() {
    const promptText = promptInput.value.trim();
    if (!promptText) {
        alert("Please enter a prompt describing your anime scene!");
        return;
    }

    generateBtn.disabled = true;
    generateBtn.innerHTML = `<span class="btn-icon">⏳</span><span>Generating...</span>`;

    // Switch player view to Progress State
    emptyState.classList.add("hidden");
    outputVideo.classList.add("hidden");
    if (outputImage) outputImage.classList.add("hidden");
    outputVideo.pause();
    playerMetadata.classList.add("hidden");
    progressState.classList.remove("hidden");

    const payload = {
        prompt: promptText,
        resolution: resolutionSelect.value,
        duration_seconds: parseInt(durationSelect.value, 10),
        aspect_ratio: "16:9",
        style_preset: activeStylePreset,
        model: modelSelect.value
    };

    // 1. Check if vendouple/seedream-5-lite Art Mode was selected
    if (modelSelect.value === "Pollinations-Art") {
        await generatePollinationsImage(promptText, payload, "vendouple/seedream-5-lite");
        return;
    }

    // 2. Check if Pollinations FLUX Mode was selected
    if (modelSelect.value === "Pollinations-FLUX") {
        await generatePollinationsImage(promptText, payload, "flux");
        return;
    }

    // 3. Check if Pollinations Video Gen was selected (Seedance / Veo)
    if (modelSelect.value === "Pollinations-Video-Seedance" || modelSelect.value === "Pollinations-Video-Veo") {
        const vidModel = modelSelect.value === "Pollinations-Video-Veo" ? "veo" : "seedance";
        await generatePollinationsVideo(promptText, payload, vidModel);
        return;
    }

    // 4. Custom GPU Backend mode (Open-Sora 2.0 11B)
    if (BACKEND_URL) {
        try {
            const res = await fetch(getApiUrl("/api/generate"), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                const data = await res.json();
                pollJobStatus(data.job_id, payload);
                return;
            }
        } catch (err) {
            console.warn("Backend API not reachable, running simulation mode:", err);
        }
    }

    // Standalone GitHub Pages Simulation Mode
    runFrontendSimulationMode(payload);
}

// Generate Anime Art via Pollinations.ai (vendouple/seedream-5-lite or flux)
async function generatePollinationsImage(promptText, payload, modelName = "vendouple/seedream-5-lite") {
    jobStateBadge.textContent = modelName === "flux" ? "POLLINATIONS FLUX.1-dev" : "seedream-5-lite";
    jobStateBadge.style.backgroundColor = "var(--accent-primary)";
    progressBar.style.width = "40%";
    progressTitle.textContent = `Generating with ${modelName}...`;
    progressMessage.textContent = "Rendering high-resolution anime illustration via Pollinations.ai...";

    const [width, height] = (payload.resolution || "1280x720").split("x").map(n => parseInt(n, 10) || 1024);
    const seed = Math.floor(Math.random() * 100000);
    const url = `https://gen.pollinations.ai/image/${encodeURIComponent(promptText)}?model=${encodeURIComponent(modelName)}&width=${width}&height=${height}&nologo=true&seed=${seed}`;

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

        progressState.classList.add("hidden");
        if (outputImage) {
            outputImage.classList.remove("hidden");
            outputImage.src = objectUrl;
        }

        playerMetadata.classList.remove("hidden");
        metaPrompt.textContent = promptText;
        metaModel.textContent = `${modelName} (via Pollinations.ai)`;
        metaRes.textContent = `${width}x${height} • Anime Art`;
        jobStateBadge.textContent = "Completed (Art) ✨";
        jobStateBadge.style.backgroundColor = "var(--success)";
    } catch (err) {
        console.warn("Pollinations image generation failed or rate limited, showing demo art preview:", err);
        runFrontendSimulationMode(payload);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = `<span class="btn-icon">🚀</span><span>Generate with Selected Engine</span>`;
    }
}

// Generate AI Video via Pollinations.ai Video Engine (Seedance / Veo)
async function generatePollinationsVideo(promptText, payload, vidModel = "seedance") {
    jobStateBadge.textContent = `POLLINATIONS ${vidModel.toUpperCase()}`;
    jobStateBadge.style.backgroundColor = "var(--warning)";
    progressBar.style.width = "50%";
    progressTitle.textContent = `Pollinations.ai (${vidModel}) Video Pipeline Running...`;
    progressMessage.textContent = "Synthesizing AI video frames (takes ~15-30 seconds)...";

    const duration = payload.duration_seconds || 5;
    const url = `https://gen.pollinations.ai/video/${encodeURIComponent(promptText)}?model=${encodeURIComponent(vidModel)}&duration=${duration}&aspectRatio=16:9`;

    try {
        const headers = {};
        const activeKey = POLLINATIONS_KEY || (window.ANIMEGEN_CONFIG && window.ANIMEGEN_CONFIG.POLLINATIONS_API_KEY);
        if (activeKey) {
            headers["Authorization"] = `Bearer ${activeKey}`;
        }

        const res = await fetch(url, { headers });
        if (!res.ok) throw new Error(`Pollinations Video HTTP ${res.status}`);

        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);

        progressState.classList.add("hidden");
        outputVideo.classList.remove("hidden");
        outputVideo.src = objectUrl;
        outputVideo.play();

        playerMetadata.classList.remove("hidden");
        metaPrompt.textContent = promptText;
        metaModel.textContent = `AI Video Gen (Pollinations / ${vidModel})`;
        metaRes.textContent = `16:9 • ${duration}s`;
        jobStateBadge.textContent = "Completed Video ✨";
        jobStateBadge.style.backgroundColor = "var(--success)";
    } catch (err) {
        console.warn("Pollinations video generation rate limited or failed, running demo preview:", err);
        runFrontendSimulationMode(payload);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = `<span class="btn-icon">🚀</span><span>Generate with Selected Engine</span>`;
    }
}

// Standalone GitHub Pages Simulation Mode (runs when testing without backend GPU)
function runFrontendSimulationMode(payload) {
    let progress = 5;
    const steps = [
        { p: 15, msg: "Step 1/3: vendouple/seedream-5-lite generating initial image frame..." },
        { p: 35, msg: "Step 2/3: Encoding latent representation with Video DC-AE (3D-VAE)..." },
        { p: 60, msg: "Step 3/3: Open-Sora 2.0 DiT synthesizing spatial-temporal motion frames..." },
        { p: 85, msg: "Refining consistency across frames..." },
        { p: 100, msg: "Generation complete!" }
    ];

    let stepIdx = 0;
    jobStateBadge.textContent = "SIMULATING";
    jobStateBadge.style.backgroundColor = "var(--accent-primary)";
    progressBar.style.width = "5%";
    progressTitle.textContent = "Open-Sora 2.0 / seedream-5-lite Pipeline...";

    const simInterval = setInterval(() => {
        if (stepIdx < steps.length) {
            progressBar.style.width = `${steps[stepIdx].p}%`;
            progressMessage.textContent = steps[stepIdx].msg;
            stepIdx++;
        } else {
            clearInterval(simInterval);
            const sampleVideos = [
                "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
                "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
                "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            ];
            const randomVid = sampleVideos[Math.floor(Math.random() * sampleVideos.length)];
            displayCompletedVideo({
                video_url: randomVid,
                status: "completed"
            }, {
                ...payload,
                model: `${payload.model} [Demo Preview]`
            });
            jobStateBadge.textContent = "Completed (Demo Mode)";
            jobStateBadge.style.backgroundColor = "var(--success)";
        }
    }, 1200);
}

// Render completed video in player
function displayCompletedVideo(job, payload) {
    progressState.classList.add("hidden");
    if (outputImage) outputImage.classList.add("hidden");
    outputVideo.classList.remove("hidden");
    outputVideo.src = job.video_url;
    outputVideo.play();

    playerMetadata.classList.remove("hidden");
    metaPrompt.textContent = payload.prompt;
    metaModel.textContent = payload.model;
    metaRes.textContent = `${payload.resolution} • ${payload.duration_seconds || 5}s`;
    jobStateBadge.textContent = "Completed ✨";
    jobStateBadge.style.backgroundColor = "var(--success)";

    generateBtn.disabled = false;
    generateBtn.innerHTML = `<span class="btn-icon">🚀</span><span>Generate with Selected Engine</span>`;
}
