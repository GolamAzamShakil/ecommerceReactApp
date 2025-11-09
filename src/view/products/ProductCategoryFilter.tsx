import { Button } from "@/components/ui/button";
import {
  CategoryIcons,
  ProductCategory,
  type CategoryFilterProps,
} from "@/types/ProductType";

export const ProductCategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onCategoryChange,
  categories,
}) => (
  <div className="flex flex-wrap gap-2 mb-8">
    <Button
      onClick={() => onCategoryChange("all")}
      className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
        selectedCategory === "all"
          ? "bg-blue-600 text-white shadow-lg"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      All Products
    </Button>
    {categories.map((category) => {
      const CategoryIcon = CategoryIcons[category as ProductCategory];
      return (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 rounded-full font-medium transition-all duration-200 flex items-center space-x-2 ${
            selectedCategory === category
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          <CategoryIcon className="w-4 h-4" />
          <span className="capitalize">{category}</span>
        </button>
      );
    })}
  </div>
);
