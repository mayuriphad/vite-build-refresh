import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRefresh } from './plugin.js';
import { watchBuild } from './client.js';
test('asset matches embedded version', () => {
  const plugin = buildRefresh();
  plugin.generateBundle.call({ emitFile(asset) {
    assert.equal(JSON.parse(asset.source).version, JSON.parse(plugin.config().define.__VITE_REFRESH_BUILD__));
  }});
});
test('offline, current version, new release, repeated errors and disposal', async () => {
  globalThis.window = new EventTarget();
  let reloads = 0, offers = 0;
  window.location = { reload() { reloads++; } };
  let latest;
  globalThis.fetch = async () => {
    if (!latest) throw new Error('offline');
    return { ok: true, json: async () => ({version: latest}) };
  };
  const stop = watchBuild({url:'/build-version.json',version:'old',onUpdate(refresh) { offers++; refresh(); refresh(); }});
  async function trigger() {
    window.dispatchEvent(new Event('vite:preloadError'));
    await new Promise(resolve => setImmediate(resolve));
  }
  await trigger();
  latest = 'old';
  await trigger();
  assert.equal(offers, 0);
  latest = 'new';
  await trigger();
  await trigger();
  stop();
  await trigger();
  assert.deepEqual([offers,reloads], [1,1]);
});
