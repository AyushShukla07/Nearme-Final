import { useState } from "react";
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
import { Package } from "lucide-react";
import { ProductSubCategory } from "@/pages/SetUpShop";

interface ProductSubCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (subCategory: Omit<ProductSubCategory, "id">) => void;
  categoryId: string;
  categoryName: string;
  editingSubCategory?: ProductSubCategory;
}

const ProductSubCategoryModal = ({
  isOpen,
  onClose,
  onSave,
  categoryId,
  categoryName,
  editingSubCategory,
}: ProductSubCategoryModalProps) => {
  const [subCategoryName, setSubCategoryName] = useState(editingSubCategory?.name || "");
  const [error, setError] = useState("");

  const handleSave = () => {
    if (!subCategoryName.trim()) {
      setError("Sub-category name is required");
      return;
    }

    onSave({
      categoryId,
      name: subCategoryName.trim(),
      products: editingSubCategory?.products || [],
    });

    // Reset form
    setSubCategoryName("");
    setError("");
    onClose();
  };

  const handleClose = () => {
    setSubCategoryName(editingSubCategory?.name || "");
    setError("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {editingSubCategory ? "Edit Sub-Category" : `Add Sub-Category to ${categoryName}`}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Parent Category Display */}
          <div className="p-3 bg-green-50 rounded-lg">
            <Label className="text-sm text-gray-600 mb-2 block">Parent Category:</Label>
            <Badge variant="outline" className="bg-white border-green-200">
              <Package className="w-4 h-4 mr-2" />
              {categoryName}
            </Badge>
          </div>

          {/* Sub-Category Name */}
          <div className="space-y-2">
            <Label htmlFor="subCategoryName">Sub-Category Name *</Label>
            <Input
              id="subCategoryName"
              value={subCategoryName}
              onChange={(e) => {
                setSubCategoryName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g., Rice, Dals, Biscuits"
              className={error ? "border-red-500" : ""}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            
            <p className="text-sm text-gray-500">
              Examples: Rice, Wheat, Dals, Oils, Spices, Biscuits, Chocolates
            </p>
          </div>

          {/* Preview */}
          {subCategoryName && (
            <div className="p-3 bg-gray-50 rounded-lg">
              <Label className="text-sm text-gray-600 mb-2 block">Preview Path:</Label>
              <div className="flex items-center space-x-2 text-sm">
                <Badge variant="outline" className="bg-white">
                  <Package className="w-3 h-3 mr-1" />
                  {categoryName}
                </Badge>
                <span className="text-gray-400">→</span>
                <Badge variant="outline" className="bg-green-50 border-green-200">
                  {subCategoryName}
                </Badge>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
            {editingSubCategory ? "Update Sub-Category" : "Add Sub-Category"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductSubCategoryModal;
