import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Camera, X, Zap, Keyboard } from 'lucide-react';

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  onClose: () => void;
  isOpen: boolean;
}

export function BarcodeScanner({ onScan, onClose, isOpen }: BarcodeScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState('');
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [manualBarcode, setManualBarcode] = useState('');

  useEffect(() => {
    if (isOpen && isScanning) {
      startCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, isScanning]);

  const startCamera = async () => {
    try {
      setError('');
      
      // Check if camera is available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError('Camera not supported on this device.');
        return;
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.error('Error accessing camera:', err);
      
      if (err.name === 'NotAllowedError') {
        setError('Camera access denied. Please allow camera permissions in your browser settings and refresh the page.');
      } else if (err.name === 'NotFoundError') {
        setError('No camera found on this device.');
      } else if (err.name === 'NotSupportedError') {
        setError('Camera not supported on this device.');
      } else if (err.name === 'NotReadableError') {
        setError('Camera is being used by another application.');
      } else {
        setError('Unable to access camera. Please try again or enter barcode manually.');
      }
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const simulateBarcodeScan = () => {
    // Simulate scanning a barcode for demo purposes
    const mockBarcodes = [
      '1234567890123',
      '9876543210987',
      '4567891234567',
      '7890123456789'
    ];
    const randomBarcode = mockBarcodes[Math.floor(Math.random() * mockBarcodes.length)];
    onScan(randomBarcode);
    handleClose();
  };

  const handleClose = () => {
    stopCamera();
    setIsScanning(false);
    setShowManualEntry(false);
    setManualBarcode('');
    setError('');
    onClose();
  };

  const handleManualSubmit = () => {
    if (manualBarcode.trim()) {
      onScan(manualBarcode.trim());
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="h-5 w-5" />
              Barcode Scanner
            </div>
            <button 
              onClick={handleClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!isScanning && !showManualEntry ? (
            <div className="text-center space-y-4">
              <div className="p-8 bg-accent rounded-lg">
                <Camera className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Ready to scan barcode</p>
              </div>
              <div className="space-y-2">
                <Button onClick={() => setIsScanning(true)} className="w-full">
                  <Camera className="h-4 w-4 mr-2" />
                  Start Camera
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowManualEntry(true)} 
                  className="w-full"
                >
                  <Keyboard className="h-4 w-4 mr-2" />
                  Enter Manually
                </Button>
              </div>
            </div>
          ) : showManualEntry ? (
            <div className="space-y-4">
              <div className="text-center p-6 bg-accent rounded-lg">
                <Keyboard className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-muted-foreground">Enter barcode manually</p>
              </div>
              
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="manual-barcode">Barcode or SKU</Label>
                  <Input
                    id="manual-barcode"
                    value={manualBarcode}
                    onChange={(e) => setManualBarcode(e.target.value)}
                    placeholder="Enter barcode or SKU"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleManualSubmit();
                      }
                    }}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowManualEntry(false)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button 
                    onClick={handleManualSubmit}
                    disabled={!manualBarcode.trim()}
                    className="flex-1"
                  >
                    Search
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {error ? (
                <div className="text-center space-y-4">
                  <div className="p-4 bg-destructive/10 rounded-lg">
                    <p className="text-destructive mb-3">{error}</p>
                    {error.includes('Camera access denied') && (
                      <div className="text-sm text-muted-foreground space-y-2">
                        <p>To enable camera access:</p>
                        <ol className="text-left list-decimal list-inside space-y-1">
                          <li>Look for the camera icon in your browser's address bar</li>
                          <li>Click it and select "Allow"</li>
                          <li>Refresh the page if needed</li>
                        </ol>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setIsScanning(false)}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setIsScanning(false);
                        setShowManualEntry(true);
                      }}
                      className="flex-1"
                    >
                      <Keyboard className="h-4 w-4 mr-1" />
                      Manual Entry
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 border-2 border-primary/50 rounded-lg">
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-32 border-2 border-primary rounded-lg">
                        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary"></div>
                        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary"></div>
                        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary"></div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary"></div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center space-y-2">
                    <p className="text-muted-foreground">Position barcode within the frame</p>
                    <Button onClick={simulateBarcodeScan} className="w-full">
                      <Zap className="h-4 w-4 mr-2" />
                      Simulate Scan (Demo)
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}