import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if running in standalone mode
    const standalone = window.matchMedia('(display-mode: standalone)').matches;
    setIsStandalone(standalone);

    // Check if iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);

    // Check if user has previously dismissed the prompt
    const dismissed = localStorage.getItem('pwa-install-dismissed');
    if (dismissed) {
      const dismissedTime = parseInt(dismissed);
      const daysSinceDismissed = (Date.now() - dismissedTime) / (1000 * 60 * 60 * 24);
      if (daysSinceDismissed < 7) {
        return; // Don't show for 7 days after dismissal
      }
    }

    // Listen for the beforeinstallprompt event (Android/Chrome)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      
      // Show prompt after a short delay
      setTimeout(() => {
        setShowPrompt(true);
      }, 3000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // For iOS, show prompt if not in standalone and not dismissed
    if (iOS && !standalone && !dismissed) {
      setTimeout(() => {
        setShowPrompt(true);
      }, 5000);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // Show the install prompt
    await deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      console.log('User accepted the install prompt');
    }

    // Clear the deferredPrompt
    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('pwa-install-dismissed', Date.now().toString());
  };

  // Don't show if already installed or running in standalone mode
  if (isStandalone || !showPrompt) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
      <div className="mx-auto max-w-[375px] bg-white shadow-lg border-t border-[#F5E6D3] pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="p-4">
          <button
            onClick={handleDismiss}
            className="absolute top-2 right-2 p-2 text-[#7A6F6F] hover:text-[#2D2424] transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-3 pr-8">
            <div className="w-12 h-12 bg-[#D96F4E] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              🏠
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-[#2D2424] mb-1">
                Install Hearth App
              </h3>
              <p className="text-sm text-[#7A6F6F] mb-3">
                Add Hearth to your home screen for quick access and a better experience.
              </p>

              {isIOS ? (
                <div className="bg-[#FFFBF7] p-3 rounded-lg border border-[#F5E6D3]">
                  <p className="text-sm text-[#2D2424] mb-2">
                    To install on iPhone:
                  </p>
                  <ol className="text-sm text-[#7A6F6F] space-y-1 ml-4 list-decimal">
                    <li>Tap the Share button <span className="inline-block">📤</span></li>
                    <li>Scroll down and tap "Add to Home Screen"</li>
                    <li>Tap "Add" in the top right</li>
                  </ol>
                </div>
              ) : deferredPrompt ? (
                <button
                  onClick={handleInstallClick}
                  className="w-full bg-[#D96F4E] text-white py-3 rounded-full font-semibold hover:bg-[#c05f3e] transition-colors"
                >
                  Install App
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}