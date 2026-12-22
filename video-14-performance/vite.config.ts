import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// React Compiler is enabled here via `reactCompilerPreset()` + the babel plugin.
// It auto-memoizes components and hooks at build time, so we rarely need to
// write useMemo / useCallback / React.memo by hand.
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
})
