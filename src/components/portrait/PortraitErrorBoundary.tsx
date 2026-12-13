"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  fallback: ReactNode;
  onError?: (error: Error) => void;
  children: ReactNode;
};

type State = { hasError: boolean };

/**
 * Catches GLB load/parse failures, WebGL context errors and failed
 * chunk loads. React Three Fiber re-throws errors from inside <Canvas>
 * into the surrounding React tree, so one boundary around it is enough.
 */
export class PortraitErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (process.env.NODE_ENV !== "production") {
      console.error("[InteractivePortrait] 3D portrait failed to render:", error, info.componentStack);
    }
    this.props.onError?.(error);
  }

  render(): ReactNode {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
