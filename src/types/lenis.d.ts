declare module "lenis" {
  export interface LenisOptions {
    lerp?: number;
    duration?: number;
    smoothWheel?: boolean;
    orientation?: "vertical" | "horizontal";
    gestureOrientation?: "vertical" | "horizontal" | "both";
    wheelMultiplier?: number;
    touchMultiplier?: number;
  }

  export default class Lenis {
    constructor(options?: LenisOptions);
    on(event: "scroll", callback: () => void): void;
    off(event: "scroll", callback: () => void): void;
    raf(time: number): void;
    destroy(): void;
  }
}
