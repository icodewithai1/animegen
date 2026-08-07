// Default runtime configuration for AnimeGen Studio
// When deployed via GitHub Actions, this file is automatically updated with your repository secret: POLLINATIONS_API_KEY
window.ANIMEGEN_CONFIG = {
    POLLINATIONS_API_KEY: "", // Will be populated by GitHub Actions if POLLINATIONS_API_KEY secret is set
    DEFAULT_IMAGE_MODEL: "vendouple/seedream-5-lite",
    DEFAULT_VIDEO_MODEL: "seedance",
    BUILD_TIMESTAMP: "Local Development"
};
