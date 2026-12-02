"use client";

import { Component, type ReactNode } from "react";

/** If WebGL context creation or a 3D scene throws, render nothing so the still image underneath stays visible. */
export class CanvasBoundary extends Component<{ children: ReactNode; onError?: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
