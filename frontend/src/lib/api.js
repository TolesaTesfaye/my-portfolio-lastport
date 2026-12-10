const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const TOKEN_KEY = "portfolio_admin_token";

export const apiEnabled = Boolean(API_URL);

// Simple in-memory cache
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

function getCached(key) {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  cache.delete(key);
  return null;
}

function setCache(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}

// Retry logic with exponential backoff
async function fetchWithRetry(url, options = {}, retries = 3, backoff = 300) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      
      // If rate limited, wait and retry
      if (response.status === 429 && i < retries - 1) {
        await new Promise(resolve => setTimeout(resolve, backoff * Math.pow(2, i)));
        continue;
      }
      
      return response;
    } catch (error) {
      // Network error - retry with backoff
      if (i < retries - 1) {
        await new Promise(resolve => setTimeout(resolve, backoff * Math.pow(2, i)));
        continue;
      }
      throw error;
    }
  }
}

export async function apiFetch(path, options = {}) {
  if (!API_URL) throw new Error("API is not configured");
  const headers = { ...(options.headers || {}) };
  if (options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
  const token = localStorage.getItem(TOKEN_KEY);
  if (token && !headers.Authorization) headers.Authorization = `Bearer ${token}`;
  
  const response = await fetchWithRetry(`${API_URL}${path}`, {
    credentials: "include",
    ...options,
    headers,
  });
  
  if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || "Request failed");
  return response.status === 204 ? null : response.json();
}

export async function publicApiFetch(path, options = {}) {
  if (!API_URL) throw new Error("API is not configured");
  
  // Check cache for GET requests
  if (!options.method || options.method === 'GET') {
    const cached = getCached(path);
    if (cached) return cached;
  }
  
  const headers = { ...(options.headers || {}) };
  if (options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
  
  const response = await fetchWithRetry(`${API_URL}${path}`, {
    credentials: "omit",
    ...options,
    headers,
  });
  
  if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || "Request failed");
  const data = response.status === 204 ? null : await response.json();
  
  // Cache successful GET requests
  if ((!options.method || options.method === 'GET') && data) {
    setCache(path, data);
  }
  
  return data;
}

export async function apiUpload(file) {
  if (!API_URL) throw new Error("API is not configured");
  const body = new FormData();
  body.append("file", file);
  const headers = {};
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API_URL}/api/upload`, { method: "POST", credentials: "include", headers, body });
  if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || "Upload failed");
  return response.json();
}

export const assetUrl = (key) => {
  if (!key) return "";
  // If it's already a full URL, use it as-is
  if (key.startsWith("http://") || key.startsWith("https://")) return key;
  // If it starts with /, remove it (legacy local paths - now all from B2)
  if (key.startsWith("/")) key = key.substring(1);
  // All assets are now served from B2 via the API
  return `${API_URL}/api/files/${encodeURIComponent(key)}`;
};

export async function getPortfolioData() {
  if (!apiEnabled) return null;
  
  // Batch all API calls with proper error handling
  const results = await Promise.allSettled([
    publicApiFetch("/api/profile"),
    publicApiFetch("/api/skills"),
    publicApiFetch("/api/experience"),
    publicApiFetch("/api/projects"),
    publicApiFetch("/api/education"),
    publicApiFetch("/api/certificates"),
    publicApiFetch("/api/social-links"),
    publicApiFetch("/api/services"),
  ]);
  
  // Extract successful results, use empty arrays/null for failures
  const [profile, skills, experience, projects, education, certificates, socialLinks, services] = results.map((result, index) => {
    if (result.status === 'fulfilled') {
      return result.value;
    } else {
      console.error(`Failed to fetch data for endpoint ${index}:`, result.reason);
      // Return appropriate default based on endpoint
      return index === 0 ? null : []; // profile is null, others are arrays
    }
  });
  
  return { profile, skills, experience, projects, education, certificates, socialLinks, services };
}
