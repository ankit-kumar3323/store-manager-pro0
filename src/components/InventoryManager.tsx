import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { X, Plus, Minus, Package, MapPin } from 'lucide-react';
import { Product } from './ProductCard';

interface InventoryManagerProps {
  product: Product;
  onClose: () => void;
  onUpdateInventory: (productId: string, newStock: number) => void;
  onMoveProduct: (productId: string, newLocation: { floor: number; section: string; subsection: string }) => void;
  availableSections: Array<{
    id: string;
    floor: number;
    section: string;
    subsection: string;
    maxCapacity: number;
    currentStock: number;
  }>;
}

export function InventoryManager({ 
  product, 
  onClose, 
  onUpdateInventory, 
  onMoveProduct, 
  availableSections 
}: InventoryManagerProps) {
  const [operation, setOperation] = useState<'add' | 'remove' | 'move'>('add');
  const [quantity, setQuantity] = useState('1');
  const [selectedLocation, setSelectedLocation] = useState('');

  const handleQuantityChange = (type: 'add' | 'remove') => {
    const qty = parseInt(quantity) || 0;
    if (qty <= 0) return;

    if (type === 'add') {
      const newStock = product.currentStock + qty;
      if (newStock > product.maxCapacity) {
        alert(`Cannot add ${qty} items. Maximum capacity is ${product.maxCapacity}, current stock is ${product.currentStock}`);
        return;
      }
      onUpdateInventory(product.id, newStock);
    } else {
      const newStock = Math.max(0, product.currentStock - qty);
      onUpdateInventory(product.id, newStock);
    }
    onClose();
  };

  const handleMoveProduct = () => {
    if (!selectedLocation) {
      alert('Please select a destination location');
      return;
    }

    const section = availableSections.find(s => s.id === selectedLocation);
    if (section) {
      onMoveProduct(product.id, {
        floor: section.floor,
        section: section.section,
        subsection: section.subsection
      });
      onClose();
    }
  };

  const getCapacityColor = (capacity: string) => {
    switch (capacity) {
      case 'empty': return 'bg-red-500';
      case 'partial': return 'bg-yellow-500';
      case 'full': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const suitableAlternatives = availableSections.filter(section => 
    section.maxCapacity - section.currentStock >= product.currentStock &&
    !(section.floor === product.floor && section.section === product.section && section.subsection === product.subsection)
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md max-h-[90vh] overflow-auto">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Manage Inventory
            </div>
            <button 
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Product Info */}
          <div className="p-3 bg-accent rounded-lg">
            <h3 className="font-medium mb-2">{product.name}</h3>
            <p className="text-muted-foreground mb-2">SKU: {product.sku}</p>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Floor {product.floor} • {product.section} • {product.subsection}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Stock: {product.currentStock}/{product.maxCapacity}</span>
              <Badge variant={product.capacity === 'full' ? 'destructive' : 'secondary'}>
                {product.capacity.charAt(0).toUpperCase() + product.capacity.slice(1)}
              </Badge>
            </div>
          </div>

          {/* Operation Selector */}
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={operation === 'add' ? 'default' : 'outline'}
              onClick={() => setOperation('add')}
              className="h-12"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
            <Button
              variant={operation === 'remove' ? 'default' : 'outline'}
              onClick={() => setOperation('remove')}
              className="h-12"
            >
              <Minus className="h-4 w-4 mr-1" />
              Remove
            </Button>
            <Button
              variant={operation === 'move' ? 'default' : 'outline'}
              onClick={() => setOperation('move')}
              className="h-12"
            >
              <MapPin className="h-4 w-4 mr-1" />
              Move
            </Button>
          </div>

          {operation !== 'move' && (
            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  max={operation === 'remove' ? product.currentStock : product.maxCapacity - product.currentStock}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                />
              </div>
              
              {operation === 'add' && (
                <p className="text-muted-foreground text-sm">
                  Available space: {product.maxCapacity - product.currentStock} items
                </p>
              )}
              
              {operation === 'remove' && (
                <p className="text-muted-foreground text-sm">
                  Current stock: {product.currentStock} items
                </p>
              )}

              <Button 
                onClick={() => handleQuantityChange(operation)} 
                className="w-full"
                disabled={!quantity || parseInt(quantity) <= 0}
              >
                {operation === 'add' ? 'Add to Inventory' : 'Remove from Inventory'}
              </Button>
            </div>
          )}

          {operation === 'move' && (
            <div className="space-y-3">
              <Label>Move to Alternative Location</Label>
              
              {suitableAlternatives.length > 0 ? (
                <div className="space-y-2">
                  {suitableAlternatives.map((section) => (
                    <div
                      key={section.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedLocation === section.id 
                          ? 'border-primary bg-primary/10' 
                          : 'border-border hover:bg-accent'
                      }`}
                      onClick={() => setSelectedLocation(section.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span className="font-medium">
                            Floor {section.floor} • {section.section} • {section.subsection}
                          </span>
                        </div>
                        <div className={`w-2 h-2 rounded-full ${getCapacityColor(
                          section.currentStock === 0 ? 'empty' : 
                          section.currentStock < section.maxCapacity ? 'partial' : 'full'
                        )}`} />
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Available: {section.maxCapacity - section.currentStock}/{section.maxCapacity} items
                      </div>
                    </div>
                  ))}
                  
                  <Button 
                    onClick={handleMoveProduct} 
                    className="w-full"
                    disabled={!selectedLocation}
                  >
                    Move Product
                  </Button>
                </div>
              ) : (
                <div className="text-center py-6 text-muted-foreground">
                  <Package className="h-8 w-8 mx-auto mb-2" />
                  <p>No suitable alternative locations available</p>
                  <p className="text-sm">All sections are either full or too small</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}