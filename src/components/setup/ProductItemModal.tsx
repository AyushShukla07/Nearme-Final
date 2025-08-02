import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, Package, IndianRupee, Scaling, Info } from "lucide-react";
import ImageUpload from "./ImageUpload";
import { Product, ProductVariant } from "@/pages/SetUpShop";

interface ProductItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<Product, "id">) => void;
  subCategoryId: string;
  categoryName: string;
  subCategoryName: string;
  editingProduct?: Product;
}

const unitTypes = [
  { value: "weight", label: "Weight (g, kg)", examples: ["250g", "500g", "1kg", "2kg"] },
  { value: "volume", label: "Volume (ml, L)", examples: ["100ml", "250ml", "500ml", "1L"] },
  { value: "count", label: "Count (pieces)", examples: ["1 pc", "2 pcs", "6 pcs", "12 pcs"] },
  { value: "pack", label: "Pack", examples: ["1 pack", "2 pack", "4 pack", "6 pack"] },
];

const ProductItemModal = ({
  isOpen,
  onClose,
  onSave,
  subCategoryId,
  categoryName,
  subCategoryName,
  editingProduct,
}: ProductItemModalProps) => {
  const [formData, setFormData] = useState({
    name: editingProduct?.name || "",
    description: editingProduct?.description || "",
    basePrice: editingProduct?.basePrice || 0,
    sku: editingProduct?.sku || "",
  });

  const [unitType, setUnitType] = useState<'weight' | 'volume' | 'count' | 'pack'>(
    editingProduct?.unitType || 'weight'
  );
  const [variants, setVariants] = useState<Omit<ProductVariant, "productId">[]>(
    editingProduct?.variants.map(v => ({ id: v.id, size: v.size, price: v.price, sku: v.sku })) || 
    [{ id: crypto.randomUUID(), size: "", price: 0, sku: "" }]
  );
  const [photos, setPhotos] = useState<File[]>(editingProduct?.photos || []);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Validation
  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }
    if (formData.basePrice <= 0) {
      newErrors.basePrice = "Base price must be greater than 0";
    }
    
    // Validate at least one complete variant
    const completeVariants = variants.filter(v => v.size.trim() && v.price > 0);
    if (completeVariants.length === 0) {
      newErrors.variants = "At least one complete variant (with size and price) is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof typeof formData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const addVariant = () => {
    setVariants(prev => [...prev, {
      id: crypto.randomUUID(),
      size: "",
      price: 0,
      sku: "",
    }]);
  };

  const updateVariant = (id: string, field: keyof Omit<ProductVariant, "productId">, value: string | number) => {
    setVariants(prev => prev.map(variant => 
      variant.id === id ? { ...variant, [field]: value } : variant
    ));
    if (errors.variants) {
      setErrors(prev => ({ ...prev, variants: "" }));
    }
  };

  const removeVariant = (id: string) => {
    if (variants.length > 1) {
      setVariants(prev => prev.filter(variant => variant.id !== id));
    }
  };

  const handlePhotoChange = (index: number) => (file: File | null) => {
    setPhotos(prev => {
      const newPhotos = [...prev];
      if (file) {
        newPhotos[index] = file;
      } else {
        newPhotos.splice(index, 1);
      }
      return newPhotos;
    });
  };

  const addPhotoSlot = () => {
    if (photos.length < 5) {
      setPhotos(prev => [...prev, null as any]);
    }
  };

  const getSuggestedSizes = () => {
    const unitData = unitTypes.find(u => u.value === unitType);
    return unitData?.examples || [];
  };

  const handleSave = () => {
    if (validateForm()) {
      const completeVariants = variants.filter(v => v.size.trim() && v.price > 0);
      
      onSave({
        subCategoryId,
        name: formData.name.trim(),
        description: formData.description.trim(),
        basePrice: formData.basePrice,
        unitType,
        variants: completeVariants.map(v => ({
          ...v,
          productId: "", // Will be set by parent
        })),
        photos: photos.filter(p => p !== null),
        sku: formData.sku.trim(),
      });

      // Reset form
      setFormData({ name: "", description: "", basePrice: 0, sku: "" });
      setVariants([{ id: crypto.randomUUID(), size: "", price: 0, sku: "" }]);
      setPhotos([]);
      setErrors({});
      onClose();
    }
  };

  const handleClose = () => {
    if (!editingProduct) {
      setFormData({ name: "", description: "", basePrice: 0, sku: "" });
      setVariants([{ id: crypto.randomUUID(), size: "", price: 0, sku: "" }]);
      setPhotos([]);
    }
    setErrors({});
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Package className="w-5 h-5 mr-2" />
            {editingProduct ? "Edit Product" : "Add New Product"}
          </DialogTitle>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Badge variant="outline">{categoryName}</Badge>
            <span>→</span>
            <Badge variant="outline">{subCategoryName}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Product Photos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Product Photos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {photos.map((photo, index) => (
                  <div key={index}>
                    <ImageUpload
                      onImageChange={handlePhotoChange(index)}
                      currentImage={photo ? URL.createObjectURL(photo) : undefined}
                      placeholder={`Photo ${index + 1}`}
                      aspectRatio="square"
                      maxSize={3}
                      className="h-32"
                    />
                  </div>
                ))}
                {photos.length < 5 && (
                  <motion.button
                    onClick={addPhotoSlot}
                    className="h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-green-400 hover:bg-green-50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Plus className="w-6 h-6 text-gray-400" />
                    <span className="text-xs text-gray-500 mt-1">Add Photo</span>
                  </motion.button>
                )}
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Upload up to 5 photos. First photo will be the main display image.
              </p>
            </CardContent>
          </Card>

          {/* Basic Product Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="productName">Product Name *</Label>
                  <Input
                    id="productName"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="e.g., Basmati Rice - India Gate"
                    className={errors.name ? "border-red-500" : ""}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="basePrice">Base Price (₹) *</Label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="basePrice"
                      type="number"
                      value={formData.basePrice}
                      onChange={(e) => handleInputChange("basePrice", parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                      className={`pl-10 ${errors.basePrice ? "border-red-500" : ""}`}
                      min="0"
                      step="0.01"
                    />
                  </div>
                  {errors.basePrice && (
                    <p className="text-sm text-red-600 mt-1">{errors.basePrice}</p>
                  )}
                  <p className="text-sm text-gray-500 mt-1">
                    Default price for the smallest unit/variant
                  </p>
                </div>

                <div>
                  <Label htmlFor="unitType">Unit Type</Label>
                  <Select value={unitType} onValueChange={(value: any) => setUnitType(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {unitTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center">
                            <Scaling className="w-4 h-4 mr-2" />
                            {type.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="sku">SKU/Barcode (Optional)</Label>
                  <Input
                    id="sku"
                    value={formData.sku}
                    onChange={(e) => handleInputChange("sku", e.target.value)}
                    placeholder="Internal tracking code"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Product Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Describe the product, quality, origin, etc."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Product Variants */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Scaling className="w-5 h-5 mr-2" />
                Available Sizes/Quantities
              </CardTitle>
              <p className="text-sm text-gray-600">
                Add different size options for this product. Each variant can have its own price.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Suggested Sizes */}
              <div className="p-3 bg-blue-50 rounded-lg">
                <Label className="text-sm text-blue-800 mb-2 block flex items-center">
                  <Info className="w-4 h-4 mr-1" />
                  Suggested sizes for {unitTypes.find(u => u.value === unitType)?.label}:
                </Label>
                <div className="flex flex-wrap gap-2">
                  {getSuggestedSizes().map((size) => (
                    <Badge
                      key={size}
                      variant="outline"
                      className="cursor-pointer hover:bg-blue-100 border-blue-200"
                      onClick={() => {
                        const emptyVariant = variants.find(v => !v.size.trim());
                        if (emptyVariant) {
                          updateVariant(emptyVariant.id, "size", size);
                        }
                      }}
                    >
                      {size}
                    </Badge>
                  ))}
                </div>
              </div>

              <AnimatePresence>
                {variants.map((variant, index) => (
                  <motion.div
                    key={variant.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex items-end gap-4 p-4 border rounded-lg bg-gray-50"
                  >
                    <div className="flex-1">
                      <Label className="text-sm">Size/Quantity</Label>
                      <Input
                        value={variant.size}
                        onChange={(e) => updateVariant(variant.id, "size", e.target.value)}
                        placeholder={getSuggestedSizes()[0] || "e.g., 250g"}
                      />
                    </div>

                    <div className="flex-1">
                      <Label className="text-sm">Price (₹)</Label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          type="number"
                          value={variant.price}
                          onChange={(e) => updateVariant(variant.id, "price", parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="pl-10"
                          min="0"
                          step="0.01"
                        />
                      </div>
                    </div>

                    <div className="flex-1">
                      <Label className="text-sm">SKU (Optional)</Label>
                      <Input
                        value={variant.sku || ""}
                        onChange={(e) => updateVariant(variant.id, "sku", e.target.value)}
                        placeholder="Variant code"
                      />
                    </div>

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => removeVariant(variant.id)}
                      disabled={variants.length === 1}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>

              {errors.variants && (
                <p className="text-sm text-red-600">{errors.variants}</p>
              )}

              <Button
                variant="outline"
                onClick={addVariant}
                className="w-full border-dashed hover:bg-green-50 hover:border-green-300"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Another Variant
              </Button>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
            {editingProduct ? "Update Product" : "Add Product"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductItemModal;
