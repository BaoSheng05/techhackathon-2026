"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type RescueState = "idle" | "checking" | "ready" | "reloading" | "offline";

export function DemoRescueButton() {
  const router = useRouter();
  const [state, setState] = useState<RescueState>("idle");

  async function runRescue() {
    setState("checking");

    try {
      const response = await fetch(`/api/health?ts=${Date.now()}`, {
        cache: "no-store",
        headers: {
          "x-proofpath-demo-rescue": "1",
        },
      });

      if (!response.ok) {
        throw new Error(`Health check returned ${response.status}`);
      }

      setState("ready");
      router.refresh();

      window.setTimeout(() => {
        setState("reloading");
        window.location.reload();
      }, 650);
    } catch {
      setState("offline");
      window.setTimeout(() => {
        window.location.reload();
      }, 900);
    }
  }

  const label =
    state === "checking"
      ? "Checking"
      : state === "ready"
        ? "Refreshing"
        : state === "reloading"
          ? "Reloading"
          : state === "offline"
            ? "Server retry"
            : "Demo Rescue";

  return (
    <div className="fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-2">
      <button
        type="button"
        onClick={runRescue}
        disabled={state === "checking" || state === "ready" || state === "reloading"}
        className="group flex items-center gap-2 rounded-full border border-fern/25 bg-ink px-4 py-3 text-sm font-extrabold text-white shadow-[0_18px_50px_rgba(23,33,28,0.22)] transition hover:-translate-y-0.5 hover:bg-fern disabled:cursor-wait disabled:opacity-80"
        title="Runs a local health check, refreshes server-rendered data, then reloads the demo page."
      >
        <span className="flex h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_14px_rgba(212,167,44,0.9)]" />
        {label}
      </button>
      {state === "offline" && (
        <p className="max-w-[15rem] rounded-lg border border-risk/15 bg-white px-3 py-2 text-right text-xs font-semibold leading-5 text-ink/65 shadow-lg">
          If the local server is restarting, keep this tab open for a few seconds.
        </p>
      )}
    </div>
  );
}
