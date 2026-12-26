const BRAND_SLUG_OVERRIDES = {
  mercedes: "mercedes-benz",
  "mercedes-benz": "mercedes-benz",
  "land rover": "land_rover",
  "alfa romeo": "alfa_romeo",
  "aston martin": "aston_martin"
};

const MODEL_SLUG_OVERRIDES = {
  "cr-v": ["crv", "cr-v"],
  "cr-v hybrid": ["crv-hybrid", "cr-v-hybrid"],
  "cr-z": ["crz", "cr-z"],
  "cr-x": ["crx", "cr-x"],
  "cr-x del sol": ["crx-delsol", "cr-x-del-sol"],
  "n-wgn": ["nwgn", "n-wgn"],
  "n-wgn custom": ["nwgn-custom", "n-wgn-custom"],
  "s-mx": ["smx", "s-mx"],
  "lc500": ["lc500", "lc"]
};

function toSlugCandidates(brand, model) {
  const bLower = brand.trim().toLowerCase();
  const brandSlug = BRAND_SLUG_OVERRIDES[bLower] || bLower.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const mLower = model.trim().toLowerCase();
  const baseHyphen = mLower.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const compactNoDash = mLower.replace(/[^a-z0-9]+/g, "");
  const explicit = MODEL_SLUG_OVERRIDES[mLower] || [];

  const modelCandidates = [...new Set([...explicit, baseHyphen, compactNoDash].filter(Boolean))];
  return { brandSlug, modelCandidates };
}

function extractSbtImages(html, stockId) {
  const escapedId = stockId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `https://img\\.sbtjapan\\.com/(?:dealercarphoto|img/carphoto)/${escapedId}/[^"'\\s<>]+`,
    "gi"
  );
  const rawMatches = html.match(pattern) || [];
  const seenFiles = new Set();
  const results = [];

  for (const raw of rawMatches) {
    const unescaped = raw.replace(/&amp;/gi, "&").trim();
    const pathPart = unescaped.split("?")[0];
    if (!/\.(?:jpe?g|png|webp)$/i.test(pathPart)) continue;
    const fileKey = pathPart.toLowerCase();
    if (seenFiles.has(fileKey)) continue;
    seenFiles.add(fileKey);

    let normalized = unescaped;
    if (unescaped.includes("/dealercarphoto/") && !unescaped.includes("imwidth=")) {
      normalized += (unescaped.includes("?") ? "&" : "?") + "imwidth=640";
    }
    results.push(normalized);
    if (results.length >= 24) break;
  }

  return results;
}

export default async function handler(req) {
  const url = new URL(req.url);
  const stock = (url.searchParams.get("stock") || "").trim().toUpperCase();
  const brand = (url.searchParams.get("brand") || "").trim();
  const model = (url.searchParams.get("model") || "").trim();

  if (!/^[A-Z0-9]{4,12}$/.test(stock) || !brand || !model) {
    return Response.json({ stock, count: 0, images: [] }, { status: 400 });
  }

  const { brandSlug, modelCandidates } = toSlugCandidates(brand, model);
  let images = [];

  for (const modelSlug of modelCandidates) {
    const targetUrl = `https://www.sbtjapan.com/used-cars/${encodeURIComponent(brandSlug)}/${encodeURIComponent(modelSlug)}/${encodeURIComponent(stock)}`;
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(targetUrl, {
        signal: controller.signal,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Accept: "text/html,application/xhtml+xml"
        }
      });
      clearTimeout(timeout);
      if (!res.ok) continue;
      const html = await res.text();
      images = extractSbtImages(html, stock);
      if (images.length > 0) break;
    } catch {
      // Try next candidate slug silently
    }
  }

  return Response.json(
    { stock, count: images.length, images },
    {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=86400, s-maxage=86400"
      }
    }
  );
}

export const config = {
  path: "/api/car-gallery"
};
