import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Store, Clock, Copy, MapPin, User, Phone, FileText } from "lucide-react";
import { CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import ImageUpload from "@/components/setup/ImageUpload";
import { ShopSetupData } from "./SetUpShop";

interface SetUpShopStep1Props {
  data: ShopSetupData;
  onUpdate: (updates: Partial<ShopSetupData>) => void;
  onNext: () => void;
  onCancel: () => void;
}

const shopCategories = [
  "General Store",
  "Grocery & Provisions",
  "Bakery",
  "Pharmacy",
  "Vegetables & Fruits",
  "Meat & Fish",
  "Dairy Products",
  "Electronics",
  "Clothing & Textiles",
  "Hardware & Tools",
  "Stationery & Books",
  "Flowers & Plants",
];

const daysOfWeek = [
  { key: "monday", label: "Monday" },
  { key: "tuesday", label: "Tuesday" },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday", label: "Thursday" },
  { key: "friday", label: "Friday" },
  { key: "saturday", label: "Saturday" },
  { key: "sunday", label: "Sunday" },
];

const SetUpShopStep1 = ({ data, onUpdate, onNext, onCancel }: SetUpShopStep1Props) => {
  const [formData, setFormData] = useState({
    shopName: data.shopName || "",
    ownerName: data.ownerName || "",
    phoneNumber: data.phoneNumber || "",
    address: data.address || "",
    description: data.description || "",
  });

  const [selectedCategories, setSelectedCategories] = useState<string[]>(data.shopCategory || []);
  const [businessHours, setBusinessHours] = useState(data.businessHours);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Validation
  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.shopName.trim()) {
      newErrors.shopName = "Shop name is required";
    }
    if (!formData.ownerName.trim()) {
      newErrors.ownerName = "Owner name is required";
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\+?91\s?[6-9]\d{9}$/.test(formData.phoneNumber.replace(/\s/g, ""))) {
      newErrors.phoneNumber = "Please enter a valid Indian phone number";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Shop address is required";
    }
    if (selectedCategories.length === 0) {
      newErrors.categories = "Please select at least one shop category";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Update parent data when form changes
  useEffect(() => {
    onUpdate({
      ...formData,
      shopCategory: selectedCategories,
      businessHours,
    });
  }, [formData, selectedCategories, businessHours, onUpdate]);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => {
      const newCategories = prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category];
      
      // Clear category error
      if (errors.categories && newCategories.length > 0) {
        setErrors(prev => ({ ...prev, categories: "" }));
      }
      
      return newCategories;
    });
  };

  const updateBusinessHours = (day: string, field: string, value: any) => {
    setBusinessHours(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  };

  const copyHoursToAllDays = (sourceDay: string) => {
    const sourceHours = businessHours[sourceDay];
    const newHours = { ...businessHours };
    
    daysOfWeek.forEach(({ key }) => {
      newHours[key] = { ...sourceHours };
    });
    
    setBusinessHours(newHours);
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  const handleShopPhotoChange = (file: File | null) => {
    onUpdate({ shopPhoto: file || undefined });
  };

  return (
    <>
      <CardHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Store className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic Shop Information</h2>
          <p className="text-gray-600">
            Let's start by setting up your shop profile and basic details.
          </p>
        </motion.div>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* Shop Photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Label className="text-base font-medium mb-4 block">Shop Photo/Logo</Label>
          <div className="max-w-xs mx-auto">
            <ImageUpload
              onImageChange={handleShopPhotoChange}
              currentImage={data.shopPhoto ? URL.createObjectURL(data.shopPhoto) : undefined}
              placeholder="Upload shop photo"
              aspectRatio="square"
              maxSize={5}
            />
          </div>
          <p className="text-sm text-gray-500 text-center mt-2">
            This will be your shop's main display photo
          </p>
        </motion.div>

        <Separator />

        {/* Basic Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <User className="w-5 h-5 mr-2 text-green-600" />
            Basic Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="shopName" className="text-sm font-medium">
                Shop Name *
              </Label>
              <Input
                id="shopName"
                value={formData.shopName}
                onChange={(e) => handleInputChange("shopName", e.target.value)}
                placeholder="e.g., Green Valley Grocers"
                className={errors.shopName ? "border-red-500" : ""}
              />
              {errors.shopName && (
                <p className="text-sm text-red-600 mt-1">{errors.shopName}</p>
              )}
            </div>

            <div>
              <Label htmlFor="ownerName" className="text-sm font-medium">
                Shop Owner Name *
              </Label>
              <Input
                id="ownerName"
                value={formData.ownerName}
                onChange={(e) => handleInputChange("ownerName", e.target.value)}
                placeholder="Your full name"
                className={errors.ownerName ? "border-red-500" : ""}
              />
              {errors.ownerName && (
                <p className="text-sm text-red-600 mt-1">{errors.ownerName}</p>
              )}
            </div>

            <div>
              <Label htmlFor="phoneNumber" className="text-sm font-medium">
                <Phone className="w-4 h-4 inline mr-1" />
                Phone Number *
              </Label>
              <Input
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                placeholder="+91 98765 43210"
                className={errors.phoneNumber ? "border-red-500" : ""}
              />
              {errors.phoneNumber && (
                <p className="text-sm text-red-600 mt-1">{errors.phoneNumber}</p>
              )}
            </div>

            <div>
              <Label htmlFor="address" className="text-sm font-medium">
                <MapPin className="w-4 h-4 inline mr-1" />
                Shop Address *
              </Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                placeholder="Full address with pincode"
                className={errors.address ? "border-red-500" : ""}
              />
              {errors.address && (
                <p className="text-sm text-red-600 mt-1">{errors.address}</p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="description" className="text-sm font-medium">
              <FileText className="w-4 h-4 inline mr-1" />
              Brief Shop Description
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="e.g., Fresh organic produce, oldest kirana in the area"
              rows={3}
              className="resize-none"
            />
            <p className="text-sm text-gray-500 mt-1">
              Help customers understand what makes your shop special
            </p>
          </div>
        </motion.div>

        <Separator />

        {/* Shop Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h3 className="text-lg font-semibold text-gray-900">
            Shop Categories *
          </h3>
          <p className="text-sm text-gray-600">
            Select all categories that describe your shop (you can choose multiple)
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {shopCategories.map((category) => (
              <motion.div
                key={category}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Badge
                  variant={selectedCategories.includes(category) ? "default" : "outline"}
                  className={`w-full justify-center py-2 px-3 cursor-pointer transition-all duration-200 ${
                    selectedCategories.includes(category)
                      ? "bg-green-600 hover:bg-green-700 text-white"
                      : "hover:bg-green-50 hover:border-green-300"
                  }`}
                  onClick={() => toggleCategory(category)}
                >
                  {category}
                </Badge>
              </motion.div>
            ))}
          </div>

          {errors.categories && (
            <p className="text-sm text-red-600">{errors.categories}</p>
          )}
        </motion.div>

        <Separator />

        {/* Business Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-green-600" />
            Business Hours
          </h3>

          <div className="space-y-4">
            {daysOfWeek.map(({ key, label }, index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div className="w-20">
                    <Label className="font-medium">{label}</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={businessHours[key].isOpen}
                      onCheckedChange={(checked) => updateBusinessHours(key, "isOpen", checked)}
                    />
                    <span className="text-sm text-gray-600">
                      {businessHours[key].isOpen ? "Open" : "Closed"}
                    </span>
                  </div>
                </div>

                {businessHours[key].isOpen && (
                  <div className="flex items-center space-x-2">
                    <Input
                      type="time"
                      value={businessHours[key].openTime}
                      onChange={(e) => updateBusinessHours(key, "openTime", e.target.value)}
                      className="w-28"
                    />
                    <span className="text-gray-400">to</span>
                    <Input
                      type="time"
                      value={businessHours[key].closeTime}
                      onChange={(e) => updateBusinessHours(key, "closeTime", e.target.value)}
                      className="w-28"
                    />
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyHoursToAllDays(key)}
                      className="ml-2"
                      title="Copy to all days"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <p className="text-sm text-gray-500 flex items-center">
            <Copy className="w-4 h-4 mr-1" />
            Use the copy button to apply the same hours to all days
          </p>
        </motion.div>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleNext} className="bg-green-600 hover:bg-green-700">
          Next: Add Products
        </Button>
      </CardFooter>
    </>
  );
};

export default SetUpShopStep1;
