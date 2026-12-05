/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_THEME_STORAGE_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
