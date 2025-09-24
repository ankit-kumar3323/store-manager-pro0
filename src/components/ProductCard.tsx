import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { MapPin, Package, AlertCircle } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  sku: string;
  floor: number;
  section: string;
  subsection: string;
  capacity: 'empty' | 'partial' | 'full';
  currentStock: number;
  maxCapacity: number;
}

interface ProductCardProps {
  product: Product;
  onLocationClick: (product: Product) => void;
}

export function ProductCard({ product, onLocationClick }: ProductCardProps) {
  const getCapacityColor = (capacity: string) => {
    switch (capacity) {
      case 'empty': return 'bg-red-500';
      case 'partial': return 'bg-yellow-500';
      case 'full': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getCapacityText = (capacity: string) => {
    switch (capacity) {
      case 'empty': return 'Empty';
      case 'partial': return 'Partial';
      case 'full': return 'Full';
      default: return 'Unknown';
    }
  };

  return (
    <Card className="mb-3 shadow-sm border border-border">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-medium text-foreground mb-1">{product.name}</h3>
            <p className="text-muted-foreground">SKU: {product.sku}</p>
          </div>
          <Badge variant={product.capacity === 'full' ? 'destructive' : 'secondary'} className="ml-2">
            {getCapacityText(product.capacity)}
          </Badge>
        </div>
        
        <div 
          className="flex items-center gap-3 p-3 bg-accent rounded-lg cursor-pointer hover:bg-accent/80 transition-colors"
          onClick={() => onLocationClick(product)}
        >
          <MapPin className="h-4 w-4 text-primary" />
          <div className="flex-1">
            <p className="font-medium">Floor {product.floor} • Section {product.section} • {product.subsection}</p>
            <div className="flex items-center gap-2 mt-1">
              <Package className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">{product.currentStock}/{product.maxCapacity} items</span>
              <div className={`w-2 h-2 rounded-full ${getCapacityColor(product.capacity)}`} />
            </div>
          </div>
        </div>

        {product.capacity === 'full' && (
          <div className="flex items-center gap-2 mt-3 p-2 bg-destructive/10 rounded-lg">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <span className="text-destructive">Section is full - check alternatives below</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}