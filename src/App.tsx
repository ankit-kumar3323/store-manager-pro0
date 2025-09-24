import { useState, useMemo, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { ProductCard, Product } from './components/ProductCard';
import { SectionStatus, Section } from './components/SectionStatus';
import { FloorMap } from './components/FloorMap';
import { StoreHeader } from './components/StoreHeader';
import { AddProductForm, Category } from './components/AddProductForm';
import { InventoryManager } from './components/InventoryManager';
import { QuickScanner } from './components/QuickScanner';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAManager } from './components/PWAManager';
import { useOfflineManager } from './components/OfflineManager';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { ScrollArea } from './components/ui/scroll-area';
import { Button } from './components/ui/button';
import { Plus } from 'lucide-react';

// Mock categories
const mockCategories: Category[] = [
  { id: '1', name: 'Electronics', description: 'Electronic devices and gadgets' },
  { id: '2', name: 'Computers', description: 'Laptops, desktops, and accessories' },
  { id: '3', name: 'Audio', description: 'Headphones, speakers, and audio equipment' },
  { id: '4', name: 'Mobile', description: 'Smartphones and mobile accessories' }
];

// Mock data for demonstration
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Samsung Galaxy S24',
    sku: 'SAM-GS24-001',
    barcode: '1234567890123',
    categoryId: '4',
    floor: 1,
    section: 'A',
    subsection: 'A1',
    capacity: 'partial',
    currentStock: 15,
    maxCapacity: 25
  },
  {
    id: '2',
    name: 'iPhone 15 Pro',
    sku: 'APL-IP15P-001',
    barcode: '9876543210987',
    categoryId: '4',
    floor: 1,
    section: 'A',
    subsection: 'A2',
    capacity: 'full',
    currentStock: 30,
    maxCapacity: 30
  },
  {
    id: '3',
    name: 'Dell XPS 13',
    sku: 'DEL-XPS13-001',
    barcode: '4567891234567',
    categoryId: '2',
    floor: 2,
    section: 'E',
    subsection: 'E1',
    capacity: 'empty',
    currentStock: 0,
    maxCapacity: 20
  },
  {
    id: '4',
    name: 'MacBook Air M3',
    sku: 'APL-MBA-M3-001',
    barcode: '7890123456789',
    categoryId: '2',
    floor: 2,
    section: 'F',
    subsection: 'F1',
    capacity: 'partial',
    currentStock: 8,
    maxCapacity: 15
  },
  {
    id: '5',
    name: 'Sony WH-1000XM5',
    sku: 'SNY-WH1000-001',
    barcode: '5432109876543',
    categoryId: '3',
    floor: 3,
    section: 'I',
    subsection: 'I1',
    capacity: 'full',
    currentStock: 50,
    maxCapacity: 50
  }
];

const mockSections: Section[] = [
  {
    id: '1',
    floor: 1,
    section: 'A',
    subsection: 'A1',
    currentStock: 15,
    maxCapacity: 25,
    capacity: 'partial'
  },
  {
    id: '2',
    floor: 1,
    section: 'A',
    subsection: 'A2',
    currentStock: 30,
    maxCapacity: 30,
    capacity: 'full'
  },
  {
    id: '3',
    floor: 1,
    section: 'B',
    subsection: 'B1',
    currentStock: 0,
    maxCapacity: 20,
    capacity: 'empty'
  },
  {
    id: '4',
    floor: 1,
    section: 'B',
    subsection: 'B2',
    currentStock: 0,
    maxCapacity: 20,
    capacity: 'empty'
  },
  {
    id: '5',
    floor: 2,
    section: 'E',
    subsection: 'E1',
    currentStock: 0,
    maxCapacity: 20,
    capacity: 'empty'
  },
  {
    id: '6',
    floor: 2,
    section: 'E',
    subsection: 'E2',
    currentStock: 12,
    maxCapacity: 20,
    capacity: 'partial'
  }
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showInventoryManager, setShowInventoryManager] = useState(false);
  const [selectedProductForInventory, setSelectedProductForInventory] = useState<Product | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const { 
    isOnline, 
    saveProducts, 
    loadProducts, 
    saveSections, 
    loadSections, 
    saveCategories, 
    loadCategories,
    addPendingChange 
  } = useOfflineManager();

  // Initialize data from local storage or use mock data
  useEffect(() => {
    const initializeData = () => {
      // Load cached data first
      const cachedProducts = loadProducts();
      const cachedSections = loadSections();
      const cachedCategories = loadCategories();

      if (cachedProducts.length > 0) {
        setProducts(cachedProducts);
      } else {
        setProducts(mockProducts);
        saveProducts(mockProducts);
      }

      if (cachedSections.length > 0) {
        setSections(cachedSections);
      } else {
        setSections(mockSections);
        saveSections(mockSections);
      }

      if (cachedCategories.length > 0) {
        setCategories(cachedCategories);
      } else {
        setCategories(mockCategories);
        saveCategories(mockCategories);
      }

      setIsInitialized(true);
    };

    initializeData();
  }, [loadProducts, loadSections, loadCategories, saveProducts, saveSections, saveCategories]);

  // Save data to local storage whenever state changes
  useEffect(() => {
    if (isInitialized) {
      saveProducts(products);
    }
  }, [products, saveProducts, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveSections(sections);
    }
  }, [sections, saveSections, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      saveCategories(categories);
    }
  }, [categories, saveCategories, isInitialized]);

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    
    const query = searchQuery.toLowerCase();
    return products.filter(product => 
      product.name.toLowerCase().includes(query) ||
      product.sku.toLowerCase().includes(query) ||
      (product.barcode && product.barcode.toLowerCase().includes(query))
    );
  }, [searchQuery, products]);

  // Get empty sections for alternative storage
  const emptySections = useMemo(() => {
    return sections.filter(section => section.capacity === 'empty');
  }, [sections]);

  // Get full sections
  const fullSections = useMemo(() => {
    return sections.filter(section => section.capacity === 'full');
  }, [sections]);

  const handleProductLocationClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeFloorMap = () => {
    setSelectedProduct(null);
  };

  const handleAddProduct = (newProduct: any) => {
    // Update products
    setProducts(prev => [...prev, newProduct]);
    
    // Update section capacity
    setSections(prev => prev.map(section => {
      if (section.floor === newProduct.floor && 
          section.section === newProduct.section && 
          section.subsection === newProduct.subsection) {
        const newStock = section.currentStock + newProduct.currentStock;
        return {
          ...section,
          currentStock: newStock,
          capacity: newStock === 0 ? 'empty' : 
                   newStock >= section.maxCapacity ? 'full' : 'partial'
        };
      }
      return section;
    }));

    // Track change for offline sync
    if (!isOnline) {
      addPendingChange({
        type: 'ADD_PRODUCT',
        product: newProduct,
        timestamp: Date.now()
      });
    }
  };

  const handleManageInventory = (product: Product) => {
    setSelectedProductForInventory(product);
    setShowInventoryManager(true);
  };

  const handleUpdateInventory = (productId: string, newStock: number) => {
    const oldProduct = products.find(p => p.id === productId);
    
    setProducts(prev => prev.map(product => {
      if (product.id === productId) {
        const updatedProduct = {
          ...product,
          currentStock: newStock,
          capacity: newStock === 0 ? 'empty' : 
                   newStock >= product.maxCapacity ? 'full' : 'partial'
        };
        return updatedProduct;
      }
      return product;
    }));

    // Update sections capacity based on all products in that section
    const updatedProduct = products.find(p => p.id === productId);
    if (updatedProduct) {
      setSections(prev => prev.map(section => {
        if (section.floor === updatedProduct.floor && 
            section.section === updatedProduct.section && 
            section.subsection === updatedProduct.subsection) {
          const sectionProducts = products.filter(p => 
            p.floor === section.floor && 
            p.section === section.section && 
            p.subsection === section.subsection
          );
          const totalStock = sectionProducts.reduce((sum, p) => 
            sum + (p.id === productId ? newStock : p.currentStock), 0
          );
          
          return {
            ...section,
            currentStock: totalStock,
            capacity: totalStock === 0 ? 'empty' : 
                     totalStock >= section.maxCapacity ? 'full' : 'partial'
          };
        }
        return section;
      }));
    }

    // Track change for offline sync
    if (!isOnline) {
      addPendingChange({
        type: 'UPDATE_INVENTORY',
        productId,
        oldStock: oldProduct?.currentStock,
        newStock,
        timestamp: Date.now()
      });
    }
  };

  const handleMoveProduct = (productId: string, newLocation: { floor: number; section: string; subsection: string }) => {
    const movedProduct = products.find(p => p.id === productId);
    const oldLocation = movedProduct ? {
      floor: movedProduct.floor,
      section: movedProduct.section,
      subsection: movedProduct.subsection
    } : null;

    setProducts(prev => prev.map(product => {
      if (product.id === productId) {
        return {
          ...product,
          floor: newLocation.floor,
          section: newLocation.section,
          subsection: newLocation.subsection
        };
      }
      return product;
    }));
    
    // Update section capacities
    if (movedProduct) {
      setSections(prev => prev.map(section => {
        // Update old location
        if (section.floor === movedProduct.floor && 
            section.section === movedProduct.section && 
            section.subsection === movedProduct.subsection) {
          const newStock = section.currentStock - movedProduct.currentStock;
          return {
            ...section,
            currentStock: Math.max(0, newStock),
            capacity: newStock <= 0 ? 'empty' : 
                     newStock >= section.maxCapacity ? 'full' : 'partial'
          };
        }
        // Update new location
        if (section.floor === newLocation.floor && 
            section.section === newLocation.section && 
            section.subsection === newLocation.subsection) {
          const newStock = section.currentStock + movedProduct.currentStock;
          return {
            ...section,
            currentStock: newStock,
            capacity: newStock >= section.maxCapacity ? 'full' : 'partial'
          };
        }
        return section;
      }));

      // Track change for offline sync
      if (!isOnline) {
        addPendingChange({
          type: 'MOVE_PRODUCT',
          productId,
          oldLocation,
          newLocation,
          timestamp: Date.now()
        });
      }
    }
  };

  const handleProductScanned = (product: Product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen bg-background">
      <OfflineIndicator />
      
      <div className="max-w-md mx-auto p-4">
        <StoreHeader />
        
        <QuickScanner 
          products={products} 
          onProductFound={handleProductScanned}
        />
        
        <PWAManager />
        
        <div className="mb-4">
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search products or SKU..."
          />
        </div>

        <div className="mb-4">
          <Button 
            onClick={() => setShowAddProduct(true)}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add New Product
          </Button>
        </div>

        <Tabs defaultValue="search" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="search">Search</TabsTrigger>
            <TabsTrigger value="empty">Empty</TabsTrigger>
            <TabsTrigger value="full">Full</TabsTrigger>
          </TabsList>

          <TabsContent value="search">
            <ScrollArea className="h-[calc(100vh-280px)]">
              {filteredProducts.length > 0 ? (
                <div className="space-y-3">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onLocationClick={handleProductLocationClick}
                      onManageInventory={handleManageInventory}
                    />
                  ))}
                  
                  {filteredProducts.some(p => p.capacity === 'full') && (
                    <div className="mt-6">
                      <SectionStatus 
                        sections={emptySections} 
                        title="Available Empty Sections"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No products found matching "{searchQuery}"</p>
                  <p className="text-sm mt-2">Try searching by product name or SKU</p>
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="empty">
            <ScrollArea className="h-[calc(100vh-280px)]">
              <SectionStatus 
                sections={emptySections} 
                title="Empty Sections Available"
              />
            </ScrollArea>
          </TabsContent>

          <TabsContent value="full">
            <ScrollArea className="h-[calc(100vh-280px)]">
              <SectionStatus 
                sections={fullSections} 
                title="Full Sections"
              />
            </ScrollArea>
          </TabsContent>
        </Tabs>

        <FloorMap 
          selectedProduct={selectedProduct}
          onClose={closeFloorMap}
        />

        {showAddProduct && (
          <AddProductForm
            onClose={() => setShowAddProduct(false)}
            onAddProduct={handleAddProduct}
            categories={categories}
            sections={sections}
          />
        )}

        {showInventoryManager && selectedProductForInventory && (
          <InventoryManager
            product={selectedProductForInventory}
            onClose={() => {
              setShowInventoryManager(false);
              setSelectedProductForInventory(null);
            }}
            onUpdateInventory={handleUpdateInventory}
            onMoveProduct={handleMoveProduct}
            availableSections={sections}
          />
        )}
      </div>
    </div>
  );
}