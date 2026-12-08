"use client";

import { useEffect, useState } from "react";
import { LuBell, LuBellOff, LuX } from "react-icons/lu";

export default function PushNotificationSetup() {
  const [status, setStatus] = useState<"idle" | "prompt" | "granted" | "denied" | "unsupported">("idle");
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      setStatus("unsupported");
      return;
    }
    const perm = Notification.permission;
    if (perm === "granted") {
      setStatus("granted");
      registerAndSubscribe();
    } else if (perm === "denied") {
      setStatus("denied");
    } else {
      setStatus("prompt");
    }
  }, []);

  async function registerAndSubscribe() {
    try {
      const reg = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;

      const existing = await reg.pushManager.getSubscription();
      const subscription = existing ?? await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "",
        ),
      });

      const token = sessionStorage.getItem("admin_token");
      if (token) {
        await fetch("/api/admin/push-subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-admin-token": token },
          body: JSON.stringify(subscription),
        });
      }
    } catch (err) {
      console.error("Push setup error:", err);
    }
  }

  async function requestPermission() {
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      setStatus("granted");
      await registerAndSubscribe();
    } else {
      setStatus("denied");
    }
  }

  if (status === "granted" || status === "unsupported" || status === "idle" || dismissed) return null;

  return (
    <div className="mx-4 mb-4 mt-0 flex items-center justify-between gap-3 rounded-2xl bg-sky/10 px-5 py-3.5 ring-1 ring-sky/20 sm:mx-6">
      <div className="flex items-center gap-3">
        <LuBell className="h-5 w-5 shrink-0 text-sky-deep" />
        <div>
          <p className="text-sm font-semibold text-ink">
            {status === "prompt" ? "Enable appointment notifications?" : "Notifications blocked"}
          </p>
          <p className="text-xs text-ink-soft">
            {status === "prompt"
              ? "Get instant alerts on this device when a new appointment is booked."
              : "Allow notifications in your browser settings to receive alerts."}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {status === "prompt" && (
          <button
            onClick={requestPermission}
            className="rounded-full bg-sky px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-sky/30 transition hover:bg-sky-deep"
          >
            Enable
          </button>
        )}
        {status === "denied" && (
          <LuBellOff className="h-4 w-4 text-ink-faint" />
        )}
        <button onClick={() => setDismissed(true)} className="text-ink-faint hover:text-ink-soft" aria-label="Dismiss">
          <LuX className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function urlBase64ToUint8Array(base64String: string): ArrayBuffer {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(base64);
  const arr = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
  return arr.buffer;
}
