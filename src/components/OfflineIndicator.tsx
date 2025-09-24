import { useState, useEffect } from 'react';
import { useOfflineManager } from './OfflineManager';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Wifi, 
  WifiOff, 
  Database, 
  RotateCcw, 
  CheckCircle,
  Clock,
  Info
} from 'lucide-react';

export function OfflineIndicator() {
  const { isOnline, getCacheInfo, getPendingChanges } = useOfflineManager();
  const [showDetails, setShowDetails] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    const updatePendingCount = () => {
      const pending = getPendingChanges();
      setPendingCount(pending.length);
    };

    updatePendingCount();
    
    // Update every 5 seconds
    const interval = setInterval(updatePendingCount, 5000);
    return () => clearInterval(interval);
  }, [getPendingChanges]);

  const cacheInfo = getCacheInfo();

  if (isOnline && pendingCount === 0) {
    return null; // Don't show anything when online and no pending changes
  }

  return (
    <div className="fixed top-4 left-4 right-4 z-50">
      <Alert className={`${isOnline ? 'border-green-200 bg-green-50' : 'border-orange-200 bg-orange-50'} shadow-lg`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isOnline ? (
              <Wifi className="h-4 w-4 text-green-600" />
            ) : (
              <WifiOff className="h-4 w-4 text-orange-600" />
            )}
            
            <AlertDescription className="m-0">
              {isOnline ? (
                <span className="text-green-800">
                  Online {pendingCount > 0 && `• Syncing ${pendingCount} changes`}
                </span>
              ) : (
                <span className="text-orange-800">
                  Offline • Using cached data
                </span>
              )}
            </AlertDescription>
          </div>

          <div className="flex items-center gap-2">
            {pendingCount > 0 && (
              <Badge variant="secondary" className="text-xs">
                <Clock className="h-3 w-3 mr-1" />
                {pendingCount}
              </Badge>
            )}
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDetails(!showDetails)}
              className="h-6 px-2"
            >
              <Info className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {showDetails && (
          <div className="mt-3 pt-3 border-t border-current/20">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-1">
                <Database className="h-3 w-3" />
                Products: {cacheInfo.products?.itemCount || 0}
              </div>
              <div className="flex items-center gap-1">
                <Database className="h-3 w-3" />
                Sections: {cacheInfo.sections?.itemCount || 0}
              </div>
              {pendingCount > 0 && (
                <div className="flex items-center gap-1 col-span-2">
                  <RotateCcw className="h-3 w-3" />
                  Pending sync: {pendingCount} changes
                </div>
              )}
              {isOnline && pendingCount === 0 && (
                <div className="flex items-center gap-1 col-span-2 text-green-600">
                  <CheckCircle className="h-3 w-3" />
                  All data synchronized
                </div>
              )}
            </div>
          </div>
        )}
      </Alert>
    </div>
  );
}