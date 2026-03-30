"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/lib/store-context";
import { categories } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ArrowLeft } from "lucide-react";

export function Categories() {
  const { t, state } = useStore();
  const Arrow = state.language === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">{t("categories")}</h2>
            <p className="mt-2 text-muted-foreground">
              {state.language === "ar"
                ? "تصفح منتجاتنا حسب الفئة"
                : "Browse our products by category"}
            </p>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-medium text-accent hover:underline md:flex"
          >
            {state.language === "ar" ? "عرض الكل" : "View All"}
            <Arrow className="h-4 w-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.id}`}>
              <Card className="group overflow-hidden border-border/50 hover:border-border transition-all">
                <CardContent className="p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name[state.language]}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                    <div className="absolute bottom-0 start-0 p-4 text-primary-foreground">
                      <h3 className="text-lg font-semibold">
                        {category.name[state.language]}
                      </h3>
                      <p className="text-sm opacity-80">
                        {category.count} {state.language === "ar" ? "منتج" : "products"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
