import { useState, useEffect } from 'react';
import { WifiOff } from 'lucide-react';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowNotification(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!showNotification && isOnline) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        showNotification ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="mx-auto max-w-[375px]">
        <div
          className={`mx-4 mt-4 p-4 rounded-2xl shadow-lg flex items-center gap-3 ${
            isOnline
              ? 'bg-[#4CAF50] text-white'
              : 'bg-[#2D2424] text-white'
          }`}
        >
          {!isOnline && <WifiOff className="w-5 h-5" />}
          <div className="flex-1">
            <p className="font-semibold">
              {isOnline ? '✓ Back Online' : 'No Internet Connection'}
            </p>
            <p className="text-sm opacity-90">
              {isOnline
                ? 'Your connection has been restored'
                : 'Some features may be limited'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
