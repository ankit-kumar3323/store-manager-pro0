import { useState } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Card, CardContent } from './ui/card';
import { Camera as CameraIcon, Scan, X, AlertCircle } from 'lucide-react';

interface NativeBarcodeScannerProps {
  onScanResult: (barcode: string) => void;
  onClose: () => void;
}

export function NativeBarcodeScanner({ onScanResult, onClose }: NativeBarcodeScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleScan = async () => {
    if (!Capacitor.isNativePlatform()) {
      setError('Camera is only available on mobile devices');
      return;
    }

    try {
      setIsScanning(true);
      setError(null);

      // Request camera permissions
      const permissionStatus = await Camera.requestPermissions();
      
      if (permissionStatus.camera === 'denied') {
        setError('Camera permission denied. Please enable camera access in settings.');
        return;
      }

      // Take a photo
      const photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
        width: 300,
        height: 300
      });

      if (photo.dataUrl) {
        setCapturedImage(photo.dataUrl);
        
        // In a real app, you would process the image to extract barcode
        // For demo purposes, we'll simulate barcode detection
        setTimeout(() => {
          const simulatedBarcode = generateSimulatedBarcode();
          onScanResult(simulatedBarcode);
        }, 1000);
      }

    } catch (error: any) {
      console.error('Camera error:', error);
      if (error.message?.includes('cancelled')) {
        setError('Scan cancelled by user');
      } else {
        setError('Failed to access camera. Please try again.');
      }
    } finally {
      setIsScanning(false);
    }
  };

  const generateSimulatedBarcode = (): string => {
    // Simulate barcode detection from known products
    const knownBarcodes = [
      '1234567890123',
      '9876543210987', 
      '4567891234567',
      '7890123456789',
      '5432109876543'
    ];
    return knownBarcodes[Math.floor(Math.random() * knownBarcodes.length)];
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Scan Barcode</h3>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {capturedImage && (
            <div className="mb-4">
              <img 
                src={capturedImage} 
                alt="Captured" 
                className="w-full h-48 object-cover rounded-lg"
              />
              <p className="text-sm text-muted-foreground mt-2 text-center">
                Processing barcode...
              </p>
            </div>
          )}

          <div className="space-y-4">
            {Capacitor.isNativePlatform() ? (
              <>
                <Button 
                  onClick={handleScan}
                  disabled={isScanning}
                  className="w-full"
                  size="lg"
                >
                  {isScanning ? (
                    <>
                      <Scan className="h-5 w-5 mr-2 animate-pulse" />
                      Scanning...
                    </>
                  ) : (
                    <>
                      <CameraIcon className="h-5 w-5 mr-2" />
                      Open Camera
                    </>
                  )}
                </Button>
                
                <p className="text-sm text-muted-foreground text-center">
                  Tap to open camera and scan product barcode
                </p>
              </>
            ) : (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Camera scanning is only available in the mobile app. 
                  Install the app for full barcode scanning functionality.
                </AlertDescription>
              </Alert>
            )}

            <Button 
              variant="outline" 
              onClick={onClose}
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}