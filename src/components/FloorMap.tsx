import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Building, MapPin } from "lucide-react";
import { Product } from "./ProductCard";

interface FloorMapProps {
  selectedProduct?: Product;
  onClose: () => void;
}

export function FloorMap({ selectedProduct, onClose }: FloorMapProps) {
  if (!selectedProduct) return null;

  // Mock floor layout data
  const floorLayout = {
    1: {
      sections: ['A', 'B', 'C', 'D'],
      subsections: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'D1', 'D2']
    },
    2: {
      sections: ['E', 'F', 'G', 'H'],
      subsections: ['E1', 'E2', 'F1', 'F2', 'G1', 'G2', 'H1', 'H2']
    },
    3: {
      sections: ['I', 'J', 'K', 'L'],
      subsections: ['I1', 'I2', 'J1', 'J2', 'K1', 'K2', 'L1', 'L2']
    }
  };

  const currentFloor = floorLayout[selectedProduct.floor as keyof typeof floorLayout];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md max-h-[90vh] overflow-auto">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Floor {selectedProduct.floor} Layout
            </div>
            <button 
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-3 bg-primary/10 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="font-medium">Current Location</span>
            </div>
            <p>{selectedProduct.name}</p>
            <p className="text-muted-foreground">Section {selectedProduct.section} • {selectedProduct.subsection}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            {currentFloor.sections.map((section) => (
              <div
                key={section}
                className={`p-3 border rounded-lg text-center ${
                  section === selectedProduct.section 
                    ? 'bg-primary text-primary-foreground border-primary' 
                    : 'bg-card border-border'
                }`}
              >
                <div className="font-medium">Section {section}</div>
                {section === selectedProduct.section && (
                  <Badge variant="secondary" className="mt-1">
                    Current
                  </Badge>
                )}
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-medium mb-2">Subsections in {selectedProduct.section}</h4>
            <div className="grid grid-cols-2 gap-2">
              {currentFloor.subsections
                .filter(sub => sub.startsWith(selectedProduct.section))
                .map((subsection) => (
                <div
                  key={subsection}
                  className={`p-2 border rounded text-center text-sm ${
                    subsection === selectedProduct.subsection
                      ? 'bg-accent border-primary text-primary' 
                      : 'bg-card border-border'
                  }`}
                >
                  {subsection}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}