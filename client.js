export function watchBuild({ onUpdate, url = import.meta.env.BASE_URL + 'build-version.json', version = __VITE_REFRESH_BUILD__ }) {
  const controller = new AbortController();
  let checking = false;
  let offered = false;
  async function check() {
    if (checking || offered) return;
    checking = true;
    let latest;
    try {
      const response = await fetch(url, { cache: 'no-store', signal: controller.signal });
      if (response.ok) latest = (await response.json()).version;
    } catch {
      // An offline browser cannot confirm a deployment.
    } finally {
      checking = false;
    }
    if (controller.signal.aborted || typeof latest !== 'string' || !latest || latest === version || offered) return;
    offered = true;
    let refreshed = false;
    onUpdate(() => {
      if (refreshed || controller.signal.aborted) return;
      refreshed = true;
      window.location.reload();
    });
  }
  window.addEventListener('vite:preloadError', check);
  return () => {
    controller.abort();
    window.removeEventListener('vite:preloadError', check);
  };
}
