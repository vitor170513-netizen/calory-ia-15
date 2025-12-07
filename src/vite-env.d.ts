declare module 'vite/client' {
  interface ImportMetaEnv {
    [key: string]: any;
    VITE_API_KEY: string;
  }
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

declare module 'vite-plugin-pwa/client' {
  export function registerSW(options?: any): (reloadPage?: boolean) => Promise<void>;
}