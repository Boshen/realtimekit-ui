import { defineConfig } from 'vite-plus';

// One output file per source file: CommonJS in `dist`, ES modules in `dist/es`.
const shared = {
  entry: ['src/**/*.{ts,tsx}'],
  root: 'src',
  unbundle: true,
  dts: true,
  // The core package already ships this syntax.
  target: 'es2018',
  platform: 'browser' as const,
  deps: { neverBundle: true as const },
  outExtensions: () => ({ js: '.js', dts: '.d.ts' }),
};

export default defineConfig({
  pack: [
    { ...shared, format: 'cjs', outDir: 'dist' },
    { ...shared, format: 'esm', outDir: 'dist/es' },
  ],
  run: {
    tasks: {
      // `vp pack` writes the declarations but does not report type errors.
      'build:lib': ['tsc --noEmit', 'vp pack'],
    },
  },
});
