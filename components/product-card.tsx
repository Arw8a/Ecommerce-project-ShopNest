"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/lib/store-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star, Heart } from "lucide-react";
import type { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { state, dispatch, t, isInWishlist } = useStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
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
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist(product.id)) {
      dispatch({ type: "REMOVE_FROM_WISHLIST", payload: product.id });
    } else {
      dispatch({
        type: "ADD_TO_WISHLIST",
        payload: {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
        },
      });
    }
  };

  const inWishlist = isInWishlist(product.id);

  const name = product.name[state.language];
  const currency = t("currency");
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="product-card group overflow-hidden border-border/50 bg-card hover:border-border">
        <div className="relative aspect-square overflow-hidden bg-secondary" style={{ position: 'relative' }}>
          <Image
            src={product.image}
            alt={name}
            fill
            className="img-zoom object-cover"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
          
          {/* Badges */}
          <div className="absolute start-3 top-3 flex flex-col gap-2">
            {product.featured && (
              <Badge className="bg-primary text-primary-foreground">
                {state.language === "ar" ? "مميز" : "Featured"}
              </Badge>
            )}
            {product.newArrival && (
              <Badge className="bg-accent text-accent-foreground">
                {state.language === "ar" ? "جديد" : "New"}
              </Badge>
            )}
            {discount > 0 && (
              <Badge variant="destructive">
                -{discount}%
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <Button
            size="icon"
            variant="secondary"
            className={`absolute end-3 top-3 h-9 w-9 rounded-full shadow-md transition-all ${
              inWishlist 
                ? "bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-950 dark:hover:bg-red-900" 
                : "opacity-0 group-hover:opacity-100"
            }`}
            onClick={handleToggleWishlist}
          >
            <Heart className={`h-4 w-4 ${inWishlist ? "fill-current" : ""}`} />
          </Button>

          {/* Out of Stock Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80">
              <Badge variant="secondary" className="text-sm">
                {t("outOfStock")}
              </Badge>
            </div>
          )}
        </div>

        <CardContent className="p-4">
          {/* Rating */}
          <div className="mb-2 flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-muted text-muted"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviews})
            </span>
          </div>

          {/* Name */}
          <h3 className="mb-2 line-clamp-2 text-sm font-medium text-foreground">
            {name}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-foreground">
              {product.price} {currency}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {product.originalPrice} {currency}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <Button
            className="mt-3 w-full"
            size="sm"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            <ShoppingCart className="me-2 h-4 w-4" />
            {t("addToCart")}
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
