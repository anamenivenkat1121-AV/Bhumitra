export interface PreciseLocation {
  formatted: string;
  latitude: number;
  longitude: number;
  accuracy: number; // in meters
  coordsText: string;
  villageOrArea?: string;
  subdistrict?: string;
  district?: string;
  state?: string;
  postcode?: string;
}

function formatCoords(lat: number, lon: number): string {
  const latDir = lat >= 0 ? "N" : "S";
  const lonDir = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lon).toFixed(4)}° ${lonDir}`;
}

async function reverseGeocode(lat: number, lon: number): Promise<{
  formatted: string;
  villageOrArea?: string;
  subdistrict?: string;
  district?: string;
  state?: string;
  postcode?: string;
}> {
  // 1. Try OpenStreetMap Nominatim with high zoom (zoom 18 = roof/street/village level)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1800);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`,
      {
        signal: controller.signal,
        headers: { "Accept-Language": "en,te,hi" },
      }
    );
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      const area =
        addr.village ||
        addr.hamlet ||
        addr.suburb ||
        addr.neighbourhood ||
        addr.residential ||
        addr.commercial ||
        addr.road ||
        "";
      const subdistrict =
        addr.county ||
        addr.subdistrict ||
        addr.tehsil ||
        addr.mandals ||
        addr.city_district ||
        "";
      const district =
        addr.state_district ||
        addr.district ||
        addr.city ||
        addr.town ||
        "";
      const state = addr.state || "";
      const postcode = addr.postcode || "";

      const parts = [area, subdistrict, district, state].filter(
        (part, idx, arr) => part && arr.indexOf(part) === idx
      );

      let formatted = parts.join(", ");
      if (postcode && formatted) {
        formatted += ` - ${postcode}`;
      } else if (!formatted && data.display_name) {
        formatted = data.display_name.split(",").slice(0, 4).join(",").trim();
      }

      if (formatted) {
        return {
          formatted,
          villageOrArea: area,
          subdistrict,
          district,
          state,
          postcode,
        };
      }
    }
  } catch {
    // Fall through to fallback
  }

  // 2. Fallback to BigDataCloud client API (free, reliable CORS client reverse geocoding)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (res.ok) {
      const bdc = await res.json();
      const area = bdc.locality || bdc.neighbourhood || "";
      const district = bdc.city || bdc.principalSubdivision || "";
      const state = bdc.principalSubdivision || "";
      const postcode = bdc.postcode || "";

      const parts = [area, district, state].filter(
        (part, idx, arr) => part && arr.indexOf(part) === idx
      );
      let formatted = parts.join(", ");
      if (postcode && formatted) formatted += ` - ${postcode}`;

      if (formatted) {
        return {
          formatted,
          villageOrArea: area,
          district,
          state,
          postcode,
        };
      }
    }
  } catch {
    // Fall through
  }

  // 3. Fallback: formatted coordinates
  return {
    formatted: `${formatCoords(lat, lon)}`,
  };
}

export function getPreciseLocation(forceFresh = false): Promise<PreciseLocation> {
  // Check cached location first to allow instantaneous startup (0ms)
  if (!forceFresh && typeof window !== "undefined") {
    try {
      const cachedRaw = window.localStorage.getItem("bhm_cached_loc");
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        // If cached within the last 24 hours, resolve immediately
        if (parsed && parsed.timestamp && Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
          return Promise.resolve(parsed.data);
        }
      }
    } catch {}
  }

  return new Promise((resolve, reject) => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      reject(new Error("unsupported"));
      return;
    }

    let settled = false;

    // Fail-safe overall timeout of 2.5s so geolocation NEVER hangs the app initialization
    const globalTimeout = setTimeout(() => {
      if (!settled) {
        settled = true;
        reject(new Error("geolocation_timeout"));
      }
    }, 2800);

    const tryPosition = (highAccuracy: boolean) => {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          if (settled) return;
          settled = true;
          clearTimeout(globalTimeout);

          const { latitude, longitude, accuracy } = pos.coords;
          const coordsText = formatCoords(latitude, longitude);

          // Get quick geocode with fallback
          const geocoded: any = await reverseGeocode(latitude, longitude).catch(() => ({
            formatted: coordsText,
          }));

          const result: PreciseLocation = {
            formatted: geocoded?.formatted || coordsText,
            latitude,
            longitude,
            accuracy: Math.round(accuracy || 10),
            coordsText,
            villageOrArea: geocoded?.villageOrArea,
            subdistrict: geocoded?.subdistrict,
            district: geocoded?.district,
            state: geocoded?.state,
            postcode: geocoded?.postcode,
          };

          try {
            window.localStorage.setItem(
              "bhm_cached_loc",
              JSON.stringify({ timestamp: Date.now(), data: result })
            );
          } catch {}

          resolve(result);
        },
        (err) => {
          if (settled) return;
          if (highAccuracy) {
            tryPosition(false);
          } else {
            settled = true;
            clearTimeout(globalTimeout);
            reject(err);
          }
        },
        {
          enableHighAccuracy: highAccuracy,
          timeout: highAccuracy ? 1800 : 1200,
          maximumAge: 600000,
        }
      );
    };

    tryPosition(true);
  });
}
