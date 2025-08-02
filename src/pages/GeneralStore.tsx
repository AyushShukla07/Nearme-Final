import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import Navigation from "@/components/Navigation";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Clock,
  Truck,
  Plus,
  Minus,
  Search,
  Package,
  Sparkles,
  Heart,
  Leaf,
  Baby,
  Droplets,
  Utensils,
  Coffee,
  Cookie,
  Bath,
  Home,
  Milk,
  Info,
  ChevronDown,
  ChevronRight,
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

interface WeightOption {
  value: string;
  label: string;
}

interface ItemVariant {
  id: string;
  name: string;
  unit?: string;
  isWeightBased: boolean;
  weightOptions?: WeightOption[];
  packSize?: string;
}

interface SubItem {
  id: string;
  name: string;
  variants: ItemVariant[];
}

interface Category {
  id: string;
  name: string;
  icon: any;
  subItems: SubItem[];
}

const GeneralStore = () => {
  const navigate = useNavigate();
  const { shopId } = useParams();
  const [activeCategory, setActiveCategory] = useState("puja");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customItemText, setCustomItemText] = useState("");
  const [expandedSubItems, setExpandedSubItems] = useState<Set<string>>(new Set());

  // Mock shop data
  const shopData = {
    id: "shop_001",
    name: "Green Valley Grocers",
    rating: 4.5,
    deliveryTime: "30-45 mins",
    deliveryFee: "₹25",
    ecoPassFree: true,
    address: "MG Road, Bangalore",
    description: "Your neighborhood store for all daily essentials"
  };

  const categories: Category[] = [
    {
      id: "puja",
      name: "Puja / Religious Items",
      icon: Sparkles,
      subItems: [
        {
          id: "incense",
          name: "Incense & Fragrance",
          variants: [
            { id: "agarbatti-cycle", name: "Cycle Agarbatti", unit: "pack", isWeightBased: false },
            { id: "agarbatti-moksh", name: "Moksh Agarbatti", unit: "pack", isWeightBased: false },
            { id: "dhoop-sticks", name: "Dhoop Sticks", unit: "pack", isWeightBased: false },
          ]
        },
        {
          id: "camphor",
          name: "Camphor & Oils",
          variants: [
            { 
              id: "camphor-loose", 
              name: "Camphor (Loose)", 
              isWeightBased: true,
              weightOptions: [
                { value: "50g", label: "50g" },
                { value: "100g", label: "100g" },
                { value: "250g", label: "250g" }
              ]
            },
            { id: "camphor-tablets", name: "Camphor Tablets", unit: "pack", isWeightBased: false },
            { id: "sesame-oil-puja", name: "Sesame Oil (Puja)", unit: "100ml", isWeightBased: false },
          ]
        }
      ]
    },
    {
      id: "grains",
      name: "Food Grains & Pulses",
      icon: Package,
      subItems: [
        {
          id: "rice",
          name: "Rice",
          variants: [
            { 
              id: "rice-basmati", 
              name: "Basmati Rice", 
              isWeightBased: true,
              weightOptions: [
                { value: "500g", label: "500g" },
                { value: "1kg", label: "1kg" },
                { value: "2kg", label: "2kg" },
                { value: "5kg", label: "5kg" }
              ]
            },
            { 
              id: "rice-sona-masoori", 
              name: "Sona Masoori Rice", 
              isWeightBased: true,
              weightOptions: [
                { value: "500g", label: "500g" },
                { value: "1kg", label: "1kg" },
                { value: "2kg", label: "2kg" },
                { value: "5kg", label: "5kg" }
              ]
            },
            { 
              id: "rice-ponni", 
              name: "Ponni Rice", 
              isWeightBased: true,
              weightOptions: [
                { value: "1kg", label: "1kg" },
                { value: "2kg", label: "2kg" },
                { value: "5kg", label: "5kg" }
              ]
            },
          ]
        },
        {
          id: "dal",
          name: "Dal & Pulses",
          variants: [
            { 
              id: "moong-dal", 
              name: "Moong Dal", 
              isWeightBased: true,
              weightOptions: [
                { value: "250g", label: "250g" },
                { value: "500g", label: "500g" },
                { value: "1kg", label: "1kg" },
                { value: "2kg", label: "2kg" }
              ]
            },
            { 
              id: "moong-dal-dhuli", 
              name: "Moong Dal Split (Dhuli)", 
              isWeightBased: true,
              weightOptions: [
                { value: "250g", label: "250g" },
                { value: "500g", label: "500g" },
                { value: "1kg", label: "1kg" }
              ]
            },
            { 
              id: "toor-dal", 
              name: "Toor Dal", 
              isWeightBased: true,
              weightOptions: [
                { value: "500g", label: "500g" },
                { value: "1kg", label: "1kg" },
                { value: "2kg", label: "2kg" }
              ]
            },
          ]
        },
        {
          id: "flour",
          name: "Flour & Grains",
          variants: [
            { 
              id: "wheat-flour", 
              name: "Wheat Flour (Atta)", 
              isWeightBased: true,
              weightOptions: [
                { value: "1kg", label: "1kg" },
                { value: "2kg", label: "2kg" },
                { value: "5kg", label: "5kg" },
                { value: "10kg", label: "10kg" }
              ]
            },
            { 
              id: "maida", 
              name: "Maida (Refined Flour)", 
              isWeightBased: true,
              weightOptions: [
                { value: "500g", label: "500g" },
                { value: "1kg", label: "1kg" },
                { value: "2kg", label: "2kg" }
              ]
            },
          ]
        }
      ]
    },
    {
      id: "spices",
      name: "Spices & Condiments",
      icon: Utensils,
      subItems: [
        {
          id: "whole-spices",
          name: "Whole Spices",
          variants: [
            { 
              id: "cumin-seeds", 
              name: "Cumin Seeds (Jeera)", 
              isWeightBased: true,
              weightOptions: [
                { value: "50g", label: "50g" },
                { value: "100g", label: "100g" },
                { value: "250g", label: "250g" }
              ]
            },
            { 
              id: "mustard-seeds", 
              name: "Mustard Seeds (Rai)", 
              isWeightBased: true,
              weightOptions: [
                { value: "50g", label: "50g" },
                { value: "100g", label: "100g" },
                { value: "200g", label: "200g" }
              ]
            },
          ]
        },
        {
          id: "powder-spices",
          name: "Powder Spices",
          variants: [
            { 
              id: "turmeric-powder", 
              name: "Turmeric Powder (Haldi)", 
              isWeightBased: true,
              weightOptions: [
                { value: "50g", label: "50g" },
                { value: "100g", label: "100g" },
                { value: "200g", label: "200g" },
                { value: "500g", label: "500g" }
              ]
            },
            { 
              id: "red-chili-powder", 
              name: "Red Chili Powder (Lal Mirch)", 
              isWeightBased: true,
              weightOptions: [
                { value: "50g", label: "50g" },
                { value: "100g", label: "100g" },
                { value: "200g", label: "200g" }
              ]
            },
            { 
              id: "coriander-powder", 
              name: "Coriander Powder (Dhania)", 
              isWeightBased: true,
              weightOptions: [
                { value: "50g", label: "50g" },
                { value: "100g", label: "100g" },
                { value: "200g", label: "200g" }
              ]
            },
          ]
        }
      ]
    },
    {
      id: "oils",
      name: "Edible Oils & Ghee",
      icon: Droplets,
      subItems: [
        {
          id: "cooking-oils",
          name: "Cooking Oils",
          variants: [
            { 
              id: "coconut-oil", 
              name: "Coconut Oil", 
              isWeightBased: true,
              weightOptions: [
                { value: "200ml", label: "200ml" },
                { value: "500ml", label: "500ml" },
                { value: "1L", label: "1L" }
              ]
            },
            { 
              id: "mustard-oil", 
              name: "Mustard Oil", 
              isWeightBased: true,
              weightOptions: [
                { value: "500ml", label: "500ml" },
                { value: "1L", label: "1L" },
                { value: "2L", label: "2L" }
              ]
            },
            { 
              id: "sunflower-oil", 
              name: "Sunflower Oil", 
              isWeightBased: true,
              weightOptions: [
                { value: "500ml", label: "500ml" },
                { value: "1L", label: "1L" },
                { value: "2L", label: "2L" },
                { value: "5L", label: "5L" }
              ]
            },
          ]
        },
        {
          id: "ghee",
          name: "Ghee & Clarified Butter",
          variants: [
            { 
              id: "pure-ghee", 
              name: "Pure Cow Ghee", 
              isWeightBased: true,
              weightOptions: [
                { value: "200g", label: "200g" },
                { value: "500g", label: "500g" },
                { value: "1kg", label: "1kg" }
              ]
            },
            { 
              id: "buffalo-ghee", 
              name: "Buffalo Ghee", 
              isWeightBased: true,
              weightOptions: [
                { value: "500g", label: "500g" },
                { value: "1kg", label: "1kg" }
              ]
            },
          ]
        }
      ]
    },
    {
      id: "snacks",
      name: "Snacks & Packaged Foods",
      icon: Cookie,
      subItems: [
        {
          id: "biscuits",
          name: "Biscuits",
          variants: [
            { id: "parle-g-100g", name: "Parle-G", unit: "100g pack", isWeightBased: false },
            { id: "parle-g-200g", name: "Parle-G", unit: "200g pack", isWeightBased: false },
            { id: "oreo-120g", name: "Oreo Original", unit: "120g pack", isWeightBased: false },
            { id: "bourbon-150g", name: "Bourbon", unit: "150g pack", isWeightBased: false },
            { id: "good-day-200g", name: "Good Day Cashew", unit: "200g pack", isWeightBased: false },
          ]
        },
        {
          id: "namkeen",
          name: "Namkeen & Savory",
          variants: [
            { id: "haldiram-aloo-bhujia", name: "Haldiram's Aloo Bhujia", unit: "150g pack", isWeightBased: false },
            { id: "haldiram-moong-dal", name: "Haldiram's Moong Dal", unit: "200g pack", isWeightBased: false },
            { id: "local-bikaneri-bhujia", name: "Local Bikaneri Bhujia", unit: "200g pack", isWeightBased: false },
            { id: "mixture-local", name: "Local Mixture", unit: "250g pack", isWeightBased: false },
          ]
        },
        {
          id: "chips",
          name: "Chips & Wafers",
          variants: [
            { id: "lays-classic", name: "Lay's Classic", unit: "52g pack", isWeightBased: false },
            { id: "lays-masala", name: "Lay's Magic Masala", unit: "52g pack", isWeightBased: false },
            { id: "uncle-chips", name: "Uncle Chips", unit: "60g pack", isWeightBased: false },
            { id: "kurkure-masala", name: "Kurkure Masala Munch", unit: "65g pack", isWeightBased: false },
          ]
        }
      ]
    },
    {
      id: "toiletries",
      name: "Toiletries",
      icon: Bath,
      subItems: [
        {
          id: "soaps",
          name: "Bathing Soaps",
          variants: [
            { id: "dettol-soap-100g", name: "Dettol Soap", unit: "100g", isWeightBased: false },
            { id: "dettol-soap-125g", name: "Dettol Soap", unit: "125g", isWeightBased: false },
            { id: "lifebuoy-soap", name: "Lifebuoy Soap", unit: "100g", isWeightBased: false },
            { id: "lux-soap", name: "Lux Soap", unit: "100g", isWeightBased: false },
            { id: "dove-soap", name: "Dove Soap", unit: "100g", isWeightBased: false },
          ]
        },
        {
          id: "oral-care",
          name: "Oral Care",
          variants: [
            { id: "colgate-toothpaste-100g", name: "Colgate Total", unit: "100g tube", isWeightBased: false },
            { id: "colgate-toothpaste-200g", name: "Colgate Total", unit: "200g tube", isWeightBased: false },
            { id: "pepsodent-toothpaste", name: "Pepsodent", unit: "100g tube", isWeightBased: false },
            { id: "oral-b-toothbrush", name: "Oral-B Toothbrush", unit: "piece", isWeightBased: false },
            { id: "colgate-toothbrush", name: "Colgate Toothbrush", unit: "piece", isWeightBased: false },
          ]
        }
      ]
    }
  ];

  const toggleSubItem = (subItemId: string) => {
    const newExpanded = new Set(expandedSubItems);
    if (newExpanded.has(subItemId)) {
      newExpanded.delete(subItemId);
    } else {
      newExpanded.add(subItemId);
    }
    setExpandedSubItems(newExpanded);
  };

  const addToCart = (variant: ItemVariant, categoryId: string, subItemId: string, weight?: string) => {
    const cartItemId = `${categoryId}-${subItemId}-${variant.id}${weight ? `-${weight}` : ''}`;
    const existingItem = cart.find(item => item.id === cartItemId);
    
    const displayText = weight 
      ? `${variant.name} - ${weight}` 
      : `${variant.name}${variant.unit ? ` (${variant.unit})` : ''}`;
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === cartItemId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      const newItem: CartItem = {
        id: cartItemId,
        categoryId,
        subItemId,
        variantId: variant.id,
        name: variant.name,
        variantName: variant.name,
        quantity: 1,
        unit: variant.unit,
        weight,
        displayText,
        isCustom: false
      };
      setCart([...cart, newItem]);
    }
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCart(cart.filter(item => item.id !== itemId));
    } else {
      setCart(cart.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const addCustomItem = () => {
    if (customItemText.trim()) {
      const customItem: CartItem = {
        id: `custom-${Date.now()}`,
        categoryId: 'custom',
        subItemId: 'custom',
        variantId: 'custom',
        name: customItemText.trim(),
        variantName: customItemText.trim(),
        quantity: 1,
        isCustom: true,
        customText: customItemText.trim(),
        displayText: customItemText.trim()
      };
      setCart([...cart, customItem]);
      setCustomItemText("");
    }
  };

  const getCartItemQuantity = (variant: ItemVariant, categoryId: string, subItemId: string, weight?: string) => {
    const cartItemId = `${categoryId}-${subItemId}-${variant.id}${weight ? `-${weight}` : ''}`;
    const item = cart.find(cartItem => cartItem.id === cartItemId);
    return item ? item.quantity : 0;
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const currentCategory = categories.find(cat => cat.id === activeCategory);

  const VariantSelector = ({ 
    variant, 
    categoryId, 
    subItemId 
  }: { 
    variant: ItemVariant; 
    categoryId: string; 
    subItemId: string; 
  }) => {
    const [selectedWeight, setSelectedWeight] = useState<string>('');

    if (variant.isWeightBased) {
      const quantity = selectedWeight ? getCartItemQuantity(variant, categoryId, subItemId, selectedWeight) : 0;
      
      return (
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Scale className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">Select Weight:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {variant.weightOptions?.map((option) => {
              const isSelected = selectedWeight === option.value;
              return (
                <Button
                  key={option.value}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedWeight(option.value)}
                  className="text-xs"
                >
                  {option.label}
                </Button>
              );
            })}
          </div>
          
          {selectedWeight && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {variant.name} - {selectedWeight}
              </span>
              {quantity === 0 ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => addToCart(variant, categoryId, subItemId, selectedWeight)}
                >
                  Add
                </Button>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => updateQuantity(`${categoryId}-${subItemId}-${variant.id}-${selectedWeight}`, quantity - 1)}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => updateQuantity(`${categoryId}-${subItemId}-${variant.id}-${selectedWeight}`, quantity + 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      );
    } else {
      const quantity = getCartItemQuantity(variant, categoryId, subItemId);
      
      return (
        <div className="flex items-center justify-between">
          <div>
            <span className="font-medium">{variant.name}</span>
            {variant.unit && (
              <span className="text-sm text-muted-foreground ml-2">({variant.unit})</span>
            )}
          </div>
          {quantity === 0 ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => addToCart(variant, categoryId, subItemId)}
            >
              Add
            </Button>
          ) : (
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => updateQuantity(`${categoryId}-${subItemId}-${variant.id}`, quantity - 1)}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => updateQuantity(`${categoryId}-${subItemId}-${variant.id}`, quantity + 1)}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          )}
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header & Shop Information */}
      <header className="sticky top-0 z-40 bg-background border-b">
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/shops")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex-1 text-center">
            <h1 className="text-lg font-semibold">{shopData.name}</h1>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/general-store/review-order")}
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                {totalItems}
              </Badge>
            )}
          </Button>
        </div>

        {/* Shop Details */}
        <div className="px-4 pb-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="font-medium">{shopData.rating}</span>
                  <Separator orientation="vertical" className="h-4" />
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{shopData.deliveryTime}</span>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1">
                    <Truck className="h-4 w-4 text-muted-foreground" />
                    {shopData.ecoPassFree ? (
                      <span className="text-sm text-green-600 font-medium">Free for Eco-Pass</span>
                    ) : (
                      <span className="text-sm text-muted-foreground">{shopData.deliveryFee}</span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{shopData.description}</p>
            </CardContent>
          </Card>
        </div>
      </header>

      {/* Category Navigation */}
      <div className="sticky top-[140px] z-30 bg-background border-b">
        <div className="overflow-x-auto">
          <div className="flex space-x-2 p-4 min-w-max">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                className="whitespace-nowrap"
                onClick={() => setActiveCategory(category.id)}
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Sub-Item & Variant Listing Area */}
      <main className="p-4">
        <div className="space-y-4">
          {/* Category Header */}
          <div>
            <h2 className="text-xl font-bold mb-2">
              {currentCategory?.name}
            </h2>
            <Separator />
          </div>

          {/* Sub-Items List */}
          <div className="space-y-4">
            {currentCategory?.subItems.map((subItem) => (
              <Card key={subItem.id} className="overflow-hidden">
                <Collapsible 
                  open={expandedSubItems.has(subItem.id)}
                  onOpenChange={() => toggleSubItem(subItem.id)}
                >
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-semibold">
                          {subItem.name}
                        </CardTitle>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="text-xs">
                            {subItem.variants.length} variants
                          </Badge>
                          {expandedSubItems.has(subItem.id) ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent>
                    <CardContent className="pt-0">
                      <div className="space-y-4">
                        {subItem.variants.map((variant) => (
                          <motion.div
                            key={variant.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 border rounded-lg bg-card/50"
                          >
                            <VariantSelector
                              variant={variant}
                              categoryId={activeCategory}
                              subItemId={subItem.id}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>

          {/* Add Custom Item Section */}
          <Card className="mt-8 sticky bottom-4 bg-background/95 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Package2 className="w-5 h-5 mr-2" />
                Can't find an item?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Input
                  placeholder="Type item name and quantity (e.g., '1kg loose Mustard Oil', '2pcs Dettol Soap 125g')"
                  value={customItemText}
                  onChange={(e) => setCustomItemText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addCustomItem()}
                />
                <Button
                  variant="secondary"
                  onClick={addCustomItem}
                  disabled={!customItemText.trim()}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add to List
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Floating Action Button */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 right-4 z-50">
          <Button
            onClick={() => navigate("/general-store/review-order")}
            className="rounded-full shadow-lg"
            size="lg"
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            View My List ({totalItems} Items)
          </Button>
        </div>
      )}
    </div>
  );
};

export default GeneralStore;
