import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { X, Plus, Camera, Package } from 'lucide-react';
import { BarcodeScanner } from './BarcodeScanner';

export interface Category {
  id: string;
  name: string;
  description: string;
}

interface AddProductFormProps {
  onClose: () => void;
  onAddProduct: (product: any) => void;
  categories: Category[];
  sections: Array<{
    id: string;
    floor: number;
    section: string;
    subsection: string;
    maxCapacity: number;
    currentStock: number;
  }>;
}

export function AddProductForm({ onClose, onAddProduct, categories, sections }: AddProductFormProps) {
  const [showBarcodeScanner, setShowBarcodeScanner] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    barcode: '',
    description: '',
    categoryId: '',
    floor: '',
    section: '',
    subsection: '',
    quantity: '1'
  });

  const availableSections = sections.filter(s => s.currentStock < s.maxCapacity);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleBarcodeScanned = (barcode: string) => {
    setFormData(prev => ({ ...prev, barcode }));
  };

  const handleLocationChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === 'floor') {
      // Reset section and subsection when floor changes
      setFormData(prev => ({ ...prev, section: '', subsection: '' }));
    } else if (field === 'section') {
      // Reset subsection when section changes
      setFormData(prev => ({ ...prev, subsection: '' }));
    }
  };

  const getAvailableFloors = () => {
    return [...new Set(availableSections.map(s => s.floor))].sort();
  };

  const getAvailableSections = () => {
    if (!formData.floor) return [];
    return [...new Set(availableSections
      .filter(s => s.floor === parseInt(formData.floor))
      .map(s => s.section))].sort();
  };

  const getAvailableSubsections = () => {
    if (!formData.floor || !formData.section) return [];
    return availableSections
      .filter(s => s.floor === parseInt(formData.floor) && s.section === formData.section)
      .map(s => ({ subsection: s.subsection, capacity: s.maxCapacity - s.currentStock }))
      .sort((a, b) => a.subsection.localeCompare(b.subsection));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.sku || !formData.categoryId || !formData.floor || !formData.section || !formData.subsection) {
      alert('Please fill in all required fields');
      return;
    }

    const selectedSection = availableSections.find(s => 
      s.floor === parseInt(formData.floor) && 
      s.section === formData.section && 
      s.subsection === formData.subsection
    );

    if (!selectedSection) {
      alert('Selected section not found');
      return;
    }

    const newProduct = {
      id: Date.now().toString(),
      name: formData.name,
      sku: formData.sku,
      barcode: formData.barcode,
      description: formData.description,
      categoryId: formData.categoryId,
      floor: parseInt(formData.floor),
      section: formData.section,
      subsection: formData.subsection,
      currentStock: parseInt(formData.quantity),
      maxCapacity: selectedSection.maxCapacity,
      capacity: 'partial' as const
    };

    onAddProduct(newProduct);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
        <Card className="w-full max-w-md max-h-[90vh] overflow-auto">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add New Product
              </div>
              <button 
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sku">SKU *</Label>
                <Input
                  id="sku"
                  value={formData.sku}
                  onChange={(e) => handleInputChange('sku', e.target.value)}
                  placeholder="Enter SKU"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="barcode">Barcode</Label>
                <div className="flex gap-2">
                  <Input
                    id="barcode"
                    value={formData.barcode}
                    onChange={(e) => handleInputChange('barcode', e.target.value)}
                    placeholder="Scan or enter barcode"
                  />
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowBarcodeScanner(true)}
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Enter product description"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select value={formData.categoryId} onValueChange={(value) => handleInputChange('categoryId', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Storage Location *
                </h4>
                
                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="floor">Floor</Label>
                    <Select value={formData.floor} onValueChange={(value) => handleLocationChange('floor', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Floor" />
                      </SelectTrigger>
                      <SelectContent>
                        {getAvailableFloors().map((floor) => (
                          <SelectItem key={floor} value={floor.toString()}>
                            Floor {floor}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="section">Section</Label>
                    <Select 
                      value={formData.section} 
                      onValueChange={(value) => handleLocationChange('section', value)}
                      disabled={!formData.floor}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Section" />
                      </SelectTrigger>
                      <SelectContent>
                        {getAvailableSections().map((section) => (
                          <SelectItem key={section} value={section}>
                            {section}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subsection">Subsection</Label>
                    <Select 
                      value={formData.subsection} 
                      onValueChange={(value) => handleLocationChange('subsection', value)}
                      disabled={!formData.section}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sub" />
                      </SelectTrigger>
                      <SelectContent>
                        {getAvailableSubsections().map((sub) => (
                          <SelectItem key={sub.subsection} value={sub.subsection}>
                            {sub.subsection} ({sub.capacity} left)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Initial Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  value={formData.quantity}
                  onChange={(e) => handleInputChange('quantity', e.target.value)}
                  placeholder="Enter quantity"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Add Product
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      <BarcodeScanner
        isOpen={showBarcodeScanner}
        onScan={handleBarcodeScanned}
        onClose={() => setShowBarcodeScanner(false)}
      />
    </>
  );
}