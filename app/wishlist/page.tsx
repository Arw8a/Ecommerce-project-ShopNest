"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/lib/store-context";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Package,
  Star,
} from "lucide-react";

export default function WishlistPage() {
  const { state, dispatch, t, isInWishlist } = useStore();

  const handleRemoveFromWishlist = (id: string) => {
    dispatch({ type: "REMOVE_FROM_WISHLIST", payload: id });
  };

  const handleAddToCart = (item: (typeof state.wishlist)[0]) => {
    const product = products.find((p) => p.id === item.id);
    if (product) {
      dispatch({
        type: "ADD_TO_CART",
        payload: {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      });
    }
  };

  const handleMoveToCart = (item: (typeof state.wishlist)[0]) => {
    handleAddToCart(item);
    handleRemoveFromWishlist(item.id);
  };

  const ArrowIcon = state.language === "ar" ? ArrowLeft : ArrowRight;

  // Get full product details for wishlist items
  const wishlistProducts = state.wishlist
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      return product ? { ...product, wishlistItem: item } : null;
    })
    .filter(Boolean);

  if (state.wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
              <Heart className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-foreground">
              {t("wishlistEmpty")}
            </h1>
            <p className="mb-8 text-muted-foreground">
              {t("wishlistEmptyDesc")}
            </p>
            <Link href="/products">
              <Button size="lg" className="gap-2">
                {t("continueShopping")}
                <ArrowIcon className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-secondary/30 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3">
            <Heart className="h-8 w-8 text-red-500" fill="currentColor" />
            <div>
              <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                {t("wishlist")}
              </h1>
              <p className="text-muted-foreground">
                {state.language === "ar"
                  ? `${state.wishlist.length} منتجات في المفضلة`
                  : `${state.wishlist.length} items in your wishlist`}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlistProducts.map((product) => {
            if (!product) return null;
            
            return (
              <Card
                key={product.id}
                className="group overflow-hidden border-border/50 transition-all hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden bg-secondary/50" style={{ position: 'relative' }}>
                  <Link href={`/products/${product.id}`}>
                    <Image
                      src={product.image}
                      alt={product.name[state.language]}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                  
                  {/* Remove from wishlist button */}
                  <button
                    onClick={() => handleRemoveFromWishlist(product.id)}
                    className="absolute end-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-red-500 shadow-md transition-colors hover:bg-red-50 dark:hover:bg-red-950"
                    title={t("removeFromWishlist")}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  {/* Badges */}
                  <div className="absolute start-2 top-2 flex flex-col gap-1">
                    {product.originalPrice && (
                      <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-medium text-white">
                        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </span>
                    )}
                    {product.newArrival && (
                      <span className="rounded-full bg-blue-500 px-2 py-0.5 text-xs font-medium text-white">
                        {state.language === "ar" ? "جديد" : "New"}
                      </span>
                    )}
                  </div>
                </div>

                <CardContent className="p-4">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="mb-1 line-clamp-1 font-semibold text-foreground transition-colors hover:text-accent">
                      {product.name[state.language]}
                    </h3>
                  </Link>

                  {/* Rating */}
                  <div className="mb-2 flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-foreground">
                      {product.rating}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-lg font-bold text-foreground">
                      {product.price.toLocaleString()} {t("currency")}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice.toLocaleString()} {t("currency")}
                      </span>
                    )}
                  </div>

                  {/* Stock Status */}
                  <div className="mb-3 flex items-center gap-1.5">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span
                      className={`text-sm ${
                        product.inStock
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-500"
                      }`}
                    >
                      {product.inStock ? t("inStock") : t("outOfStock")}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleMoveToCart(product.wishlistItem)}
                      className="flex-1 gap-2"
                      disabled={!product.inStock}
                    >
                      <ShoppingCart className="h-4 w-4" />
                      {t("addToCart")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Continue Shopping */}
        <div className="mt-12 text-center">
          <Link href="/products">
            <Button variant="outline" size="lg" className="gap-2">
              {t("continueShopping")}
              <ArrowIcon className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
