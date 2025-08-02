import { useState } from "react";
import { motion } from "framer-motion";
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
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Utensils,
  Pill,
  Shirt,
  Zap,
  Wrench,
  BookOpen,
  Flower,
  Beef,
  Milk,
  Apple,
  Package,
} from "lucide-react";
import { ProductCategory } from "@/pages/SetUpShop";

interface ProductCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (category: Omit<ProductCategory, "id">) => void;
  editingCategory?: ProductCategory;
}

const categoryIcons = [
  { icon: ShoppingCart, name: "shopping-cart", label: "General" },
  { icon: Apple, name: "apple", label: "Fruits & Vegetables" },
  { icon: Utensils, name: "utensils", label: "Food & Dining" },
  { icon: Milk, name: "milk", label: "Dairy" },
  { icon: Beef, name: "beef", label: "Meat & Fish" },
  { icon: Pill, name: "pill", label: "Health & Medicine" },
  { icon: Shirt, name: "shirt", label: "Clothing" },
  { icon: Zap, name: "zap", label: "Electronics" },
  { icon: Wrench, name: "wrench", label: "Hardware & Tools" },
  { icon: BookOpen, name: "book-open", label: "Books & Stationery" },
  { icon: Flower, name: "flower", label: "Flowers & Plants" },
  { icon: Package, name: "package", label: "Others" },
];

const ProductCategoryModal = ({
  isOpen,
  onClose,
  onSave,
  editingCategory,
}: ProductCategoryModalProps) => {
  const [categoryName, setCategoryName] = useState(editingCategory?.name || "");
  const [selectedIcon, setSelectedIcon] = useState(editingCategory?.icon || "package");
  const [error, setError] = useState("");

  const handleSave = () => {
    if (!categoryName.trim()) {
      setError("Category name is required");
      return;
    }

    onSave({
      name: categoryName.trim(),
      icon: selectedIcon,
      subCategories: editingCategory?.subCategories || [],
    });

    // Reset form
    setCategoryName("");
    setSelectedIcon("package");
    setError("");
    onClose();
  };

  const handleClose = () => {
    setCategoryName(editingCategory?.name || "");
    setSelectedIcon(editingCategory?.icon || "package");
    setError("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {editingCategory ? "Edit Category" : "Add New Category"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Category Name */}
          <div className="space-y-2">
            <Label htmlFor="categoryName">Category Name *</Label>
            <Input
              id="categoryName"
              value={categoryName}
              onChange={(e) => {
                setCategoryName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g., Food Grains & Pulses"
              className={error ? "border-red-500" : ""}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>

          {/* Icon Selection */}
          <div className="space-y-3">
            <Label>Category Icon</Label>
            <div className="grid grid-cols-4 gap-3">
              {categoryIcons.map(({ icon: Icon, name, label }) => (
                <motion.div
                  key={name}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    type="button"
                    variant={selectedIcon === name ? "default" : "outline"}
                    size="sm"
                    className={`w-full h-16 flex flex-col items-center justify-center p-2 ${
                      selectedIcon === name
                        ? "bg-green-600 hover:bg-green-700 text-white"
                        : "hover:bg-green-50 hover:border-green-300"
                    }`}
                    onClick={() => setSelectedIcon(name)}
                  >
                    <Icon className="w-5 h-5 mb-1" />
                    <span className="text-xs text-center leading-tight">
                      {label.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Preview */}
          {categoryName && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-gray-50 rounded-lg"
            >
              <Label className="text-sm text-gray-600 mb-2 block">Preview:</Label>
              <Badge variant="outline" className="bg-white">
                {(() => {
                  const IconComponent = categoryIcons.find(icon => icon.name === selectedIcon)?.icon || Package;
                  return <IconComponent className="w-4 h-4 mr-2" />;
                })()}
                {categoryName}
              </Badge>
            </motion.div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
            {editingCategory ? "Update Category" : "Add Category"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductCategoryModal;
