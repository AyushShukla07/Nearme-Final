import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/Navigation";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  Edit3,
  Info,
  Send,
  Clock,
  Phone,
  CheckCircle,
  Package,
  Scale,
  Package2,
} from "lucide-react";

interface CartItem {
  id: string;
  categoryId: string;
  subItemId: string;
  variantId: string;
  name: string;
  variantName: string;
  quantity: number;
  unit?: string;
  weight?: string;
  isCustom?: boolean;
  customText?: string;
  displayText: string;
}

const GeneralStoreReview = () => {
  const navigate = useNavigate();
  
  // Mock cart data with enhanced structure
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: "grains-rice-rice-basmati-1kg",
      categoryId: "grains",
      subItemId: "rice", 
      variantId: "rice-basmati",
      name: "Basmati Rice",
      variantName: "Basmati Rice",
      quantity: 2,
      weight: "1kg",
      displayText: "Basmati Rice - 1kg",
      isCustom: false
    },
    {
      id: "spices-powder-spices-turmeric-powder-100g",
      categoryId: "spices",
      subItemId: "powder-spices",
      variantId: "turmeric-powder",
      name: "Turmeric Powder (Haldi)",
      variantName: "Turmeric Powder (Haldi)",
      quantity: 1,
      weight: "100g",
      displayText: "Turmeric Powder (Haldi) - 100g",
      isCustom: false
    },
    {
      id: "oils-cooking-oils-coconut-oil-500ml",
      categoryId: "oils",
      subItemId: "cooking-oils",
      variantId: "coconut-oil",
      name: "Coconut Oil",
      variantName: "Coconut Oil",
      quantity: 1,
      weight: "500ml",
      displayText: "Coconut Oil - 500ml",
      isCustom: false
    },
    {
      id: "snacks-biscuits-parle-g-100g",
      categoryId: "snacks",
      subItemId: "biscuits",
      variantId: "parle-g-100g",
      name: "Parle-G",
      variantName: "Parle-G",
      quantity: 3,
      unit: "100g pack",
      displayText: "Parle-G (100g pack)",
      isCustom: false
    },
    {
      id: "toiletries-soaps-dettol-soap-125g",
      categoryId: "toiletries",
      subItemId: "soaps",
      variantId: "dettol-soap-125g",
      name: "Dettol Soap",
      variantName: "Dettol Soap",
      quantity: 2,
      unit: "125g",
      displayText: "Dettol Soap (125g)",
      isCustom: false
    },
    {
      id: "custom-1701234567890",
      categoryId: "custom",
      subItemId: "custom",
      variantId: "custom",
      name: "1kg Desi Ghee loose",
      variantName: "1kg Desi Ghee loose",
      quantity: 1,
      isCustom: true,
      customText: "1kg Desi Ghee loose",
      displayText: "1kg Desi Ghee loose"
    },
    {
      id: "custom-1701234567891",
      categoryId: "custom",
      subItemId: "custom",
      variantId: "custom",
      name: "Rin Detergent Bar 2pcs",
      variantName: "Rin Detergent Bar 2pcs",
      quantity: 1,
      isCustom: true,
      customText: "Rin Detergent Bar 2pcs",
      displayText: "Rin Detergent Bar 2pcs"
    }
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSent, setOrderSent] = useState(false);

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(itemId);
    } else {
      setCart(cart.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const removeItem = (itemId: string) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const clearAll = () => {
    setCart([]);
  };

  const sendToShopOwner = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setOrderSent(true);
    
    // Navigate to confirmation or orders page after delay
    setTimeout(() => {
      navigate("/orders");
    }, 3000);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const regularItems = cart.filter(item => !item.isCustom);
  const customItems = cart.filter(item => item.isCustom);

  if (orderSent) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh] p-4">
          <Card className="w-full max-w-md text-center">
            <CardContent className="p-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle className="w-8 h-8 text-green-600" />
              </motion.div>
              <h2 className="text-xl font-bold mb-2">Order List Sent!</h2>
              <p className="text-muted-foreground mb-4">
                Your detailed list has been sent to Green Valley Grocers. You will be notified once the shop owner reviews your order.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Usually reviewed within 30 minutes
                </div>
                <div className="flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Shop may contact you for clarifications
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b">
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex-1 text-center">
            <h1 className="text-lg font-semibold">Review Your Items</h1>
          </div>
          
          <Button
            variant="ghost"
            onClick={clearAll}
            disabled={cart.length === 0}
            className="text-destructive hover:text-destructive"
          >
            Clear All
          </Button>
        </div>
      </header>

      <main className="p-4 max-w-2xl mx-auto">
        {cart.length === 0 ? (
          <Card className="text-center p-8">
            <CardContent>
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-xl font-semibold mb-2">Your list is empty</h2>
              <p className="text-muted-foreground mb-4">
                Add some items from the store to get started
              </p>
              <Button onClick={() => navigate(-1)}>
                Browse Items
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Important Note */}
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Important:</strong> Prices for these items will be confirmed by the shop owner after reviewing your list. 
                The shop owner may contact you regarding item availability or price adjustments.
              </AlertDescription>
            </Alert>

            {/* Regular Items */}
            {regularItems.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Package2 className="w-5 h-5 mr-2" />
                      Selected Items
                    </span>
                    <Badge variant="secondary">{regularItems.length} types</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {regularItems.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-medium">{item.displayText}</h3>
                              <div className="flex items-center mt-1 space-x-2">
                                {item.weight && (
                                  <div className="flex items-center text-xs text-muted-foreground">
                                    <Scale className="w-3 h-3 mr-1" />
                                    Weight-based
                                  </div>
                                )}
                                {item.unit && (
                                  <div className="flex items-center text-xs text-muted-foreground">
                                    <Package className="w-3 h-3 mr-1" />
                                    Packaged
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          
                          {/* Remove Button */}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Custom Items */}
            {customItems.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Edit3 className="w-5 h-5 mr-2" />
                      Custom Requests
                    </span>
                    <Badge variant="outline">{customItems.length} items</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {customItems.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (regularItems.length + index) * 0.1 }}
                        className="flex items-center justify-between p-4 border rounded-lg bg-amber-50 border-amber-200"
                      >
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-medium">{item.displayText}</h3>
                              <Badge variant="outline" className="mt-1 text-xs bg-amber-100 text-amber-800 border-amber-300">
                                Custom Request
                              </Badge>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          
                          {/* Remove Button */}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Summary */}
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Regular Items:</span>
                    <span className="font-medium">{regularItems.length} types</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Custom Requests:</span>
                    <span className="font-medium">{customItems.length} items</span>
                  </div>
                </div>
                <Separator className="my-4" />
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Total Items:</span>
                  <span>{totalItems}</span>
                </div>
                <Separator className="my-4" />
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Delivery charges apply as per shop policy</p>
                  <p>• Final pricing will be confirmed by the shop owner</p>
                  <p>• Custom items are subject to availability</p>
                  <p>• You'll receive a notification once your order is reviewed</p>
                </div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <div className="space-y-4">
              <Button
                onClick={sendToShopOwner}
                disabled={isSubmitting}
                className="w-full"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Sending to Shop Owner...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send List to Shop Owner
                  </>
                )}
              </Button>
              
              <p className="text-center text-sm text-muted-foreground">
                You will be notified once the shop owner reviews your detailed order
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default GeneralStoreReview;
