import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  public state: State = { hasError: false, message: '' };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering issue occurred.',
    };
  }

  public componentDidCatch(error: Error) {
    // Keep console visibility for QA debugging without crashing the page
    console.error('[MemoryOS ErrorBoundary]', error);
  }

  private handleReload = () => {
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-black text-zinc-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-amber-400/30 bg-zinc-950 p-8 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="font-mono text-lg tracking-wider text-amber-200">
              SYSTEM RECOVERY MODE
            </h1>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              MemoryOS encountered a momentary hiccup. Your archived memories are safe.
            </p>
            <p className="mt-2 font-mono text-xs text-zinc-500 break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-amber-300/40 bg-amber-300/10 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-amber-200 transition hover:bg-amber-300/20"
            >
              <RefreshCw className="h-4 w-4" />
              Reboot Experience
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
