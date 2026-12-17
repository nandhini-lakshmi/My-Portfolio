// Windows Smart App Control can block Astro's native compiler file
// (astro.win32-x64-msvc.node: "An Application Control policy has blocked this file").
// When that happens, install Astro's WebAssembly compiler instead. Astro loads it
// automatically when the native one fails. On other systems (e.g. Netlify) this does nothing.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

if (process.platform === 'win32') {
  const require = createRequire(import.meta.url);
  const pkg = '@astrojs/compiler-binding-wasm32-wasi';
  let nativeOk = false;
  try { require(`@astrojs/compiler-binding-win32-${process.arch}-msvc`); nativeOk = true; } catch {}
  let wasmOk = false;
  try { require.resolve(`${pkg}/package.json`); wasmOk = true; } catch {}
  if (!nativeOk && !wasmOk) {
    const { version } = require('@astrojs/compiler-binding/package.json');
    console.log(`Native Astro compiler is blocked on this PC; installing ${pkg}@${version}...`);
    execSync(`npm install --no-save --force ${pkg}@${version}`, { stdio: 'inherit' });
  }
}
