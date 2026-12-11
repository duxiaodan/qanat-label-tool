export const ASSET_BASE_URL = "https://qanat-label-assets.pages.dev/releases/jpeg85-maskgzip-20261021-0cec3aa7606d/";
// Assets read from this site's own locations/<map>/ folder, not from the release above. The release is frozen and
// shared with production, so prediction views added later live beside the page. LOCAL_ASSETS maps a requested name
// to the local file that answers it; names matching LOCAL_ASSET_PATTERN are local under their own name.
// Empty map and null pattern = everything comes from the release.
export const LOCAL_ASSETS = Object.freeze({"manifest.enc": "manifest.v3models-20261119.enc"});
export const LOCAL_ASSET_PATTERN = /^heatmap-v3models-20261119-[\w-]+\.enc$/;
// Maps that are not in the release above (Mashhad and Oman, added 2026-12-02; Sinjar-Mosul, added 2026-12-11) are read
// from their own, later Cloudflare release:
// every asset of such a map, manifest.enc included, is <base>locations/<map>/<name>, under its own name.
// LOCAL_ASSETS and LOCAL_ASSET_PATTERN do not apply to these maps.
export const LOCATION_BASE_URLS = Object.freeze({
  mashhad: "https://qanat-label-assets.pages.dev/releases/hexagon-png-20261202-45fc09770431/",
  oman: "https://qanat-label-assets.pages.dev/releases/hexagon-png-20261202-45fc09770431/",
  sinjar_mosul: "https://qanat-label-assets.pages.dev/releases/corona-png-20261211-a2c2d0e2747b/",
});
