"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useStore } from "@/lib/store-context";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Minus,
  Plus,
  Check,
} from "lucide-react";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const { state, dispatch, t, isInWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const inWishlist = products.find((p) => p.id === id) ? isInWishlist(id) : false;

  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const name = product.name[state.language];
  const description = product.description[state.language];
  const currency = t("currency");
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      },
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const incrementQuantity = () => setQuantity((q) => q + 1);
  const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));

  const handleToggleWishlist = () => {
    if (inWishlist) {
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

  const features = [
    {
      icon: Truck,
      title: state.language === "ar" ? "شحن مجاني" : "Free Shipping",
      desc: state.language === "ar" ? "للطلبات فوق 500 ج.م" : "Orders over 500 EGP",
    },
    {
      icon: Shield,
      title: state.language === "ar" ? "ضمان سنة" : "1 Year Warranty",
      desc: state.language === "ar" ? "ضمان شامل" : "Full coverage",
    },
    {
      icon: RotateCcw,
      title: state.language === "ar" ? "إرجاع سهل" : "Easy Returns",
      desc: state.language === "ar" ? "خلال 14 يوم" : "Within 14 days",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-secondary/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              {t("home")}
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-foreground">
              {t("products")}
            </Link>
            <span>/</span>
            <span className="text-foreground">{name}</span>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary" style={{ position: 'relative' }}>
              <Image
                src={product.image}
                alt={name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {/* Badges */}
              <div className="absolute start-4 top-4 flex flex-col gap-2">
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
                  <Badge variant="destructive">-{discount}%</Badge>
                )}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{name}</h1>

              {/* Rating */}
              <div className="mt-3 flex items-center gap-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-muted text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} {t("reviews")})
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-foreground">
                {product.price} {currency}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  {product.originalPrice} {currency}
                </span>
              )}
              {discount > 0 && (
                <Badge variant="destructive" className="text-sm">
                  {state.language === "ar" ? `وفر ${discount}%` : `Save ${discount}%`}
                </Badge>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="mb-2 font-semibold text-foreground">{t("description")}</h3>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <>
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="text-sm text-green-600">{t("inStock")}</span>
                </>
              ) : (
                <>
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="text-sm text-red-600">{t("outOfStock")}</span>
                </>
              )}
            </div>

            {/* Quantity Selector */}
            <div>
              <h3 className="mb-3 font-semibold text-foreground">{t("quantity")}</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-lg border border-border">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={decrementQuantity}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button variant="ghost" size="icon" onClick={incrementQuantity}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                size="lg"
                className="flex-1 gap-2"
                onClick={handleAddToCart}
                disabled={!product.inStock || addedToCart}
              >
                {addedToCart ? (
                  <>
                    <Check className="h-5 w-5" />
                    {state.language === "ar" ? "تمت الإضافة" : "Added"}
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" />
                    {t("addToCart")}
                  </>
                )}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className={`shrink-0 ${inWishlist ? "border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-950" : ""}`}
                onClick={handleToggleWishlist}
              >
                <Heart className={`h-5 w-5 ${inWishlist ? "fill-current" : ""}`} />
              </Button>
              <Button size="lg" variant="outline" className="shrink-0">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid gap-4 rounded-lg border border-border bg-secondary/30 p-4 sm:grid-cols-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background">
                    <feature.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {feature.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-8 text-2xl font-bold text-foreground">
              {t("relatedProducts")}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
