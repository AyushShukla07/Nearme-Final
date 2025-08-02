import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Plus,
  Edit,
  Trash2,
  ChevronDown,
  ChevronRight,
  Search,
  Filter,
  ShoppingCart
} from "lucide-react";
import { CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "@/components/ui/collapsible";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import ProductCategoryModal from "@/components/setup/ProductCategoryModal";
import ProductSubCategoryModal from "@/components/setup/ProductSubCategoryModal";
import ProductItemModal from "@/components/setup/ProductItemModal";
import { ShopSetupData, ProductCategory, ProductSubCategory, Product } from "./SetUpShop";

interface SetUpShopStep2Props {
  data: ShopSetupData;
  onUpdate: (updates: Partial<ShopSetupData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const SetUpShopStep2 = ({ data, onUpdate, onNext, onPrevious }: SetUpShopStep2Props) => {
  const [categories, setCategories] = useState<ProductCategory[]>(data.categories || []);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  // Modal states
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isSubCategoryModalOpen, setIsSubCategoryModalOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // Edit states
  const [editingCategory, setEditingCategory] = useState<ProductCategory | undefined>();
  const [editingSubCategory, setEditingSubCategory] = useState<ProductSubCategory | undefined>();
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();
  const [selectedCategoryForSubCategory, setSelectedCategoryForSubCategory] = useState<ProductCategory | undefined>();
  const [selectedSubCategoryForProduct, setSelectedSubCategoryForProduct] = useState<{
    category: ProductCategory;
    subCategory: ProductSubCategory;
  } | undefined>();

  // Delete states
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'category' | 'subcategory' | 'product';
    id: string;
    name: string;
  } | undefined>();

  // Update parent data whenever categories change
  const updateCategories = (newCategories: ProductCategory[]) => {
    setCategories(newCategories);
    onUpdate({ categories: newCategories });
  };

  // Category management
  const handleAddCategory = (categoryData: Omit<ProductCategory, "id">) => {
    const newCategory: ProductCategory = {
      id: crypto.randomUUID(),
      ...categoryData,
    };
    updateCategories([...categories, newCategory]);
  };

  const handleEditCategory = (categoryData: Omit<ProductCategory, "id">) => {
    if (editingCategory) {
      updateCategories(categories.map(cat =>
        cat.id === editingCategory.id
          ? { ...editingCategory, ...categoryData }
          : cat
      ));
      setEditingCategory(undefined);
    }
  };

  // Sub-category management
  const handleAddSubCategory = (subCategoryData: Omit<ProductSubCategory, "id">) => {
    const newSubCategory: ProductSubCategory = {
      id: crypto.randomUUID(),
      ...subCategoryData,
    };

    updateCategories(categories.map(cat =>
      cat.id === subCategoryData.categoryId
        ? { ...cat, subCategories: [...cat.subCategories, newSubCategory] }
        : cat
    ));
  };

  const handleEditSubCategory = (subCategoryData: Omit<ProductSubCategory, "id">) => {
    if (editingSubCategory) {
      updateCategories(categories.map(cat =>
        cat.id === editingSubCategory.categoryId
          ? {
              ...cat,
              subCategories: cat.subCategories.map(sub =>
                sub.id === editingSubCategory.id
                  ? { ...editingSubCategory, ...subCategoryData }
                  : sub
              )
            }
          : cat
      ));
      setEditingSubCategory(undefined);
    }
  };

  // Product management
  const handleAddProduct = (productData: Omit<Product, "id">) => {
    const newProduct: Product = {
      id: crypto.randomUUID(),
      ...productData,
      variants: productData.variants.map(variant => ({
        ...variant,
        productId: crypto.randomUUID(), // This will be replaced with actual product ID
      })),
    };

    // Update the actual product ID in variants
    newProduct.variants = newProduct.variants.map(variant => ({
      ...variant,
      productId: newProduct.id,
    }));

    updateCategories(categories.map(cat => ({
      ...cat,
      subCategories: cat.subCategories.map(sub =>
        sub.id === productData.subCategoryId
          ? { ...sub, products: [...sub.products, newProduct] }
          : sub
      )
    })));
  };

  const handleEditProduct = (productData: Omit<Product, "id">) => {
    if (editingProduct) {
      const updatedProduct: Product = {
        id: editingProduct.id,
        ...productData,
        variants: productData.variants.map(variant => ({
          ...variant,
          productId: editingProduct.id,
        })),
      };

      updateCategories(categories.map(cat => ({
        ...cat,
        subCategories: cat.subCategories.map(sub =>
          sub.id === editingProduct.subCategoryId
            ? {
                ...sub,
                products: sub.products.map(prod =>
                  prod.id === editingProduct.id ? updatedProduct : prod
                )
              }
            : sub
        )
      })));
      setEditingProduct(undefined);
    }
  };

  // Delete handlers
  const handleDelete = () => {
    if (!deleteTarget) return;

    if (deleteTarget.type === 'category') {
      updateCategories(categories.filter(cat => cat.id !== deleteTarget.id));
    } else if (deleteTarget.type === 'subcategory') {
      updateCategories(categories.map(cat => ({
        ...cat,
        subCategories: cat.subCategories.filter(sub => sub.id !== deleteTarget.id)
      })));
    } else if (deleteTarget.type === 'product') {
      updateCategories(categories.map(cat => ({
        ...cat,
        subCategories: cat.subCategories.map(sub => ({
          ...sub,
          products: sub.products.filter(prod => prod.id !== deleteTarget.id)
        }))
      })));
    }

    setDeleteTarget(undefined);
    setIsDeleteDialogOpen(false);
  };

  // Utility functions
  const toggleCategoryExpanded = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const getTotalProducts = () => {
    return categories.reduce((total, cat) =>
      total + cat.subCategories.reduce((subTotal, sub) => subTotal + sub.products.length, 0), 0
    );
  };

  const getTotalSubCategories = () => {
    return categories.reduce((total, cat) => total + cat.subCategories.length, 0);
  };

  // Filter categories and products based on search
  const filteredCategories = categories.filter(category => {
    if (!searchTerm) return true;

    const searchLower = searchTerm.toLowerCase();
    const categoryMatch = category.name.toLowerCase().includes(searchLower);
    const subCategoryMatch = category.subCategories.some(sub =>
      sub.name.toLowerCase().includes(searchLower)
    );
    const productMatch = category.subCategories.some(sub =>
      sub.products.some(prod => prod.name.toLowerCase().includes(searchLower))
    );

    return categoryMatch || subCategoryMatch || productMatch;
  });

  const canProceed = categories.length > 0;

  return (
    <>
      <CardHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Catalog Setup</h2>
          <p className="text-gray-600">
            Organize your products into categories and add your inventory.
          </p>
        </motion.div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4"
        >
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-700">{categories.length}</div>
            <div className="text-sm text-green-600">Categories</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-2xl font-bold text-blue-700">{getTotalSubCategories()}</div>
            <div className="text-sm text-blue-600">Sub-Categories</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="text-2xl font-bold text-purple-700">{getTotalProducts()}</div>
            <div className="text-sm text-purple-600">Products</div>
          </div>
        </motion.div>

        <Separator />

        {/* Actions Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
        >
          <div className="flex gap-2">
            <Button
              onClick={() => {
                setEditingCategory(undefined);
                setIsCategoryModalOpen(true);
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Category
            </Button>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search categories, products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </motion.div>

        {/* Product Structure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          {filteredCategories.length === 0 && !searchTerm && (
            <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
              <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Categories Yet</h3>
              <p className="text-gray-600 mb-4">
                Start by creating your first product category
              </p>
              <Button
                onClick={() => {
                  setEditingCategory(undefined);
                  setIsCategoryModalOpen(true);
                }}
                className="bg-green-600 hover:bg-green-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create First Category
              </Button>
            </div>
          )}

          {filteredCategories.length === 0 && searchTerm && (
            <div className="text-center py-8 text-gray-500">
              No results found for "{searchTerm}"
            </div>
          )}

          <AnimatePresence>
            {filteredCategories.map((category) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="border border-gray-200 rounded-lg bg-white shadow-sm"
              >
                <Collapsible
                  open={expandedCategories.has(category.id)}
                  onOpenChange={() => toggleCategoryExpanded(category.id)}
                >
                  <CollapsibleTrigger className="w-full">
                    <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-3">
                        {expandedCategories.has(category.id) ? (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        )}
                        <Package className="w-5 h-5 text-green-600" />
                        <div className="text-left">
                          <h3 className="font-medium text-gray-900">{category.name}</h3>
                          <p className="text-sm text-gray-500">
                            {category.subCategories.length} sub-categories, {" "}
                            {category.subCategories.reduce((total, sub) => total + sub.products.length, 0)} products
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <div
                          className="inline-flex items-center justify-center h-9 w-9 rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCategoryForSubCategory(category);
                            setEditingSubCategory(undefined);
                            setIsSubCategoryModalOpen(true);
                          }}
                        >
                          <Plus className="w-4 h-4" />
                        </div>
                        <div
                          className="inline-flex items-center justify-center h-9 w-9 rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingCategory(category);
                            setIsCategoryModalOpen(true);
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </div>
                        <div
                          className="inline-flex items-center justify-center h-9 w-9 rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer text-red-600 hover:text-red-700"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeleteTarget({
                              type: 'category',
                              id: category.id,
                              name: category.name,
                            });
                            setIsDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <div className="px-4 pb-4 space-y-3">
                      {category.subCategories.length === 0 && (
                        <div className="text-center py-6 border border-dashed border-gray-300 rounded-lg bg-gray-50">
                          <p className="text-sm text-gray-600 mb-2">No sub-categories yet</p>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedCategoryForSubCategory(category);
                              setEditingSubCategory(undefined);
                              setIsSubCategoryModalOpen(true);
                            }}
                          >
                            <Plus className="w-4 h-4 mr-1" />
                            Add Sub-Category
                          </Button>
                        </div>
                      )}

                      {category.subCategories.map((subCategory) => (
                        <div key={subCategory.id} className="ml-8 border border-gray-100 rounded-lg p-3 bg-gray-50">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline" className="bg-white">
                                {subCategory.name}
                              </Badge>
                              <span className="text-sm text-gray-500">
                                {subCategory.products.length} products
                              </span>
                            </div>

                            <div className="flex items-center space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedSubCategoryForProduct({
                                    category,
                                    subCategory,
                                  });
                                  setEditingProduct(undefined);
                                  setIsProductModalOpen(true);
                                }}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setEditingSubCategory(subCategory);
                                  setSelectedCategoryForSubCategory(category);
                                  setIsSubCategoryModalOpen(true);
                                }}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setDeleteTarget({
                                    type: 'subcategory',
                                    id: subCategory.id,
                                    name: subCategory.name,
                                  });
                                  setIsDeleteDialogOpen(true);
                                }}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          {/* Products List */}
                          {subCategory.products.length === 0 ? (
                            <div className="text-center py-4 border border-dashed border-gray-300 rounded bg-white">
                              <p className="text-sm text-gray-600 mb-2">No products yet</p>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedSubCategoryForProduct({
                                    category,
                                    subCategory,
                                  });
                                  setEditingProduct(undefined);
                                  setIsProductModalOpen(true);
                                }}
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Add Product
                              </Button>
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                              {subCategory.products.map((product) => (
                                <div
                                  key={product.id}
                                  className="p-3 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition-shadow"
                                >
                                  <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-medium text-sm text-gray-900 line-clamp-2">
                                      {product.name}
                                    </h4>
                                    <div className="flex space-x-1 ml-2">
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => {
                                          setEditingProduct(product);
                                          setSelectedSubCategoryForProduct({
                                            category,
                                            subCategory,
                                          });
                                          setIsProductModalOpen(true);
                                        }}
                                        className="h-6 w-6 p-0"
                                      >
                                        <Edit className="w-3 h-3" />
                                      </Button>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => {
                                          setDeleteTarget({
                                            type: 'product',
                                            id: product.id,
                                            name: product.name,
                                          });
                                          setIsDeleteDialogOpen(true);
                                        }}
                                        className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                      </Button>
                                    </div>
                                  </div>
                                  <p className="text-xs text-gray-600 mb-2">
                                    ₹{product.basePrice} • {product.variants.length} variants
                                  </p>
                                  <div className="flex flex-wrap gap-1">
                                    {product.variants.slice(0, 2).map((variant) => (
                                      <Badge key={variant.id} variant="outline" className="text-xs">
                                        {variant.size}
                                      </Badge>
                                    ))}
                                    {product.variants.length > 2 && (
                                      <Badge variant="outline" className="text-xs">
                                        +{product.variants.length - 2} more
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Instructions */}
        {categories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-4 bg-blue-50 rounded-lg border border-blue-200"
          >
            <h4 className="font-medium text-blue-900 mb-2">Quick Tips:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Click on category names to expand and see sub-categories and products</li>
              <li>• Use the + button to add sub-categories to any category</li>
              <li>• Add products to sub-categories to build your inventory</li>
              <li>• You can edit or delete items using the action buttons</li>
            </ul>
          </motion.div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onPrevious}>
          Previous: Shop Info
        </Button>
        <Button
          onClick={onNext}
          disabled={!canProceed}
          className="bg-green-600 hover:bg-green-700 disabled:opacity-50"
        >
          Next: Review & Publish
        </Button>
      </CardFooter>

      {/* Modals */}
      <ProductCategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => {
          setIsCategoryModalOpen(false);
          setEditingCategory(undefined);
        }}
        onSave={editingCategory ? handleEditCategory : handleAddCategory}
        editingCategory={editingCategory}
      />

      <ProductSubCategoryModal
        isOpen={isSubCategoryModalOpen}
        onClose={() => {
          setIsSubCategoryModalOpen(false);
          setSelectedCategoryForSubCategory(undefined);
          setEditingSubCategory(undefined);
        }}
        onSave={editingSubCategory ? handleEditSubCategory : handleAddSubCategory}
        categoryId={selectedCategoryForSubCategory?.id || ""}
        categoryName={selectedCategoryForSubCategory?.name || ""}
        editingSubCategory={editingSubCategory}
      />

      <ProductItemModal
        isOpen={isProductModalOpen}
        onClose={() => {
          setIsProductModalOpen(false);
          setSelectedSubCategoryForProduct(undefined);
          setEditingProduct(undefined);
        }}
        onSave={editingProduct ? handleEditProduct : handleAddProduct}
        subCategoryId={selectedSubCategoryForProduct?.subCategory.id || ""}
        categoryName={selectedSubCategoryForProduct?.category.name || ""}
        subCategoryName={selectedSubCategoryForProduct?.subCategory.name || ""}
        editingProduct={editingProduct}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{deleteTarget?.name}" and all its content.
              {deleteTarget?.type === 'category' && " This includes all sub-categories and products within this category."}
              {deleteTarget?.type === 'subcategory' && " This includes all products within this sub-category."}
              {" "}This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default SetUpShopStep2;
