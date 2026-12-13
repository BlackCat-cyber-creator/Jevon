import { Component, type ReactNode } from "react";
import { Compass } from "lucide-react";

interface IProps {
  children: ReactNode;
  fallbackLabel?: string;
}

interface IState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<IProps, IState> {
  state: IState = { hasError: false };

  static getDerivedStateFromError(): IState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-2xl border border-amber-500/20 bg-slate-900/50 p-6 text-center">
          <Compass size={24} className="text-amber-400/70" />
          <p className="text-xs font-mono text-slate-400">
            {this.props.fallbackLabel || "3D viewport unavailable on this device"}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default WebGLErrorBoundary;
