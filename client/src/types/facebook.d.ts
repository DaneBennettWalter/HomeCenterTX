declare global {
  interface Window {
    FB: {
      init: (params: { xfbml: boolean; version: string; appId?: string }) => void;
      XFBML: {
        parse: (element?: HTMLElement) => void;
      };
    };
    fbAsyncInit: () => void;
  }
}

export {};