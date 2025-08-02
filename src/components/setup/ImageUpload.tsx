import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, X, Camera, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  onImageChange: (file: File | null) => void;
  currentImage?: string;
  placeholder?: string;
  aspectRatio?: "square" | "landscape" | "portrait";
  maxSize?: number; // in MB
  className?: string;
}

const ImageUpload = ({
  onImageChange,
  currentImage,
  placeholder = "Upload image",
  aspectRatio = "square",
  maxSize = 5,
  className,
}: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentImage || null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    setError(null);

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file");
      return;
    }

    // Validate file size
    if (file.size > maxSize * 1024 * 1024) {
      setError(`File size must be less than ${maxSize}MB`);
      return;
    }

    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    onImageChange(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const removeImage = () => {
    setPreviewUrl(null);
    setError(null);
    onImageChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const aspectRatioClasses = {
    square: "aspect-square",
    landscape: "aspect-video",
    portrait: "aspect-[3/4]",
  };

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "relative border-2 border-dashed rounded-lg transition-all duration-200",
          aspectRatioClasses[aspectRatio],
          {
            "border-green-400 bg-green-50": isDragging,
            "border-gray-300 hover:border-gray-400": !isDragging && !previewUrl,
            "border-green-600": previewUrl && !isDragging,
          }
        )}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInputChange}
          className="hidden"
        />

        {previewUrl ? (
          <div className="relative w-full h-full">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-full object-cover rounded-lg"
            />
            <motion.button
              onClick={removeImage}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>
        ) : (
          <motion.div
            className="flex flex-col items-center justify-center h-full p-6 text-center cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors",
                {
                  "bg-green-100 text-green-600": isDragging,
                  "bg-gray-100 text-gray-400": !isDragging,
                }
              )}
              animate={{ scale: isDragging ? 1.1 : 1 }}
            >
              {isDragging ? (
                <Upload className="w-6 h-6" />
              ) : (
                <Camera className="w-6 h-6" />
              )}
            </motion.div>

            <p className="text-sm font-medium text-gray-700 mb-1">
              {isDragging ? "Drop image here" : placeholder}
            </p>
            <p className="text-xs text-gray-500 mb-4">
              Drag & drop or click to browse
            </p>
            <p className="text-xs text-gray-400">
              PNG, JPG, JPEG up to {maxSize}MB
            </p>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              Choose File
            </Button>
          </motion.div>
        )}
      </div>

      {error && (
        <motion.p
          className="text-sm text-red-600 mt-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
};

export default ImageUpload;
