// Module hook for the QA runner: resolve `server-only` to an empty stub, for both
// ESM imports and the CJS require calls tsx emits for app modules.
import {registerHooks} from 'node:module';
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'server-only') {
      return {url: new URL('./server-only-stub.cjs', import.meta.url).href, shortCircuit: true};
    }
    return nextResolve(specifier, context);
  },
});
