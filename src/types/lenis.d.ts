declare module 'lenis' {
  export interface LenisOptions {
    smooth?: boolean;
    lerp?: number;
    duration?: number;
    easing?: (t: number) => number;
    direction?: 'vertical' | 'horizontal';
    gestureDirection?: 'vertical' | 'horizontal' | 'both';
    smoothTouch?: boolean;
    touchMultiplier?: number;
    infinite?: boolean;
  }

  export default class Lenis {
    constructor(options?: LenisOptions);
    raf(time: number): void;
    scrollTo(target: HTMLElement | number, options?: { offset?: number; immediate?: boolean; duration?: number; easing?: (t: number) => number; onComplete?: () => void }): void;
    destroy(): void;
    stop(): void;
    start(): void;
    on(event: string, callback: Function): void;
    off(event: string, callback: Function): void;
    scroll: number;
    limit: number;
    progress: number;
    isScrolling: boolean;
    isStopped: boolean;
    isSmooth: boolean;
  }
}