"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

// Define the interface for the BeforeInstallPromptEvent
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: Array<string>;
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

declare global {
  interface Window {
    deferredPrompt?: BeforeInstallPromptEvent;
  }
}

export default function InstallPwaButton() {
  const [installEvent, setInstallEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isAppInstalled, setIsAppInstalled] = useState(false);

  useEffect(() => {
    // 1. Check if the app is already installed
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(display-mode: standalone)").matches
    ) {
      setIsAppInstalled(true);
    }

    // 2. Check if the event already fired and was stashed by the layout script
    if (window.deferredPrompt) {
      setInstallEvent(window.deferredPrompt);
    }

    // 3. Listen for the event in case it fires now or the layout script signals it
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };

    const handleStashedEvent = () => {
      if (window.deferredPrompt) {
        setInstallEvent(window.deferredPrompt);
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("pwa-prompt-available", handleStashedEvent);

    // 4. Listen for app installed event
    const handleAppInstalled = () => {
      setIsAppInstalled(true);
      setInstallEvent(null);
      window.deferredPrompt = undefined;
    };

    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("pwa-prompt-available", handleStashedEvent);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = () => {
    if (!installEvent) {
      return;
    }
    // Show the install prompt
    installEvent.prompt();
    // Wait for the user to respond to the prompt
    installEvent.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === "accepted") {
        console.log("User accepted the install prompt");
        setIsAppInstalled(true);
      } else {
        console.log("User dismissed the install prompt");
      }
      // Clear the saved prompt event
      setInstallEvent(null);
      window.deferredPrompt = undefined;
    });
  };

  // Only show the button if the event has fired and the app isn't already installed
  if (!installEvent || isAppInstalled) {
    return null;
  }

  return (
    <Button 
      onClick={handleInstallClick} 
      variant="outline" 
      size="sm" 
      className="h-9 shrink-0"
    >
      <Download className="mr-2 h-4 w-4" />
      Install App
    </Button>
  );
}
