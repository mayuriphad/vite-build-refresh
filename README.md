# Vite build refresh

Install with `npm install @mayuriphad/vite-build-refresh`. Add the plugin to your production Vite application.

```js
import { defineConfig } from 'vite';
import { buildRefresh } from '@mayuriphad/vite-build-refresh';
export default defineConfig({ plugins: [buildRefresh()] });
```

In your browser entry point:

```js
import { watchBuild } from '@mayuriphad/vite-build-refresh/client';
if (import.meta.env.PROD) {
  const stop = watchBuild({ onUpdate(refresh) {
    refreshButton.hidden = false;
    refreshButton.onclick = refresh;
  } });
  // Call stop() when unmounting the application.
}
```

Publish the generated build-version.json alongside the application. Configure your CDN to revalidate it. For relative Vite bases or custom asset hosting, supply the absolute deployed marker URL via the url option. Failed preload events trigger a version check. The callback runs once per watcher when a new build is confirmed, leaving the user time to save edits. Existing application error handlers keep receiving the original event.
