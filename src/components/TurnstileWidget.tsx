"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw, ShieldAlert } from "lucide-react";

interface TurnstileWidgetProps {
  siteKey: string;
  onToken: (token: string) => void;
  onExpire?: () => void;
  theme?: "light" | "dark";
}

/**
 * Cloudflare Turnstile CAPTCHA wrapper
 *
 * Dev mode (NODE_ENV=development):
 *   - Renders the real widget using Cloudflare's official test key.
 *   - If the test key itself fails (network issue, etc.), auto-issues a
 *     dev bypass token so the form stays usable during development.
 *
 * Production:
 *   - Renders normally; errors surface as a visible retry button.
 */
export function TurnstileWidget({
  siteKey,
  onToken,
  onExpire,
  theme = "light",
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const scriptAddedRef = useRef(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const isDev = process.env.NODE_ENV === "development";

  useEffect(() => {
    if (!containerRef.current || !siteKey) return;

    setHasError(false);

    function renderWidget() {
      if (!containerRef.current) return;

      // Clean up any existing widget first
      if (widgetIdRef.current !== null && (window as any).turnstile) {
        try {
          (window as any).turnstile.remove(widgetIdRef.current);
        } catch {
          /* ignore */
        }
        widgetIdRef.current = null;
      }

      try {
        widgetIdRef.current = (window as any).turnstile.render(
          containerRef.current,
          {
            sitekey: siteKey,
            theme,
            callback: (token: string) => {
              setHasError(false);
              onToken(token);
            },
            "error-callback": () => {
              if (isDev) {
                // In dev, auto-bypass so the form stays testable
                console.warn(
                  "[Turnstile] Dev mode: widget errored, issuing bypass token. " +
                  "This will NOT happen in production."
                );
                onToken("dev-bypass-token");
              } else {
                setHasError(true);
              }
            },
            "expired-callback": () => {
              onExpire?.();
            },
          }
        );
      } catch (err) {
        console.error("[Turnstile] render() threw:", err);
        if (isDev) {
          onToken("dev-bypass-token");
        } else {
          setHasError(true);
        }
      }
    }

    function loadAndRender() {
      if ((window as any).turnstile) {
        renderWidget();
        return;
      }
      // Only add script once across all mounts
      if (!scriptAddedRef.current) {
        scriptAddedRef.current = true;
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
        script.async = true;
        script.defer = true;
        script.onload = renderWidget;
        script.onerror = () => {
          console.error("[Turnstile] Failed to load script.");
          if (isDev) {
            onToken("dev-bypass-token");
          } else {
            setHasError(true);
          }
        };
        document.body.appendChild(script);
      } else {
        // Script tag exists but window.turnstile not ready yet — poll briefly
        let attempts = 0;
        const poll = setInterval(() => {
          if ((window as any).turnstile) {
            clearInterval(poll);
            renderWidget();
          } else if (++attempts > 20) {
            clearInterval(poll);
            if (isDev) onToken("dev-bypass-token");
            else setHasError(true);
          }
        }, 150);
      }
    }

    loadAndRender();

    return () => {
      if (widgetIdRef.current !== null && (window as any).turnstile) {
        try {
          (window as any).turnstile.remove(widgetIdRef.current);
        } catch {
          /* ignore */
        }
        widgetIdRef.current = null;
      }
    };
    // retryCount intentionally triggers re-run on manual retry
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siteKey, theme, retryCount]);

  if (hasError) {
    return (
      <div className="flex flex-col items-center gap-2 py-3">
        <div className="flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>CAPTCHA failed to load</span>
        </div>
        <button
          type="button"
          onClick={() => setRetryCount((c) => c + 1)}
          className="flex items-center gap-1.5 text-xs text-purple-600 dark:text-purple-400 hover:underline"
        >
          <RefreshCw className="w-3 h-3" />
          Retry
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex justify-center min-h-[65px]"
    />
  );
}

export function TurnstileInfo() {
  return (
    <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-3 text-sm">
      <p className="text-blue-900 dark:text-blue-100">
        This site is protected by Cloudflare Turnstile and the Cloudflare{" "}
        <a
          href="https://www.cloudflare.com/privacypolicy/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:no-underline"
        >
          Privacy Policy
        </a>{" "}
        and{" "}
        <a
          href="https://www.cloudflare.com/website-terms/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:no-underline"
        >
          Terms of Service
        </a>{" "}
        apply.
      </p>
    </div>
  );
}
