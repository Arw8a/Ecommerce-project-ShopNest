"use client";

import Link from "next/link";
import { useStore } from "@/lib/store-context";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";

export function FeaturedProducts() {
  const { t, state } = useStore();
  const Arrow = state.language === "ar" ? ArrowLeft : ArrowRight;

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Featured Products */}
        <div className="mb-16">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                {t("featuredProducts")}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {state.language === "ar"
                  ? "منتجات مختارة بعناية لك"
                  : "Handpicked products just for you"}
              </p>
            </div>
            <Link href="/products?featured=true">
              <Button variant="outline" className="hidden gap-2 md:flex">
                {state.language === "ar" ? "عرض الكل" : "View All"}
                <Arrow className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* New Arrivals */}
        <div>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                {t("newArrivals")}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {state.language === "ar"
                  ? "أحدث المنتجات في متجرنا"
                  : "Latest additions to our store"}
              </p>
            </div>
            <Link href="/products?new=true">
              <Button variant="outline" className="hidden gap-2 md:flex">
                {state.language === "ar" ? "عرض الكل" : "View All"}
                <Arrow className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 flex justify-center md:hidden">
          <Link href="/products">
            <Button size="lg" className="gap-2">
              {t("allProducts")}
              <Arrow className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
