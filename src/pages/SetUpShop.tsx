import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Store } from "lucide-react";
import ProgressIndicator from "@/components/setup/ProgressIndicator";
import SetUpShopStep1 from "./SetUpShopStep1";
import SetUpShopStep2 from "./SetUpShopStep2";
import SetUpShopStep3 from "./SetUpShopStep3";
import { useAuth } from "@/hooks/useAuth";

export interface ShopSetupData {
  // Step 1: Basic Shop Information
  shopPhoto?: File;
  shopName: string;
  ownerName: string;
  phoneNumber: string;
  address: string;
  shopCategory: string[];
  description: string;
  businessHours: {
    [key: string]: {
      isOpen: boolean;
      openTime: string;
      closeTime: string;
    };
  };
  
  // Step 2: Product Catalog
  categories: ProductCategory[];
  
  // Step 3: Review & Publish
  termsAccepted: boolean;
}

export interface ProductCategory {
  id: string;
  name: string;
  icon?: string;
  subCategories: ProductSubCategory[];
}

export interface ProductSubCategory {
  id: string;
  categoryId: string;
  name: string;
  products: Product[];
}

export interface Product {
  id: string;
  subCategoryId: string;
  name: string;
  description?: string;
  photos: File[];
  basePrice: number;
  unitType: 'weight' | 'volume' | 'count' | 'pack';
  variants: ProductVariant[];
  sku?: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  size: string; // e.g., "250g", "1kg", "1 pc"
  price: number;
  sku?: string;
}

const stepLabels = ["Shop Info", "Products", "Review"];

const SetUpShop = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [setupData, setSetupData] = useState<ShopSetupData>({
    shopName: "",
    ownerName: user?.name || "",
    phoneNumber: "",
    address: "",
    shopCategory: [],
    description: "",
    businessHours: {
      monday: { isOpen: true, openTime: "09:00", closeTime: "21:00" },
      tuesday: { isOpen: true, openTime: "09:00", closeTime: "21:00" },
      wednesday: { isOpen: true, openTime: "09:00", closeTime: "21:00" },
      thursday: { isOpen: true, openTime: "09:00", closeTime: "21:00" },
      friday: { isOpen: true, openTime: "09:00", closeTime: "21:00" },
      saturday: { isOpen: true, openTime: "09:00", closeTime: "21:00" },
      sunday: { isOpen: true, openTime: "09:00", closeTime: "21:00" },
    },
    categories: [],
    termsAccepted: false,
  });

  // Determine current step from URL
  const getCurrentStep = () => {
    const path = location.pathname;
    if (path.includes("/step/1")) return 1;
    if (path.includes("/step/2")) return 2;
    if (path.includes("/step/3")) return 3;
    return 1;
  };

  const currentStep = getCurrentStep();

  // Navigation helpers
  const goToStep = (step: number) => {
    navigate(`/shop-setup/step/${step}`);
  };

  const nextStep = () => {
    if (currentStep < 3) {
      goToStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      goToStep(currentStep - 1);
    }
  };

  const goToDashboard = () => {
    navigate("/shop-owner-dashboard");
  };

  // Update setup data
  const updateSetupData = (updates: Partial<ShopSetupData>) => {
    setSetupData(prev => ({ ...prev, ...updates }));
  };

  // Auto-save to localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("shopSetupData");
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setSetupData(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error("Failed to parse saved setup data:", error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("shopSetupData", JSON.stringify(setupData));
  }, [setupData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-gray-200 shadow-sm"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={goToDashboard}
                className="hover:bg-gray-100"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              
              <div>
                <h1 className="text-lg font-bold text-gray-900">Set Up Your Shop</h1>
                <p className="text-xs text-gray-600">Step {currentStep} of {stepLabels.length}</p>
              </div>
            </div>

            <div className="text-sm text-gray-500">
              {user?.name} • {user?.email}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <ProgressIndicator
          currentStep={currentStep}
          totalSteps={stepLabels.length}
          stepLabels={stepLabels}
        />
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="shadow-lg">
              <Routes>
                <Route path="/" element={<Navigate to="/shop-setup/step/1" replace />} />
                <Route
                  path="/step/1"
                  element={
                    <SetUpShopStep1
                      data={setupData}
                      onUpdate={updateSetupData}
                      onNext={nextStep}
                      onCancel={goToDashboard}
                    />
                  }
                />
                <Route
                  path="/step/2"
                  element={
                    <SetUpShopStep2
                      data={setupData}
                      onUpdate={updateSetupData}
                      onNext={nextStep}
                      onPrevious={prevStep}
                    />
                  }
                />
                <Route
                  path="/step/3"
                  element={
                    <SetUpShopStep3
                      data={setupData}
                      onUpdate={updateSetupData}
                      onPrevious={prevStep}
                      onPublish={() => {
                        // Clear setup data and redirect to dashboard
                        localStorage.removeItem("shopSetupData");
                        goToDashboard();
                      }}
                    />
                  }
                />
              </Routes>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center py-8 text-sm text-gray-500"
      >
        <p>Need help? Contact our support team at <span className="text-green-600 font-medium">support@nearme.com</span></p>
      </motion.div>
    </div>
  );
};

export default SetUpShop;
