import { randomUUID } from 'node:crypto';

export function buildRefresh() {
  const version = randomUUID();
  return {
    name: 'vite-build-refresh',
    apply: 'build',
    config() {
      return { define: { __VITE_REFRESH_BUILD__: JSON.stringify(version) } };
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'build-version.json', source: JSON.stringify({ version }) });
    }
  };
}
