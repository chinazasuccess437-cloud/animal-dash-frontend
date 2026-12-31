const PROFILE_KEY = "animal-dash-profile-v1";

export type LocalProfile = { displayName: string; animal: string; playerId?: string };

export function loadLocalProfile(): LocalProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) as LocalProfile : null;
  } catch { return null; }
}

export function saveLocalProfile(profile: LocalProfile) {
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch { /* storage may be unavailable */ }
}

export function registerOfflineSupport() {
  if ("serviceWorker" in navigator && import.meta.env.PROD) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(error => console.warn("Offline cache unavailable:", error));
    });
  }
}
