import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { X, Gift, Truck, Percent, Sparkles, ArrowRight } from "lucide-react";

interface EcoPassPromoProps {
  variant?: "banner" | "modal" | "inline";
  dismissible?: boolean;
  showTimer?: boolean;
  onDismiss?: () => void;
}

const EcoPassPromo = ({
  variant = "banner",
  dismissible = true,
  showTimer = false,
  onDismiss,
}: EcoPassPromoProps) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  if (!isVisible) return null;

  const content = (
    <div className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-blue-600 opacity-95" />
      <div
        className={
          'absolute inset-0 bg-[url(\'data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\')] opacity-20'
        }
      />

      <div className="relative z-10 p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Gift className="w-5 h-5 text-yellow-300" />
              </motion.div>
              <Badge className="bg-yellow-400 text-yellow-900 border-yellow-300">
                <Sparkles className="w-3 h-3 mr-1" />
                LIMITED TIME
              </Badge>
              {showTimer && (
                <Badge variant="outline" className="border-white text-white">
                  ⏰ 24 hours left
                </Badge>
              )}
            </div>

            <h3 className="text-xl font-bold mb-1">
              {variant === "modal"
                ? "🎉 Welcome! Get Your First Month FREE"
                : "First Month of Eco-Pass Pro - Completely FREE!"}
            </h3>

            <p className="text-sm opacity-90 mb-4">
              Unlimited free deliveries • No surge pricing • Exclusive discounts
              • Cancel anytime
            </p>

            <div className="flex items-center space-x-4 text-sm mb-4">
              <div className="flex items-center space-x-1">
                <Truck className="w-4 h-4" />
                <span>Save ₹25-45 per delivery</span>
              </div>
              <div className="flex items-center space-x-1">
                <Percent className="w-4 h-4" />
                <span>Up to 20% off orders</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button
                className="bg-white text-green-600 hover:bg-gray-100 font-semibold"
                size={variant === "banner" ? "sm" : "default"}
                asChild
              >
                <Link to="/eco-pass">
                  Claim FREE Month
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>

              {variant !== "banner" && (
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-600"
                  size="default"
                  asChild
                >
                  <Link to="/eco-pass">Learn More</Link>
                </Button>
              )}
            </div>
          </div>

          {dismissible && (
            <button
              onClick={handleDismiss}
              className="ml-4 p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {variant === "modal" && (
          <div className="mt-4 pt-4 border-t border-white border-opacity-30">
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div>
                <div className="font-semibold">₹0</div>
                <div className="opacity-80">First Month</div>
              </div>
              <div>
                <div className="font-semibold">₹500+</div>
                <div className="opacity-80">Avg. Savings</div>
              </div>
              <div>
                <div className="font-semibold">100%</div>
                <div className="opacity-80">Eco-Friendly</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (variant === "modal") {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
          onClick={handleDismiss}
        >
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="max-w-lg w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {content}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  if (variant === "inline") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl overflow-hidden shadow-lg mb-6"
      >
        {content}
      </motion.div>
    );
  }

  // Default banner variant
  return (
    <motion.div
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      className="fixed top-16 left-0 right-0 z-40 shadow-lg"
    >
      {content}
    </motion.div>
  );
};

export default EcoPassPromo;
