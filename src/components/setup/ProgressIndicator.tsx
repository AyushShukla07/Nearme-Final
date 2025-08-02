import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepLabels: string[];
}

const ProgressIndicator = ({ currentStep, totalSteps, stepLabels }: ProgressIndicatorProps) => {
  return (
    <div className="w-full px-4 py-6">
      <div className="flex items-center justify-between max-w-2xl mx-auto">
        {stepLabels.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          const isUpcoming = stepNumber > currentStep;

          return (
            <div key={stepNumber} className="flex items-center">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <motion.div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-all duration-300",
                    {
                      "bg-green-600 border-green-600 text-white": isCompleted,
                      "bg-green-100 border-green-600 text-green-700": isCurrent,
                      "bg-gray-100 border-gray-300 text-gray-500": isUpcoming,
                    }
                  )}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Check className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <span>{stepNumber}</span>
                  )}
                </motion.div>

                {/* Step Label */}
                <motion.p
                  className={cn(
                    "mt-2 text-xs font-medium text-center max-w-20",
                    {
                      "text-green-700": isCompleted || isCurrent,
                      "text-gray-500": isUpcoming,
                    }
                  )}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                >
                  {label}
                </motion.p>
              </div>

              {/* Connector Line */}
              {index < totalSteps - 1 && (
                <motion.div
                  className={cn(
                    "h-0.5 w-16 mx-4 transition-all duration-500",
                    {
                      "bg-green-600": stepNumber < currentStep,
                      "bg-gray-300": stepNumber >= currentStep,
                    }
                  )}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressIndicator;
