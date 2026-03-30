"use client";

import Link from "next/link";
import { useStore } from "@/lib/store-context";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Truck, Shield, Headphones, CreditCard } from "lucide-react";

export function Hero() {
  const { t, state } = useStore();
  const Arrow = state.language === "ar" ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: Truck,
      title: state.language === "ar" ? "شحن مجاني" : "Free Shipping",
      desc: state.language === "ar" ? "للطلبات فوق 200 ر.س" : "Orders over 200 SAR",
    },
    {
      icon: Shield,
      title: state.language === "ar" ? "ضمان الجودة" : "Quality Guarantee",
      desc: state.language === "ar" ? "منتجات أصلية 100%" : "100% Authentic Products",
    },
    {
      icon: Headphones,
      title: state.language === "ar" ? "دعم 24/7" : "24/7 Support",
      desc: state.language === "ar" ? "نحن هنا لمساعدتك" : "We're here to help",
    },
    {
      icon: CreditCard,
      title: state.language === "ar" ? "دفع آمن" : "Secure Payment",
      desc: state.language === "ar" ? "معاملات مشفرة" : "Encrypted transactions",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Main Hero */}
      <div className="relative bg-gradient-to-b from-secondary to-background">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Content */}
            <div className="flex flex-col justify-center animate-fade-in">
              <span className="mb-4 inline-block w-fit rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
                {state.language === "ar" ? "مرحباً بك في متجرنا" : "Welcome to our store"}
              </span>
              <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
                {t("heroTitle")}
              </h1>
              <p className="mb-8 max-w-lg text-lg text-muted-foreground leading-relaxed">
                {t("heroSubtitle")}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products">
                  <Button size="lg" className="btn-hover gap-2">
                    {t("shopNow")}
                    <Arrow className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/products?featured=true">
                  <Button size="lg" variant="outline" className="btn-hover">
                    {t("viewCollection")}
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 flex gap-8">
                <div>
                  <p className="text-3xl font-bold text-foreground">10K+</p>
                  <p className="text-sm text-muted-foreground">
                    {state.language === "ar" ? "عميل سعيد" : "Happy Customers"}
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">500+</p>
                  <p className="text-sm text-muted-foreground">
                    {state.language === "ar" ? "منتج متنوع" : "Products"}
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">99%</p>
                  <p className="text-sm text-muted-foreground">
                    {state.language === "ar" ? "رضا العملاء" : "Satisfaction"}
                  </p>
                </div>
              </div>
            </div>

            {/* Image Grid */}
            <div className="relative hidden lg:block animate-slide-up">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop"
                      alt="Headphones"
                      className="h-60 w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop"
                      alt="Watch"
                      className="h-40 w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop"
                      alt="Bag"
                      className="h-40 w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop"
                      alt="Shoes"
                      className="h-60 w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Bar */}
      <div className="border-y border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4 py-6 md:grid-cols-4 md:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary">
                  <feature.icon className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{feature.title}</p>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
