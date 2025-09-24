import { useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Scan, MapPin, Package, X } from 'lucide-react';
import { BarcodeScanner } from './BarcodeScanner';
import { NativeBarcodeScanner } from './NativeBarcodeScanner';
import { Product } from './ProductCard';

interface QuickScannerProps {
  products: Product[];
  onProductFound: (product: Product) => void;
}

export function QuickScanner({ products, onProductFound }: QuickScannerProps) {
  const [showScanner, setShowScanner] = useState(false);
  const [scanResult, setScanResult] = useState<Product | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleBarcodeScan = (barcode: string) => {
    // Find product by barcode or SKU
    const foundProduct = products.find(p => 
      p.barcode === barcode || p.sku === barcode
    );

    if (foundProduct) {
      setScanResult(foundProduct);
      setShowResult(true);
      onProductFound(foundProduct);
    } else {
      // Show not found message
      setScanResult(null);
      setShowResult(true);
    }
  };

  const closeResult = () => {
    setShowResult(false);
    setScanResult(null);
  };

  return (
    <>
      <Card className="mb-4 bg-primary text-primary-foreground">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Scan className="h-6 w-6" />
              <div>
                <h3 className="font-medium">Quick Scanner</h3>
                <p className="text-primary-foreground/80 text-sm">Scan or enter barcode to find product</p>
              </div>
            </div>
            <Button 
              variant="secondary" 
              size="sm"
              onClick={() => setShowScanner(true)}
            >
              <Scan className="h-4 w-4 mr-2" />
              Scan
            </Button>
          </div>
        </CardContent>
      </Card>

      {Capacitor.isNativePlatform() ? (
        showScanner && (
          <NativeBarcodeScanner
            onScanResult={handleBarcodeScan}
            onClose={() => setShowScanner(false)}
          />
        )
      ) : (
        <BarcodeScanner
          isOpen={showScanner}
          onScan={handleBarcodeScan}
          onClose={() => setShowScanner(false)}
        />
      )}

      {/* Scan Result Modal */}
      {showResult && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">Scan Result</h3>
                <button 
                  onClick={closeResult}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {scanResult ? (
                <div className="space-y-4">
                  <div className="text-center">
                    <Package className="h-12 w-12 mx-auto mb-3 text-green-500" />
                    <h4 className="font-medium text-green-700 mb-2">Product Found!</h4>
                  </div>
                  
                  <div className="p-4 bg-accent rounded-lg space-y-3">
                    <div>
                      <h4 className="font-medium">{scanResult.name}</h4>
                      <p className="text-muted-foreground">SKU: {scanResult.sku}</p>
                      {scanResult.barcode && (
                        <p className="text-muted-foreground">Barcode: {scanResult.barcode}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>Floor {scanResult.floor} • {scanResult.section} • {scanResult.subsection}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span>Stock: {scanResult.currentStock}/{scanResult.maxCapacity}</span>
                      <Badge variant={scanResult.capacity === 'full' ? 'destructive' : 'secondary'}>
                        {scanResult.capacity.charAt(0).toUpperCase() + scanResult.capacity.slice(1)}
                      </Badge>
                    </div>
                  </div>
                  
                  <Button onClick={closeResult} className="w-full">
                    Got it
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 text-center">
                  <div>
                    <Package className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                    <h4 className="font-medium text-destructive mb-2">Product Not Found</h4>
                    <p className="text-muted-foreground">The scanned barcode doesn't match any products in the system.</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={closeResult} className="flex-1">
                      Cancel
                    </Button>
                    <Button onClick={() => setShowScanner(true)} className="flex-1">
                      Scan Again
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}