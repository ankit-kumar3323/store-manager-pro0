import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { useOfflineManager } from './OfflineManager';
import { 
  Download, 
  Smartphone, 
  CheckCircle, 
  AlertCircle,
  Trash2,
  RefreshCw,
  HardDrive
} from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function PWAManager() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showInstallCard, setShowInstallCard] = useState(false);
  const { isOnline, clearCache, getCacheInfo, getPendingChanges } = useOfflineManager();

  useEffect(() => {
    // Check if app is already installed
    const checkInstalled = () => {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
        setIsInstalled(true);
      } else if ((window.navigator as any).standalone === true) {
        setIsInstalled(true); // iOS Safari
      }
    };

    checkInstalled();

    // Listen for beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      
      // Show install card if not already installed
      if (!isInstalled && !localStorage.getItem('installPromptDismissed')) {
        setShowInstallCard(true);
      }
    };

    // Listen for app installed event
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setShowInstallCard(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [isInstalled]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const choiceResult = await deferredPrompt.userChoice;
    
    if (choiceResult.outcome === 'accepted') {
      console.log('User accepted the install prompt');
    }
    
    setDeferredPrompt(null);
    setShowInstallCard(false);
  };

  const handleDismissInstall = () => {
    setShowInstallCard(false);
    localStorage.setItem('installPromptDismissed', 'true');
  };

  const handleClearCache = () => {
    clearCache();
    window.location.reload();
  };

  const cacheInfo = getCacheInfo();
  const pendingChanges = getPendingChanges();

  if (isInstalled) {
    return (
      <Card className="mb-4">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <CardTitle className="text-base">App Installed</CardTitle>
          </div>
          <CardDescription>
            Store Manager is installed and ready for offline use
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Connection Status</span>
            <Badge variant={isOnline ? "default" : "secondary"}>
              {isOnline ? "Online" : "Offline"}
            </Badge>
          </div>
          
          {pendingChanges.length > 0 && (
            <Alert>
              <RefreshCw className="h-4 w-4" />
              <AlertDescription>
                {pendingChanges.length} changes pending sync when online
              </AlertDescription>
            </Alert>
          )}
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Cached Data</span>
            <div className="flex items-center gap-1">
              <HardDrive className="h-3 w-3" />
              <span className="text-xs">
                {Object.keys(cacheInfo).length} collections
              </span>
            </div>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearCache}
            className="w-full"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear Cache & Restart
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (showInstallCard && deferredPrompt) {
    return (
      <Card className="mb-4 border-blue-200 bg-blue-50">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-blue-600" />
            <CardTitle className="text-base">Install Store Manager</CardTitle>
          </div>
          <CardDescription>
            Install this app for the best mobile experience with offline capabilities
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <div className="flex gap-2">
            <Button onClick={handleInstallClick} size="sm" className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              Install App
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleDismissInstall}
            >
              Maybe Later
            </Button>
          </div>
          
          <div className="mt-3 text-xs text-muted-foreground">
            <p>✓ Works offline</p>
            <p>✓ Camera barcode scanning</p>
            <p>✓ Real-time inventory tracking</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}