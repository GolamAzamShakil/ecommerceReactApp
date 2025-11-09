import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CategoryColors,
  CategoryIcons,
  type Product,
} from "@/types/ProductType";
import { Package, ShoppingCart } from "lucide-react";
import { type FC } from "react";


const ProductCard: FC<{ product: Product }> = ({ product }) => {
  //props: { product : ProductType | null }
  const { productDetails } = product;
  const CategoryIcon = CategoryIcons[productDetails.productCategory];
  const categoryColor = CategoryColors[productDetails.productCategory];

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50 overflow-hidden">
      <div className="relative overflow-hidden">
        {productDetails.productImageLink ? (
          <img
            src={productDetails.productImageLink}
            alt={product.productName || "Product"}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop";
            }}
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <Package className="w-16 h-16 text-gray-400" />
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge className={`${categoryColor} font-medium shadow-sm`}>
            <CategoryIcon className="w-3 h-3 mr-1" />
            {productDetails.productCategory}
          </Badge>
        </div>
        {productDetails.productAvailability > 0 && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-green-500 text-white shadow-sm">
              ✓ Available
            </Badge>
          </div>
        )}
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
          {product.productName || "Unnamed Product"}
        </CardTitle>
        <CardDescription className="text-sm text-gray-500">
          Product ID: {product.productId}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Package className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">
              Stock: {productDetails.productAvailability}
            </span>
          </div>
          {productDetails.productAltId && (
            <Badge variant="outline" className="text-xs">
              Alt: {productDetails.productAltId}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-3">
        <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl">
          <ShoppingCart className="w-4 h-4" />
          <span>View Details</span>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
