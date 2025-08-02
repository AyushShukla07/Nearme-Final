import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Clock,
  Truck,
  Plus,
  Minus,
  Search,
  Info,
  Send,
  Milk,
  Apple,
  Coffee,
  Egg,
  Wheat,
  Beef,
  Flame,
  Droplets,
  Candy,
  Soup,
  Trash2,
  Heart,
  Sparkles,
  Baby,
  Package,
  Filter,
  X,
  Zap,
  TrendingUp,
  Award,
  MapPin,
  ChevronRight,
  Edit3,
  MessageSquarePlus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

// Types
interface CartItem {
  id: string;
  productId?: string;
  name: string;
  quantity: number;
  weight?: string;
  isCustom: boolean;
  customText?: string;
}

interface Product {
  id: string;
  name: string;
  image?: string;
  category: string;
  subCategory: string;
  type: 'unit' | 'weight';
  weights?: string[];
}

// Shop type configurations
const shopConfigurations = {
  general: {
    name: "Sharma General Store",
    rating: 4.5,
    reviewCount: 89,
    deliveryTime: "30-45 mins",
    deliveryFee: "₹25",
    hasEcoPass: true,
    description: "Your trusted local kirana for fresh essentials",
    location: "Netua Grameen, Uttar Pradesh",
  },
  organic: {
    name: "The Green Sprout Organic",
    rating: 4.8,
    reviewCount: 156,
    deliveryTime: "45-60 mins",
    deliveryFee: "₹35",
    hasEcoPass: true,
    description: "Your trusted source for certified organic and sustainable living",
    location: "Green Valley, Mumbai",
  },
  butcher: {
    name: "The Butcher's Block",
    rating: 4.9,
    reviewCount: 203,
    deliveryTime: "40-55 mins",
    deliveryFee: "₹40",
    hasEcoPass: true,
    description: "Premium cuts, locally sourced for unmatched taste",
    location: "Market Square, Delhi",
  },
  pharmacy: {
    name: "MediCare Pharmacy",
    rating: 4.7,
    reviewCount: 124,
    deliveryTime: "20-35 mins",
    deliveryFee: "₹20",
    hasEcoPass: true,
    description: "Your health, our priority. Trusted medicines, delivered",
    location: "Health District, Bangalore",
  },
  grocery: {
    name: "Sunrise Fresh Market",
    rating: 4.6,
    reviewCount: 178,
    deliveryTime: "30-45 mins",
    deliveryFee: "₹25",
    hasEcoPass: true,
    description: "Your neighborhood's fresh and convenient grocery store",
    location: "Central Market, Chennai",
  },
};

const categoriesByShopType = {
  general: [
    { id: "all", name: "All", icon: Search, bgColor: "bg-slate-100", activeColor: "bg-green-500", textColor: "text-slate-700" },
    { id: "breakfast", name: "Breakfast", icon: Coffee, bgColor: "bg-yellow-100", activeColor: "bg-yellow-500", textColor: "text-yellow-800" },
    { id: "vegetables", name: "Vegetables", icon: Apple, bgColor: "bg-green-100", activeColor: "bg-green-500", textColor: "text-green-800" },
    { id: "milk", name: "Dairy", icon: Milk, bgColor: "bg-blue-100", activeColor: "bg-blue-500", textColor: "text-blue-800" },
    { id: "fruits", name: "Fruits", icon: Apple, bgColor: "bg-orange-100", activeColor: "bg-orange-500", textColor: "text-orange-800" },
    { id: "grains", name: "Grains", icon: Wheat, bgColor: "bg-amber-100", activeColor: "bg-amber-500", textColor: "text-amber-800" },
    { id: "spices", name: "Spices", icon: Flame, bgColor: "bg-red-100", activeColor: "bg-red-500", textColor: "text-red-800" },
    { id: "snacks", name: "Snacks", icon: Candy, bgColor: "bg-purple-100", activeColor: "bg-purple-500", textColor: "text-purple-800" },
    { id: "personal", name: "Personal", icon: Heart, bgColor: "bg-pink-100", activeColor: "bg-pink-500", textColor: "text-pink-800" },
    { id: "household", name: "Home", icon: Trash2, bgColor: "bg-gray-100", activeColor: "bg-gray-500", textColor: "text-gray-800" },
  ],
  organic: [
    { id: "all", name: "All", icon: Search, bgColor: "bg-slate-100", activeColor: "bg-green-500", textColor: "text-slate-700" },
    { id: "organic-fruits", name: "Organic Produce", icon: Apple, bgColor: "bg-green-100", activeColor: "bg-green-500", textColor: "text-green-800" },
    { id: "organic-grains", name: "Grains", icon: Wheat, bgColor: "bg-amber-100", activeColor: "bg-amber-500", textColor: "text-amber-800" },
    { id: "organic-dairy", name: "Dairy", icon: Milk, bgColor: "bg-blue-100", activeColor: "bg-blue-500", textColor: "text-blue-800" },
    { id: "natural-snacks", name: "Snacks", icon: Candy, bgColor: "bg-yellow-100", activeColor: "bg-yellow-500", textColor: "text-yellow-800" },
    { id: "eco-home", name: "Eco Home", icon: Sparkles, bgColor: "bg-green-100", activeColor: "bg-green-500", textColor: "text-green-800" },
    { id: "wellness", name: "Wellness", icon: Heart, bgColor: "bg-pink-100", activeColor: "bg-pink-500", textColor: "text-pink-800" },
    { id: "organic-breads", name: "Breads", icon: Coffee, bgColor: "bg-orange-100", activeColor: "bg-orange-500", textColor: "text-orange-800" },
    { id: "plant-based", name: "Plant-Based", icon: Apple, bgColor: "bg-green-100", activeColor: "bg-green-500", textColor: "text-green-800" },
  ],
  butcher: [
    { id: "all", name: "All", icon: Search, bgColor: "bg-slate-100", activeColor: "bg-green-500", textColor: "text-slate-700" },
    { id: "chicken", name: "Chicken", icon: Beef, bgColor: "bg-orange-100", activeColor: "bg-orange-500", textColor: "text-orange-800" },
    { id: "mutton", name: "Mutton", icon: Beef, bgColor: "bg-red-100", activeColor: "bg-red-500", textColor: "text-red-800" },
    { id: "fish", name: "Seafood", icon: Droplets, bgColor: "bg-blue-100", activeColor: "bg-blue-500", textColor: "text-blue-800" },
    { id: "pork", name: "Pork", icon: Beef, bgColor: "bg-pink-100", activeColor: "bg-pink-500", textColor: "text-pink-800" },
    { id: "cold-cuts", name: "Cold Cuts", icon: Flame, bgColor: "bg-gray-100", activeColor: "bg-gray-500", textColor: "text-gray-800" },
    { id: "marinated", name: "Marinated", icon: Beef, bgColor: "bg-red-100", activeColor: "bg-red-500", textColor: "text-red-800" },
    { id: "specialty", name: "Specialty", icon: Flame, bgColor: "bg-gray-100", activeColor: "bg-gray-500", textColor: "text-gray-800" },
    { id: "eggs", name: "Eggs", icon: Egg, bgColor: "bg-yellow-100", activeColor: "bg-yellow-500", textColor: "text-yellow-800" },
  ],
  pharmacy: [
    { id: "all", name: "All", icon: Search, bgColor: "bg-slate-100", activeColor: "bg-green-500", textColor: "text-slate-700" },
    { id: "prescription", name: "Prescription", icon: Flame, bgColor: "bg-blue-100", activeColor: "bg-blue-500", textColor: "text-blue-800" },
    { id: "otc", name: "OTC", icon: Heart, bgColor: "bg-red-100", activeColor: "bg-red-500", textColor: "text-red-800" },
    { id: "personal-care", name: "Personal", icon: Sparkles, bgColor: "bg-pink-100", activeColor: "bg-pink-500", textColor: "text-pink-800" },
    { id: "supplements", name: "Supplements", icon: Apple, bgColor: "bg-green-100", activeColor: "bg-green-500", textColor: "text-green-800" },
    { id: "baby-care", name: "Baby Care", icon: Baby, bgColor: "bg-yellow-100", activeColor: "bg-yellow-500", textColor: "text-yellow-800" },
    { id: "medical-devices", name: "Devices", icon: Trash2, bgColor: "bg-gray-100", activeColor: "bg-gray-500", textColor: "text-gray-800" },
    { id: "wellness", name: "Wellness", icon: Apple, bgColor: "bg-green-100", activeColor: "bg-green-500", textColor: "text-green-800" },
    { id: "homeopathy", name: "Homeopathy", icon: Droplets, bgColor: "bg-purple-100", activeColor: "bg-purple-500", textColor: "text-purple-800" },
  ],
  grocery: [
    { id: "all", name: "All", icon: Search, bgColor: "bg-slate-100", activeColor: "bg-green-500", textColor: "text-slate-700" },
    { id: "breakfast", name: "Breakfast", icon: Coffee, bgColor: "bg-yellow-100", activeColor: "bg-yellow-500", textColor: "text-yellow-800" },
    { id: "vegetables", name: "Vegetables", icon: Apple, bgColor: "bg-green-100", activeColor: "bg-green-500", textColor: "text-green-800" },
    { id: "milk", name: "Dairy", icon: Milk, bgColor: "bg-blue-100", activeColor: "bg-blue-500", textColor: "text-blue-800" },
    { id: "fruits", name: "Fruits", icon: Apple, bgColor: "bg-orange-100", activeColor: "bg-orange-500", textColor: "text-orange-800" },
    { id: "grains", name: "Grains", icon: Wheat, bgColor: "bg-amber-100", activeColor: "bg-amber-500", textColor: "text-amber-800" },
    { id: "spices", name: "Spices", icon: Flame, bgColor: "bg-red-100", activeColor: "bg-red-500", textColor: "text-red-800" },
    { id: "oils", name: "Oils", icon: Droplets, bgColor: "bg-yellow-100", activeColor: "bg-yellow-500", textColor: "text-yellow-800" },
    { id: "beverages", name: "Drinks", icon: Droplets, bgColor: "bg-blue-100", activeColor: "bg-blue-500", textColor: "text-blue-800" },
    { id: "snacks", name: "Snacks", icon: Candy, bgColor: "bg-purple-100", activeColor: "bg-purple-500", textColor: "text-purple-800" },
    { id: "toiletries", name: "Toiletries", icon: Sparkles, bgColor: "bg-pink-100", activeColor: "bg-pink-500", textColor: "text-pink-800" },
    { id: "household", name: "Home", icon: Trash2, bgColor: "bg-gray-100", activeColor: "bg-gray-500", textColor: "text-gray-800" },
  ],
};

interface ProductData extends Product {
  price: number;
  unit: string;
  deliveryTime: string;
  originalPrice?: number;
  images?: string[];
  isPopular?: boolean;
  hasDiscount?: boolean;
  isBestSeller?: boolean;
}

const productsByShopType = {
  general: [
    { id: "1", name: "Amul Milk", category: "milk", subCategory: "Milk & Dairy", type: "unit", price: 27, unit: "500 ml", deliveryTime: "8 mins", isPopular: true, image: "🥛" },
    { id: "2", name: "Amul Butter", category: "milk", subCategory: "Milk & Dairy", type: "unit", price: 58, unit: "200 g", deliveryTime: "8 mins", image: "🧈" },
    { id: "17", name: "Amul Paneer", category: "milk", subCategory: "Milk & Dairy", type: "unit", price: 85, unit: "200 g", deliveryTime: "8 mins", image: "🧀" },
    { id: "18", name: "Amul Curd", category: "milk", subCategory: "Milk & Dairy", type: "unit", price: 25, unit: "400 g", deliveryTime: "8 mins", image: "🥛" },
    { id: "19", name: "Mother Dairy Milk", category: "milk", subCategory: "Milk & Dairy", type: "unit", price: 28, unit: "500 ml", deliveryTime: "8 mins", image: "🥛" },
    { id: "20", name: "Nestle Milkmaid", category: "milk", subCategory: "Milk & Dairy", type: "unit", price: 65, unit: "400 g", deliveryTime: "8 mins", image: "🥛" },
    
    { id: "3", name: "Parle-G Glucose Biscuits", category: "snacks", subCategory: "Biscuits", type: "unit", price: 22, unit: "100 g", deliveryTime: "8 mins", isBestSeller: true, image: "🍪" },
    { id: "13", name: "Britannia Good Day Cookies", category: "snacks", subCategory: "Biscuits", type: "unit", price: 35, unit: "100 g", deliveryTime: "8 mins", image: "🍪" },
    { id: "21", name: "Monaco Biscuits", category: "snacks", subCategory: "Biscuits", type: "unit", price: 15, unit: "75 g", deliveryTime: "8 mins", image: "🍪" },
    { id: "22", name: "Oreo Cookies", category: "snacks", subCategory: "Biscuits", type: "unit", price: 40, unit: "120 g", deliveryTime: "8 mins", image: "🍪" },
    
    { id: "4", name: "Lays Classic Salted", category: "snacks", subCategory: "Chips", type: "unit", price: 25, unit: "52 g", deliveryTime: "8 mins", originalPrice: 30, hasDiscount: true, image: "🥔" },
    { id: "23", name: "Kurkure Masala Munch", category: "snacks", subCategory: "Chips", type: "unit", price: 20, unit: "55 g", deliveryTime: "8 mins", image: "🌽" },
    { id: "24", name: "Haldiram Bhujia", category: "snacks", subCategory: "Chips", type: "unit", price: 35, unit: "150 g", deliveryTime: "8 mins", isPopular: true, image: "🥜" },
    
    { id: "5", name: "Basmati Rice - India Gate", category: "grains", subCategory: "Rice", type: "weight", price: 85, unit: "1 kg", deliveryTime: "12 mins", weights: ["500g", "1kg", "2kg", "5kg"], image: "🍚" },
    { id: "25", name: "Toor Dal", category: "grains", subCategory: "Rice", type: "weight", price: 120, unit: "1 kg", deliveryTime: "12 mins", weights: ["500g", "1kg", "2kg"], image: "🌾" },
    { id: "26", name: "Chana Dal", category: "grains", subCategory: "Rice", type: "weight", price: 95, unit: "1 kg", deliveryTime: "12 mins", weights: ["500g", "1kg", "2kg"], image: "🌾" },
    
    { id: "6", name: "Red Onions", category: "vegetables", subCategory: "Vegetables", type: "weight", price: 45, unit: "1 kg", deliveryTime: "8 mins", weights: ["500g", "1kg", "2kg"], image: "🧅" },
    { id: "7", name: "Potatoes", category: "vegetables", subCategory: "Vegetables", type: "weight", price: 35, unit: "1 kg", deliveryTime: "8 mins", weights: ["500g", "1kg", "2kg", "5kg"], isPopular: true, image: "🥔" },
    { id: "8", name: "Tomatoes", category: "vegetables", subCategory: "Vegetables", type: "weight", price: 55, unit: "500 g", deliveryTime: "8 mins", weights: ["250g", "500g", "1kg"], image: "🍅" },
    { id: "27", name: "Green Capsicum", category: "vegetables", subCategory: "Vegetables", type: "weight", price: 65, unit: "500 g", deliveryTime: "8 mins", weights: ["250g", "500g", "1kg"], image: "🫑" },
    { id: "28", name: "Carrots", category: "vegetables", subCategory: "Vegetables", type: "weight", price: 40, unit: "500 g", deliveryTime: "8 mins", weights: ["250g", "500g", "1kg"], image: "🥕" },
    { id: "29", name: "Ginger", category: "vegetables", subCategory: "Vegetables", type: "weight", price: 85, unit: "250 g", deliveryTime: "8 mins", weights: ["100g", "250g", "500g"], image: "🫚" },
    
    { id: "9", name: "Bananas", category: "fruits", subCategory: "Fresh Fruits", type: "weight", price: 65, unit: "1 kg", deliveryTime: "8 mins", weights: ["500g", "1kg", "2kg"], image: "🍌" },
    { id: "10", name: "Green Apples", category: "fruits", subCategory: "Fresh Fruits", type: "weight", price: 120, unit: "500 g", deliveryTime: "8 mins", weights: ["250g", "500g", "1kg"], image: "🍏" },
    { id: "11", name: "Oranges", category: "fruits", subCategory: "Fresh Fruits", type: "weight", price: 85, unit: "1 kg", deliveryTime: "8 mins", weights: ["500g", "1kg", "2kg"], image: "🍊" },
    { id: "30", name: "Mangoes", category: "fruits", subCategory: "Fresh Fruits", type: "weight", price: 150, unit: "1 kg", deliveryTime: "8 mins", weights: ["500g", "1kg"], image: "🥭" },
    { id: "31", name: "Grapes", category: "fruits", subCategory: "Fresh Fruits", type: "weight", price: 95, unit: "500 g", deliveryTime: "8 mins", weights: ["250g", "500g", "1kg"], image: "🍇" },
    
    { id: "12", name: "Maggi 2-Minute Noodles", category: "snacks", subCategory: "Instant Foods", type: "unit", price: 15, unit: "Single pack", deliveryTime: "8 mins", isBestSeller: true, image: "🍜" },
    { id: "32", name: "Top Ramen Noodles", category: "snacks", subCategory: "Instant Foods", type: "unit", price: 12, unit: "Single pack", deliveryTime: "8 mins", image: "🍜" },
    { id: "33", name: "Yippee Noodles", category: "snacks", subCategory: "Instant Foods", type: "unit", price: 14, unit: "Single pack", deliveryTime: "8 mins", image: "🍜" },
    
    { id: "14", name: "Tata Tea Gold", category: "breakfast", subCategory: "Tea & Coffee", type: "unit", price: 185, unit: "500 g pack", deliveryTime: "8 mins", image: "🍵" },
    { id: "15", name: "Nescafe Classic Coffee", category: "breakfast", subCategory: "Tea & Coffee", type: "unit", price: 225, unit: "200 g jar", deliveryTime: "8 mins", image: "☕" },
    { id: "34", name: "Red Label Tea", category: "breakfast", subCategory: "Tea & Coffee", type: "unit", price: 165, unit: "500 g pack", deliveryTime: "8 mins", image: "🍵" },
    { id: "35", name: "Bru Coffee", category: "breakfast", subCategory: "Tea & Coffee", type: "unit", price: 195, unit: "200 g jar", deliveryTime: "8 mins", image: "☕" },
  ],
  organic: [
    { id: "1", name: "Organic Heirloom Tomatoes", category: "organic-fruits", subCategory: "Organic Seasonal Vegetables", type: "weight", price: 89, unit: "500 g", deliveryTime: "45 mins", weights: ["250g", "500g", "1kg"], image: "🍅" },
    { id: "2", name: "Organic Spinach Bunch", category: "organic-fruits", subCategory: "Organic Leafy Greens", type: "weight", price: 45, unit: "250 g", deliveryTime: "45 mins", weights: ["250g", "500g"], image: "🥬" },
    { id: "3", name: "Organic Avocados", category: "organic-fruits", subCategory: "Organic Fruits", type: "unit", price: 120, unit: "1 pc", deliveryTime: "45 mins", isPopular: true, image: "🥑" },
    { id: "4", name: "Organic Bananas", category: "organic-fruits", subCategory: "Organic Fruits", type: "weight", price: 75, unit: "1 kg", deliveryTime: "45 mins", weights: ["500g", "1kg", "2kg"], image: "🍌" },
    { id: "5", name: "Organic Quinoa", category: "organic-grains", subCategory: "Organic Grains", type: "unit", price: 325, unit: "500g pack", deliveryTime: "45 mins", image: "🌾" },
    { id: "6", name: "Organic Brown Rice", category: "organic-grains", subCategory: "Organic Grains", type: "unit", price: 185, unit: "1kg pack", deliveryTime: "45 mins", image: "🍚" },
    { id: "7", name: "Organic A2 Milk", category: "organic-dairy", subCategory: "Organic Dairy", type: "unit", price: 65, unit: "500ml pouch", deliveryTime: "45 mins", image: "🥛" },
    { id: "8", name: "Free-Range Organic Eggs", category: "organic-dairy", subCategory: "Organic Dairy", type: "unit", price: 95, unit: "Pack of 6", deliveryTime: "45 mins", image: "🥚" },
  ],
  butcher: [
    { id: "1", name: "Chicken Breast Boneless", category: "chicken", subCategory: "Chicken Boneless Cuts", type: "weight", price: 285, unit: "500g", deliveryTime: "40 mins", weights: ["250g", "500g", "1kg"], image: "🍗" },
    { id: "2", name: "Chicken Curry Cut", category: "chicken", subCategory: "Chicken Curry Cuts", type: "weight", price: 225, unit: "1 kg", deliveryTime: "40 mins", weights: ["500g", "1kg", "2kg"], image: "🍗" },
    { id: "3", name: "Whole Chicken (Skinless)", category: "chicken", subCategory: "Whole Chicken", type: "unit", price: 320, unit: "1 pc (approx 1.2kg)", deliveryTime: "40 mins", image: "🐔" },
    { id: "4", name: "Chicken Keema", category: "chicken", subCategory: "Ground Chicken", type: "weight", price: 265, unit: "250g", deliveryTime: "40 mins", weights: ["250g", "500g", "1kg"], image: "🍗" },
    { id: "5", name: "Mutton Curry Cut", category: "mutton", subCategory: "Mutton Cuts", type: "weight", price: 485, unit: "500g", deliveryTime: "40 mins", weights: ["250g", "500g", "1kg"], image: "🥩" },
    { id: "6", name: "Lamb Chops", category: "mutton", subCategory: "Lamb Cuts", type: "weight", price: 695, unit: "250g", deliveryTime: "40 mins", weights: ["250g", "500g"], image: "🥩" },
    { id: "7", name: "Rohu Fish Steaks", category: "fish", subCategory: "Fresh Fish", type: "weight", price: 285, unit: "500g", deliveryTime: "40 mins", weights: ["250g", "500g", "1kg"], image: "🐟" },
    { id: "8", name: "Prawns (Medium)", category: "fish", subCategory: "Seafood", type: "weight", price: 485, unit: "250g", deliveryTime: "40 mins", weights: ["250g", "500g"], image: "🦐" },
  ],
  pharmacy: [
    { id: "1", name: "Crocin Advance Tablet", category: "otc", subCategory: "Pain Relief", type: "unit", price: 22, unit: "Strip of 10", deliveryTime: "20 mins", image: "💊" },
    { id: "2", name: "Dolo 650 Tablet", category: "otc", subCategory: "Pain Relief", type: "unit", price: 35, unit: "Strip of 15", deliveryTime: "20 mins", isPopular: true, image: "💊" },
    { id: "3", name: "Dettol Antiseptic Liquid", category: "otc", subCategory: "Antiseptics", type: "unit", price: 85, unit: "100ml bottle", deliveryTime: "20 mins", image: "🧴" },
    { id: "4", name: "Band-Aid", category: "otc", subCategory: "First Aid", type: "unit", price: 45, unit: "Pack of 10 assorted", deliveryTime: "20 mins", image: "🩹" },
    { id: "5", name: "Digene Antacid Liquid", category: "otc", subCategory: "Antacids", type: "unit", price: 95, unit: "200ml bottle", deliveryTime: "20 mins", image: "🧴" },
    { id: "6", name: "Dettol Handwash Liquid", category: "personal-care", subCategory: "Hand Care", type: "unit", price: 125, unit: "250ml pump", deliveryTime: "20 mins", image: "🧴" },
    { id: "7", name: "Savlon Antiseptic Liquid", category: "personal-care", subCategory: "Antiseptics", type: "unit", price: 75, unit: "100ml bottle", deliveryTime: "20 mins", image: "🧴" },
    { id: "8", name: "Multivitamin Tablet", category: "supplements", subCategory: "Vitamins", type: "unit", price: 185, unit: "Strip of 15", deliveryTime: "20 mins", image: "💊" },
    { id: "9", name: "Protein Powder", category: "supplements", subCategory: "Protein", type: "unit", price: 485, unit: "200g pack", deliveryTime: "20 mins", image: "🥤" },
    { id: "10", name: "Pampers Diapers", category: "baby-care", subCategory: "Diapers", type: "unit", price: 285, unit: "Small, Pack of 5", deliveryTime: "20 mins", image: "👶" },
    { id: "11", name: "Johnson's Baby Powder", category: "baby-care", subCategory: "Baby Care", type: "unit", price: 125, unit: "50g", deliveryTime: "20 mins", image: "🍼" },
  ],
  grocery: [
    { id: "1", name: "Fresh Carrots", category: "vegetables", subCategory: "Fresh Vegetables", type: "weight", price: 45, unit: "500g", deliveryTime: "30 mins", weights: ["250g", "500g", "1kg"], image: "🥕" },
    { id: "2", name: "Bananas", category: "fruits", subCategory: "Fresh Fruits", type: "weight", price: 65, unit: "1 kg", deliveryTime: "30 mins", weights: ["500g", "1kg", "2kg"], image: "🍌" },
    { id: "3", name: "Amul Milk", category: "milk", subCategory: "Milk, Curd & Paneer", type: "unit", price: 27, unit: "500ml pouch", deliveryTime: "30 mins", image: "🥛" },
    { id: "4", name: "Basmati Rice - India Gate", category: "grains", subCategory: "Rice & Grains", type: "weight", price: 85, unit: "1kg", deliveryTime: "30 mins", weights: ["1kg", "2kg", "5kg"], image: "🍚" },
    { id: "5", name: "Turmeric Powder", category: "spices", subCategory: "Spices & Condiments", type: "weight", price: 45, unit: "200g pack", deliveryTime: "30 mins", weights: ["100g", "200g", "500g"], image: "🌶️" },
    { id: "6", name: "Fortune Sunflower Oil", category: "oils", subCategory: "Edible Oils", type: "unit", price: 185, unit: "1L bottle", deliveryTime: "30 mins", image: "🛢️" },
    { id: "7", name: "Coca-Cola", category: "beverages", subCategory: "Soft Drinks", type: "unit", price: 40, unit: "600ml bottle", deliveryTime: "30 mins", image: "🥤" },
    { id: "8", name: "Maggi 2-Minute Noodles", category: "snacks", subCategory: "Instant Foods", type: "unit", price: 15, unit: "Single pack", deliveryTime: "30 mins", image: "🍜" },
    { id: "9", name: "Lifebuoy Soap", category: "toiletries", subCategory: "Bath & Body", type: "unit", price: 35, unit: "125g bar", deliveryTime: "30 mins", image: "🧼" },
    { id: "10", name: "Surf Excel Detergent Powder", category: "household", subCategory: "Laundry", type: "unit", price: 95, unit: "500g pack", deliveryTime: "30 mins", image: "🧽" },
  ],
};

const ShopProducts = () => {
  const { shopId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customItemText, setCustomItemText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showCustomItemModal, setShowCustomItemModal] = useState(false);

  // Determine shop type based on shopId
  const getShopType = () => {
    const shopTypeMap: {[key: string]: keyof typeof shopConfigurations} = {
      '1': 'general',
      '2': 'organic',
      '3': 'butcher',
      '4': 'pharmacy',
      '5': 'grocery',
    };
    return shopTypeMap[shopId || '1'] || 'general';
  };

  const shopType = getShopType();
  const shopData = shopConfigurations[shopType];
  const categories = categoriesByShopType[shopType];
  const mockProducts = productsByShopType[shopType];

  // Filter products based on category and search
  const filteredProducts = mockProducts.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = !searchQuery || product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Group products by sub-category
  const groupedProducts = filteredProducts.reduce((acc, product) => {
    if (!acc[product.subCategory]) {
      acc[product.subCategory] = [];
    }
    acc[product.subCategory].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  // Get cart item for a product
  const getCartItem = (productId: string, weight?: string) => {
    return cartItems.find(item =>
      item.productId === productId &&
      (weight ? item.weight === weight : !item.weight)
    );
  };

  // Add to cart with animation
  const addToCart = (product: Product, weight?: string) => {
    const existingItemIndex = cartItems.findIndex(item =>
      item.productId === product.id &&
      (weight ? item.weight === weight : !item.weight)
    );

    if (existingItemIndex >= 0) {
      const newCartItems = [...cartItems];
      newCartItems[existingItemIndex].quantity += 1;
      setCartItems(newCartItems);
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${weight || 'unit'}-${Date.now()}`,
        productId: product.id,
        name: product.name,
        quantity: 1,
        weight,
        isCustom: false,
      };
      setCartItems([...cartItems, newItem]);
    }

    toast({
      title: "Added to cart",
      description: `${product.name}${weight ? ` (${weight})` : ""} added successfully`,
    });
  };

  // Update quantity
  const updateQuantity = (itemId: string, change: number) => {
    setCartItems(prev => {
      const newItems = prev.map(item => {
        if (item.id === itemId) {
          const newQuantity = Math.max(0, item.quantity + change);
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];

      return newItems;
    });
  };

  // Add custom item
  const addCustomItem = () => {
    if (!customItemText.trim()) return;

    const customItem: CartItem = {
      id: `custom-${Date.now()}`,
      name: "Custom Request",
      quantity: 1,
      isCustom: true,
      customText: customItemText.trim(),
    };

    setCartItems([...cartItems, customItem]);
    setCustomItemText("");
    setShowCustomItemModal(false);

    toast({
      title: "Custom item added",
      description: "Your request has been added to the cart",
    });
  };

  // Get total cart count
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Handle category selection with smooth animation
  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setIsLoading(true);
    
    // Simulate loading for smooth UX
    setTimeout(() => {
      setIsLoading(false);
    }, 200);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-gray-50 to-white overflow-hidden relative">
      {/* Always Visible Professional Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm relative z-40">
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between px-4 py-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/shops")}
            className="h-10 w-10 p-0 hover:bg-gray-100 rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>

          <div className="flex-1 text-center">
            <h1 className="text-lg font-bold text-gray-900">{shopData.name}</h1>
            <div className="flex items-center justify-center space-x-1 text-xs text-gray-600">
              <MapPin className="w-3 h-3" />
              <span>{shopData.location}</span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/cart")}
            className="relative h-10 w-10 p-0 hover:bg-gray-100 rounded-full"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalCartItems > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center"
              >
                <span className="text-xs font-bold text-white">
                  {totalCartItems > 99 ? "99+" : totalCartItems}
                </span>
              </motion.div>
            )}
          </Button>
        </div>

        {/* Shop Info & Search */}
        <div className="px-4 pb-3 space-y-3">
          {/* Shop Details */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 px-2 py-1 bg-yellow-50 rounded-full">
                <Star className="w-3 h-3 text-yellow-500 fill-current" />
                <span className="text-sm font-semibold text-yellow-700">{shopData.rating}</span>
                <span className="text-xs text-yellow-600">({shopData.reviewCount})</span>
              </div>
              <div className="flex items-center space-x-1 px-2 py-1 bg-blue-50 rounded-full">
                <Clock className="w-3 h-3 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">{shopData.deliveryTime}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1 px-2 py-1 bg-green-50 rounded-full">
              <Zap className="w-3 h-3 text-green-600" />
              <span className="text-sm font-semibold text-green-700">Free with Eco-Pass</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-gray-50 border-gray-200 focus:bg-white focus:border-green-300"
            />
          </div>

          {/* Horizontal Category Navigation */}
          <div className="flex items-center justify-between space-x-3">
            <div
              ref={categoryScrollRef}
              className="flex space-x-2 overflow-x-auto scrollbar-hide py-2 flex-1"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {categories.map((category) => {
                const IconComponent = category.icon;
                const isSelected = selectedCategory === category.id;

                return (
                  <motion.button
                    key={category.id}
                    onClick={() => handleCategorySelect(category.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      "flex flex-col items-center space-y-1 p-3 rounded-xl border transition-all duration-200 min-w-[80px]",
                      isSelected
                        ? "bg-white border-green-300 shadow-md"
                        : "bg-gray-50 border-gray-200 hover:bg-white hover:border-gray-300"
                    )}
                  >
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200",
                        isSelected ? category.activeColor : category.bgColor
                      )}
                    >
                      <IconComponent
                        className={cn(
                          "w-5 h-5",
                          isSelected ? "text-white" : category.textColor
                        )}
                      />
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium text-center leading-tight",
                        isSelected ? "text-green-700" : "text-gray-600"
                      )}
                    >
                      {category.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Can't Find Item Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-shrink-0"
            >
              <Button
                onClick={() => setShowCustomItemModal(true)}
                variant="outline"
                size="sm"
                className="h-[72px] px-3 py-2 flex flex-col items-center space-y-1 border-2 border-dashed border-gray-300 hover:border-green-300 hover:bg-green-50 transition-all duration-200 min-w-[80px] bg-white"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                  <MessageSquarePlus className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-xs font-medium text-gray-700 text-center leading-tight">
                  Can't Find?
                </span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div 
        ref={scrollContainerRef}
        className="h-full overflow-y-auto pt-4 pb-20"
      >
        {/* Enhanced Product Grid */}
        <div className="px-3">
          {isLoading ? (
            <ProductGridSkeleton />
          ) : Object.keys(groupedProducts).length === 0 ? (
            <EmptyState searchQuery={searchQuery} />
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedProducts).map(([subCategory, products]) => (
                <motion.div
                  key={subCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  {/* Enhanced Sub-category header */}
                  <div className="flex items-center space-x-2">
                    <h2 className="text-lg font-bold text-gray-900">{subCategory}</h2>
                    <div className="flex-1 h-px bg-gradient-to-r from-gray-300 to-transparent"></div>
                    <Badge variant="secondary" className="text-xs">
                      {products.length} items
                    </Badge>
                  </div>

                  {/* Optimized Product Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                    {products.map((product) => (
                      <EnhancedProductCard
                        key={product.id}
                        product={product as ProductData}
                        cartItems={cartItems}
                        onAddToCart={addToCart}
                        onUpdateQuantity={updateQuantity}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>


      </div>

      {/* Enhanced Floating Cart Button */}
      <AnimatePresence>
        {totalCartItems > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <Button
                onClick={() => navigate("/cart")}
                className="h-14 px-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-2xl rounded-full border-4 border-white/20"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                <div className="flex flex-col items-start">
                  <span className="text-xs opacity-90">View Cart</span>
                  <span className="font-bold">{totalCartItems} items</span>
                </div>
              </Button>

              {/* Pulsing effect */}
              <div className="absolute inset-0 rounded-full bg-green-500 opacity-20 animate-ping"></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Item Modal */}
      <AnimatePresence>
        {showCustomItemModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCustomItemModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                    <MessageSquarePlus className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Add Custom Item</h2>
                    <p className="text-sm text-gray-600">Tell us what you need</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCustomItemModal(false)}
                  className="rounded-full h-8 w-8 p-0 hover:bg-gray-100"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Item Description
                  </label>
                  <Input
                    placeholder="e.g., '1kg loose sugar', '2pcs Dettol Soap 75g', '1 bunch fresh coriander'"
                    value={customItemText}
                    onChange={(e) => setCustomItemText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addCustomItem()}
                    className="h-12 text-base"
                    autoFocus
                  />
                  <p className="text-xs text-gray-500">
                    Be as specific as possible with quantity, brand, and size
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowCustomItemModal(false)}
                    className="flex-1 h-12"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={addCustomItem}
                    disabled={!customItemText.trim()}
                    className="flex-1 h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Enhanced Product Card Component
interface ProductCardProps {
  product: ProductData;
  cartItems: CartItem[];
  onAddToCart: (product: Product, weight?: string) => void;
  onUpdateQuantity: (itemId: string, change: number) => void;
}

const EnhancedProductCard = ({ product, cartItems, onAddToCart, onUpdateQuantity }: ProductCardProps) => {
  const [selectedWeight, setSelectedWeight] = useState<string | null>(null);
  const [showWeightSelector, setShowWeightSelector] = useState(false);

  const getCartItem = (weight?: string) => {
    return cartItems.find(item =>
      item.productId === product.id &&
      (weight ? item.weight === weight : !item.weight)
    );
  };

  const handleAddClick = () => {
    if (product.type === 'weight') {
      setShowWeightSelector(true);
    } else {
      onAddToCart(product);
    }
  };

  const handleWeightSelect = (weight: string) => {
    setSelectedWeight(weight);
    onAddToCart(product, weight);
    setShowWeightSelector(false);
  };

  const cartItem = getCartItem(selectedWeight || undefined);

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="relative"
    >
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 bg-white border border-gray-200 relative group">
        {/* Enhanced Special Badges */}
        {product.isPopular && (
          <div className="absolute top-2 left-2 z-10">
            <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-2 py-1 rounded-full shadow-lg">
              <TrendingUp className="w-3 h-3 mr-1" />
              Popular
            </Badge>
          </div>
        )}
        
        {product.isBestSeller && (
          <div className="absolute top-2 left-2 z-10">
            <Badge className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs px-2 py-1 rounded-full shadow-lg">
              <Award className="w-3 h-3 mr-1" />
              Best Seller
            </Badge>
          </div>
        )}

        <CardContent className="p-3">
          {/* Enhanced Product Image */}
          <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden group">
            {/* Delivery Time Badge */}
            <div className="absolute top-2 right-2 flex items-center space-x-1 text-xs text-gray-600 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm">
              <Clock className="w-3 h-3" />
              <span className="font-medium">{product.deliveryTime}</span>
            </div>

            <div className="text-4xl group-hover:scale-110 transition-transform duration-300" role="img" aria-label={product.name}>
              {product.image}
            </div>
          </div>

          {/* Enhanced Product Info */}
          <div className="space-y-2">
            {/* Product Name */}
            <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 leading-tight min-h-[2.5rem]">
              {product.name}
            </h3>

            {/* Unit/Weight */}
            <p className="text-xs text-gray-600 font-medium">{product.unit}</p>

            {/* Enhanced Price with Discount */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-base font-bold text-gray-900">₹{product.price}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xs text-gray-500 line-through">₹{product.originalPrice}</span>
                )}
              </div>
              {product.originalPrice && product.originalPrice > product.price && (
                <Badge className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </Badge>
              )}
            </div>
          </div>

          {/* Weight Selector */}
          {product.type === 'weight' && showWeightSelector && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 space-y-2"
            >
              <div className="grid grid-cols-2 gap-2">
                {product.weights?.slice(0, 4).map((weight) => (
                  <Button
                    key={weight}
                    variant="outline"
                    size="sm"
                    onClick={() => handleWeightSelect(weight)}
                    className="text-xs h-8 hover:bg-green-50 hover:border-green-300"
                  >
                    {weight}
                  </Button>
                ))}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowWeightSelector(false)}
                className="w-full text-xs h-8"
              >
                Cancel
              </Button>
            </motion.div>
          )}

          {/* Selected weight display */}
          {product.type === 'weight' && selectedWeight && (
            <div className="text-xs text-green-600 font-semibold mt-2 bg-green-50 px-2 py-1 rounded-full text-center border border-green-200">
              Selected: {selectedWeight}
            </div>
          )}

          {/* Enhanced Add/Quantity Controls */}
          <div className="mt-3">
            {!cartItem ? (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={handleAddClick}
                  className="w-full h-9 bg-gradient-to-r from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 text-green-700 border border-green-200 font-semibold transition-all duration-200 shadow-sm"
                >
                  ADD TO CART
                </Button>
              </motion.div>
            ) : (
              <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-2 shadow-sm">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onUpdateQuantity(cartItem.id, -1)}
                  className="h-8 w-8 p-0 hover:bg-green-100 text-green-700 rounded-full"
                >
                  <Minus className="w-4 h-4" />
                </Button>

                <span className="font-bold text-green-800 text-lg px-3 bg-white/80 rounded-full">
                  {cartItem.quantity}
                </span>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onUpdateQuantity(cartItem.id, 1)}
                  className="h-8 w-8 p-0 hover:bg-green-100 text-green-700 rounded-full"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Loading Skeleton Component
const ProductGridSkeleton = () => (
  <div className="space-y-6">
    {[1, 2].map((section) => (
      <div key={section} className="space-y-3">
        <div className="h-6 bg-gray-200 rounded w-48 animate-pulse"></div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="bg-white border rounded-lg p-3 animate-pulse">
              <div className="aspect-square bg-gray-200 rounded-lg mb-3"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-3 bg-gray-200 rounded w-16"></div>
                <div className="h-4 bg-gray-200 rounded w-12"></div>
                <div className="h-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

// Empty State Component
const EmptyState = ({ searchQuery }: { searchQuery: string }) => (
  <div className="text-center py-12">
    <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
      <Search className="w-12 h-12 text-gray-400" />
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-2">
      {searchQuery ? "No products found" : "No products available"}
    </h3>
    <p className="text-gray-600 mb-4">
      {searchQuery 
        ? `We couldn't find any products matching "${searchQuery}"`
        : "No products are available in this category at the moment"
      }
    </p>
    <Button 
      variant="outline" 
      onClick={() => window.location.reload()}
      className="border-green-200 text-green-700 hover:bg-green-50"
    >
      Try Again
    </Button>
  </div>
);

export default ShopProducts;
