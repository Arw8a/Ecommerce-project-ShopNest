"use client";
import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store-context";
import { products, categories } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function ProductsPage() {
  const { t, state } = useStore();
  const searchParams = useSearchParams();

  // Get initial filters from URL
  const initialCategory = searchParams.get("category") || "";
  const isFeatured = searchParams.get("featured") === "true";
  const isNew = searchParams.get("new") === "true";

  // State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [sortBy, setSortBy] = useState("newest");
  const [showFeatured, setShowFeatured] = useState(isFeatured);
  const [showNew, setShowNew] = useState(isNew);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.ar.toLowerCase().includes(query) ||
          p.name.en.toLowerCase().includes(query) ||
          p.description.ar.toLowerCase().includes(query) ||
          p.description.en.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Price filter
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Featured filter
    if (showFeatured) {
      result = result.filter((p) => p.featured);
    }

    // New arrivals filter
    if (showNew) {
      result = result.filter((p) => p.newArrival);
    }

    // Sort
    switch (sortBy) {
      case "priceLow":
        result.sort((a, b) => a.price - b.price);
        break;
      case "priceHigh":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
      default:
        // Keep original order (simulating newest first)
        break;
    }

    return result;
  }, [searchQuery, selectedCategories, priceRange, sortBy, showFeatured, showNew]);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setPriceRange([0, 1500]);
    setSortBy("newest");
    setShowFeatured(false);
    setShowNew(false);
  };

  const hasActiveFilters =
    searchQuery ||
    selectedCategories.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 1500 ||
    showFeatured ||
    showNew;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <Label className="mb-2 block text-sm font-medium">{t("search")}</Label>
        <div className="relative">
          <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t("searchProducts")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="ps-9"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <Label className="mb-3 block text-sm font-medium">
          {t("filterByCategory")}
        </Label>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center gap-2">
              <Checkbox
                id={category.id}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={() => toggleCategory(category.id)}
              />
              <Label htmlFor={category.id} className="text-sm cursor-pointer">
                {category.name[state.language]} ({category.count})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <Label className="mb-3 block text-sm font-medium">
          {state.language === "ar" ? "نطاق السعر" : "Price Range"}
        </Label>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={0}
          max={1500}
          step={10}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>
            {priceRange[0]} {t("currency")}
          </span>
          <span>
            {priceRange[1]} {t("currency")}
          </span>
        </div>
      </div>

      {/* Quick Filters */}
      <div>
        <Label className="mb-3 block text-sm font-medium">
          {state.language === "ar" ? "فلاتر سريعة" : "Quick Filters"}
        </Label>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Checkbox
              id="featured"
              checked={showFeatured}
              onCheckedChange={(checked) => setShowFeatured(checked === true)}
            />
            <Label htmlFor="featured" className="text-sm cursor-pointer">
              {t("featuredProducts")}
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="new"
              checked={showNew}
              onCheckedChange={(checked) => setShowNew(checked === true)}
            />
            <Label htmlFor="new" className="text-sm cursor-pointer">
              {t("newArrivals")}
            </Label>
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          <X className="me-2 h-4 w-4" />
          {state.language === "ar" ? "مسح الفلاتر" : "Clear Filters"}
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="border-b border-border bg-secondary/30 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-foreground">{t("allProducts")}</h1>
          <p className="mt-2 text-muted-foreground">
            {state.language === "ar"
              ? `عرض ${filteredProducts.length} منتج`
              : `Showing ${filteredProducts.length} products`}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-lg border border-border bg-card p-6">
              <h2 className="mb-6 text-lg font-semibold">{t("filterByCategory")}</h2>
              <FilterContent />
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="mb-6 flex items-center justify-between gap-4">
              {/* Mobile Filter Button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="me-2 h-4 w-4" />
                    {state.language === "ar" ? "فلترة" : "Filter"}
                  </Button>
                </SheetTrigger>
                <SheetContent side={state.language === "ar" ? "right" : "left"} className="w-80">
                  <SheetTitle>
                    {state.language === "ar" ? "فلترة المنتجات" : "Filter Products"}
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    {state.language === "ar" ? "خيارات تصفية المنتجات" : "Product filtering options"}
                  </SheetDescription>
                  <div className="mt-6">
                    <FilterContent />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder={t("sortBy")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">{t("newest")}</SelectItem>
                  <SelectItem value="priceLow">{t("priceLowHigh")}</SelectItem>
                  <SelectItem value="priceHigh">{t("priceHighLow")}</SelectItem>
                  <SelectItem value="rating">{t("rating")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-4 rounded-full bg-secondary p-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">
                  {state.language === "ar"
                    ? "لم يتم العثور على منتجات"
                    : "No products found"}
                </h3>
                <p className="mb-4 text-muted-foreground">
                  {state.language === "ar"
                    ? "جرب تغيير معايير البحث"
                    : "Try adjusting your search criteria"}
                </p>
                <Button onClick={clearFilters}>
                  {state.language === "ar" ? "مسح الفلاتر" : "Clear Filters"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}