'use client';

import { useState, useEffect } from 'react';
import { ArrowDownTrayIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { usePWA } from '@/hooks/usePWA';
import { Button } from '@/components/ui/Button';

export function InstallPrompt() {
  const { isInstallable, isInstalled, promptInstall } = usePWA();
  const [isDismissed, setIsDismissed] = useState(false);

  // Check if user has previously dismissed the prompt
  useEffect(() => {
    const dismissed = localStorage.getItem('pwa-install-dismissed');
    if (dismissed === 'true') {
      setIsDismissed(true);
    }
  }, []);

  const handleInstall = async () => {
    const accepted = await promptInstall();
    if (accepted) {
      // User accepted the install prompt
      setIsDismissed(true);
    }
  };

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('pwa-install-dismissed', 'true');
  };

  // Don't show if already installed, dismissed, or not installable
  if (isInstalled || isDismissed || !isInstallable) {
    return null;
  }

  return (
    <div className="glass-card p-4 mb-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0">
          <ArrowDownTrayIcon className="w-6 h-6 text-accent-amber" />
        </div>
        <div>
          <p className="text-sm font-medium text-text-primary">
            Install Gambit
          </p>
          <p className="text-xs text-text-secondary">
            Add to your home screen for the full experience
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button onClick={handleInstall} className="text-sm py-2">
          Install
        </Button>
        <button
          onClick={handleDismiss}
          className="text-text-secondary hover:text-accent-amber transition-smooth p-1"
          aria-label="Dismiss"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
