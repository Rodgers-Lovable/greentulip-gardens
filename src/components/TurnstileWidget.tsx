"use client";

import { useEffect, useRef, useState } from "react";
import { LuTriangleAlert } from "react-icons/lu";
import companyData from "@/data/company.json";
import { formatPhone } from "@/lib/phone";
import { whatsappUrl } from "@/lib/whatsapp";

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const SCRIPT_TIMEOUT_MS = 15000;

let scriptPromise: Promise<TurnstileApi> | null = null;

// Loads Cloudflare's script once. A failed load can be retried by the next mount.
const loadTurnstile = () => {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      scriptPromise = null;
      script.remove();
      reject(new Error("Turnstile failed to load"));
    };
    const timer = window.setTimeout(fail, SCRIPT_TIMEOUT_MS);
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => {
      window.clearTimeout(timer);
      if (window.turnstile) resolve(window.turnstile);
      else fail();
    };
    script.onerror = () => {
      window.clearTimeout(timer);
      fail();
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
};

const problems = {
  expired: "The spam check expired. Please complete it again.",
  failed: "The spam check didn't load. Please reload the page, or send us your enquiry on",
};

// Remount (change the key) to get a fresh token.
export function TurnstileWidget({ onToken }: { onToken: (token: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [problem, setProblem] = useState<keyof typeof problems | null>(siteKey ? null : "failed");

  useEffect(() => {
    const container = containerRef.current;
    if (!siteKey || !container) return;

    let cancelled = false;
    let widgetId: string | undefined;
    const drop = (reason: keyof typeof problems) => {
      onToken("");
      setProblem(reason);
    };

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled) return;
        widgetId = turnstile.render(container, {
          sitekey: siteKey,
          theme: "light",
          // The flexible widget needs 300px, so narrow phones get the compact one.
          size: container.clientWidth < 300 ? "compact" : "flexible",
          "response-field": false,
          callback: (token: string) => {
            setProblem(null);
            onToken(token);
          },
          "expired-callback": () => drop("expired"),
          "timeout-callback": () => drop("expired"),
          "unsupported-callback": () => drop("failed"),
          "error-callback": () => {
            drop("failed");
            return true;
          },
        });
      })
      .catch(() => {
        if (!cancelled) drop("failed");
      });

    return () => {
      cancelled = true;
      if (widgetId) window.turnstile?.remove(widgetId);
      onToken("");
    };
  }, [onToken]);

  return (
    <div role="group" aria-label="Spam check" className="@container">
      {/* Height is reserved so the form doesn't jump when the widget arrives. */}
      <div ref={containerRef} className="min-h-36.5 @min-[18.75rem]:min-h-17.75" />
      <div role="status">
        {problem && (
          <p className="mt-2 flex items-start gap-2 text-sm text-destructive">
            <LuTriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              {problems[problem]}
              {problem === "failed" && (
                <>
                  {" "}
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="underline">
                    WhatsApp ({formatPhone(companyData.company.contact.phone)})
                  </a>
                  .
                </>
              )}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
