import React, { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertCircle, RefreshCw, Home } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // If a module script failed to load (e.g. dev server restarted or network blip), auto-reload once
    const isModuleLoadError =
      error?.message?.includes("Importing a module script failed") ||
      error?.message?.includes("Failed to fetch dynamically imported module") ||
      error?.name === "ChunkLoadError";

    if (isModuleLoadError) {
      const lastReload = sessionStorage.getItem("nav_err_reload");
      const now = Date.now();
      if (!lastReload || now - parseInt(lastReload, 10) > 8000) {
        sessionStorage.setItem("nav_err_reload", String(now));
        window.location.reload();
        return;
      }
    }
    console.error("Uncaught error caught by ErrorBoundary:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      const isModuleLoadError =
        this.state.error?.message?.includes("Importing a module script failed") ||
        this.state.error?.message?.includes("Failed to fetch dynamically imported module");

      return (
        <div className="min-h-screen bg-[#F5F8FC] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl border border-[#DCE6F5] shadow-xl p-6 sm:p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 mb-5">
              <AlertCircle className="h-7 w-7" />
            </div>

            <h1 className="text-xl font-bold text-[#0B1729]">
              {isModuleLoadError ? "Application Updated" : "Something Went Wrong"}
            </h1>

            <p className="mt-2 text-sm text-[#52627C] leading-relaxed">
              {isModuleLoadError
                ? "A fresh version of this page is available. Please refresh to load the latest updates."
                : "We encountered an unexpected error while rendering this page. You can try refreshing or return to the homepage."}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#1466E8] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#0E54C4] transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Refresh Page</span>
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE6F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1729] hover:bg-[#F3F6FB] transition-colors"
              >
                <Home className="h-4 w-4" />
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
