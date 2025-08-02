import { useState } from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle, 
  Store, 
  MapPin, 
  Phone, 
  Clock, 
  Package, 
  ShoppingCart,
  Users,
  Calendar,
  FileText,
  Eye,
  Rocket,
  AlertCircle
} from "lucide-react";
import { CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Card, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ShopSetupData } from "./SetUpShop";

interface SetUpShopStep3Props {
  data: ShopSetupData;
  onUpdate: (updates: Partial<ShopSetupData>) => void;
  onPrevious: () => void;
  onPublish: () => void;
}

const SetUpShopStep3 = ({ data, onUpdate, onPrevious, onPublish }: SetUpShopStep3Props) => {
  const [isPublishing, setIsPublishing] = useState(false);
  const { toast } = useToast();

  const handleTermsChange = (checked: boolean) => {
    onUpdate({ termsAccepted: checked });
  };

  const handlePublish = async () => {
    if (!data.termsAccepted) {
      toast({
        title: "Terms & Conditions Required",
        description: "Please accept the terms and conditions to proceed.",
        variant: "destructive",
      });
      return;
    }

    setIsPublishing(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Shop Published Successfully! 🎉",
        description: "Your shop is now live and ready to receive orders.",
      });

      onPublish();
    } catch (error) {
      toast({
        title: "Publication Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsPublishing(false);
    }
  };

  // Calculate totals
  const totalCategories = data.categories.length;
  const totalSubCategories = data.categories.reduce((total, cat) => total + cat.subCategories.length, 0);
  const totalProducts = data.categories.reduce((total, cat) => 
    total + cat.subCategories.reduce((subTotal, sub) => subTotal + sub.products.length, 0), 0
  );

  // Format business hours for display
  const formatBusinessHours = () => {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    const openDays = days
      .map((day, index) => ({ day, label: dayLabels[index], ...data.businessHours[day] }))
      .filter(d => d.isOpen);

    if (openDays.length === 0) return "Closed all days";
    if (openDays.length === 7) {
      const allSameHours = openDays.every(d => 
        d.openTime === openDays[0].openTime && d.closeTime === openDays[0].closeTime
      );
      if (allSameHours) {
        return `Daily: ${openDays[0].openTime} - ${openDays[0].closeTime}`;
      }
    }

    return openDays.map(d => `${d.label}: ${d.openTime}-${d.closeTime}`).join(', ');
  };

  return (
    <>
      <CardHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Publish</h2>
          <p className="text-gray-600">
            Review your shop details and publish to start receiving orders.
          </p>
        </motion.div>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* Shop Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                {data.shopPhoto && (
                  <img
                    src={URL.createObjectURL(data.shopPhoto)}
                    alt="Shop"
                    className="w-20 h-20 object-cover rounded-lg border-2 border-green-300"
                  />
                )}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-green-900 mb-2">{data.shopName}</h3>
                  <div className="space-y-2 text-sm text-green-800">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {data.ownerName}
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      {data.phoneNumber}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {data.address}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {formatBusinessHours()}
                    </div>
                  </div>
                  {data.description && (
                    <p className="mt-3 text-sm text-green-700 italic">
                      "{data.description}"
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <div className="flex flex-wrap gap-2">
                  {data.shopCategory.map((category) => (
                    <Badge key={category} className="bg-green-600 hover:bg-green-700">
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Statistics Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Package className="w-5 h-5 mr-2 text-blue-600" />
            Catalog Summary
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="text-center p-6 border-blue-200 bg-blue-50">
              <div className="text-3xl font-bold text-blue-700 mb-2">{totalCategories}</div>
              <div className="text-sm text-blue-600">Categories</div>
            </Card>
            <Card className="text-center p-6 border-purple-200 bg-purple-50">
              <div className="text-3xl font-bold text-purple-700 mb-2">{totalSubCategories}</div>
              <div className="text-sm text-purple-600">Sub-Categories</div>
            </Card>
            <Card className="text-center p-6 border-orange-200 bg-orange-50">
              <div className="text-3xl font-bold text-orange-700 mb-2">{totalProducts}</div>
              <div className="text-sm text-orange-600">Products</div>
            </Card>
          </div>
        </motion.div>

        {/* Product Categories Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <ShoppingCart className="w-5 h-5 mr-2 text-green-600" />
            Product Categories
          </h3>

          {data.categories.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No categories added yet</p>
              <p className="text-sm text-gray-500">Go back to add your product catalog</p>
            </div>
          ) : (
            <div className="space-y-4">
              {data.categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="border border-gray-200 rounded-lg p-4 bg-white"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900 flex items-center">
                      <Package className="w-4 h-4 mr-2 text-green-600" />
                      {category.name}
                    </h4>
                    <Badge variant="outline">
                      {category.subCategories.length} sub-categories
                    </Badge>
                  </div>

                  {category.subCategories.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {category.subCategories.map((subCategory) => (
                        <div
                          key={subCategory.id}
                          className="p-3 bg-gray-50 rounded-lg border border-gray-100"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700">
                              {subCategory.name}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {subCategory.products.length} items
                            </Badge>
                          </div>
                          
                          {subCategory.products.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {subCategory.products.slice(0, 2).map((product) => (
                                <span
                                  key={product.id}
                                  className="text-xs text-gray-500 bg-white px-2 py-1 rounded border"
                                >
                                  {product.name}
                                </span>
                              ))}
                              {subCategory.products.length > 2 && (
                                <span className="text-xs text-gray-400">
                                  +{subCategory.products.length - 2} more
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        <Separator />

        {/* Terms and Conditions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-purple-600" />
            Terms & Conditions
          </h3>

          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 max-h-48 overflow-y-auto">
            <div className="text-sm text-gray-700 space-y-3">
              <h4 className="font-medium">Near me Shop Partner Agreement</h4>
              
              <p>By publishing your shop, you agree to:</p>
              
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Provide accurate information about your products and services</li>
                <li>Maintain reasonable delivery times and product availability</li>
                <li>Offer fair pricing and quality products to customers</li>
                <li>Respond promptly to customer inquiries and complaints</li>
                <li>Comply with all local business regulations and licenses</li>
                <li>Pay applicable commission fees as per the partnership agreement</li>
                <li>Maintain hygiene and safety standards for food items</li>
                <li>Update product availability and pricing in real-time</li>
              </ul>

              <p className="text-xs text-gray-600 mt-4">
                For full terms and conditions, visit our website or contact support.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <Checkbox
              id="terms"
              checked={data.termsAccepted}
              onCheckedChange={handleTermsChange}
              className="mt-1"
            />
            <div className="flex-1">
              <label htmlFor="terms" className="text-sm font-medium text-yellow-800 cursor-pointer">
                I confirm that all information is accurate and I agree to Near me's Shop Partner Terms & Conditions.
              </label>
              <p className="text-xs text-yellow-700 mt-1">
                This agreement can be reviewed anytime in your shop settings.
              </p>
            </div>
          </div>
        </motion.div>

        {/* What happens next */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Rocket className="w-5 h-5 mr-2 text-green-600" />
            What happens after publishing?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">1</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Instant Visibility</h4>
                <p className="text-sm text-gray-600">Your shop will be visible to customers in your area immediately.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">2</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Order Notifications</h4>
                <p className="text-sm text-gray-600">You'll receive real-time notifications for new orders.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">3</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Dashboard Access</h4>
                <p className="text-sm text-gray-600">Manage orders, inventory, and analytics from your dashboard.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">4</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Customer Support</h4>
                <p className="text-sm text-gray-600">Our team will help you optimize your shop performance.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} disabled={isPublishing}>
          Previous: Products
        </Button>
        
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={handlePublish}
            disabled={!data.termsAccepted || isPublishing}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-3 text-lg"
          >
            {isPublishing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Publishing...
              </>
            ) : (
              <>
                <Rocket className="w-5 h-5 mr-2" />
                Publish My Shop
              </>
            )}
          </Button>
        </motion.div>
      </CardFooter>
    </>
  );
};

export default SetUpShopStep3;
