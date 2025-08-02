import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, ShoppingBag, Eye } from "lucide-react";

interface NewOrder {
  id: string;
  customerName: string;
  customerPhone: string;
  items: Array<{
    id: number;
    name: string;
    requestedQty: number;
    price: number;
    available: boolean;
  }>;
  estimatedTotal: number;
  orderTime: Date;
  status: string;
}

interface NewOrderAlertProps {
  orders: NewOrder[];
  onViewOrders: () => void;
  onDismiss: () => void;
}

const NewOrderAlert = ({
  orders,
  onViewOrders,
  onDismiss,
}: NewOrderAlertProps) => {
  if (orders.length === 0) return null;

  const latestOrder = orders[0];
  const orderCount = orders.length;

  return (
    <div className="mb-6 bg-green-50 border-l-4 border-green-400 rounded-lg p-4 shadow-sm">
      <div className="flex items-start">
        {/* Icon */}
        <div className="flex-shrink-0 mr-3">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-green-600" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-green-800">
              New Order Received!
            </h3>
            <button
              onClick={onDismiss}
              className="text-green-400 hover:text-green-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-green-700">
                <strong>Order ID:</strong> {latestOrder.id}
              </span>
              <span className="text-sm text-green-700">
                <strong>Customer:</strong> {latestOrder.customerName}
              </span>
            </div>

            {orderCount > 1 && (
              <div className="flex items-center space-x-2">
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-800"
                >
                  +{orderCount - 1} more order{orderCount > 2 ? "s" : ""}
                </Badge>
                <span className="text-sm text-green-600">
                  Total: {orderCount} pending orders
                </span>
              </div>
            )}

            <p className="text-sm text-green-600">
              Tap to view details and process the order
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex-shrink-0 ml-4">
          <Button
            onClick={onViewOrders}
            className="bg-green-600 hover:bg-green-700 text-white"
            size="sm"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Order{orderCount > 1 ? "s" : ""}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NewOrderAlert;
