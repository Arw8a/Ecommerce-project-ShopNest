"use client";

import { Hero } from "@/components/hero";
import { Categories } from "@/components/categories";
import { FeaturedProducts } from "@/components/featured-products";
import { useStore } from "@/lib/store-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Quote, Star } from "lucide-react";

function Testimonials() {
  const { state } = useStore();

  const testimonials = [
    {
      name: state.language === "ar" ? "أحمد محمد" : "Ahmed Mohammed",
      role: state.language === "ar" ? "عميل مميز" : "Premium Customer",
      content:
        state.language === "ar"
          ? "تجربة تسوق رائعة! المنتجات عالية الجودة والتوصيل سريع جداً. أنصح بشدة بهذا المتجر."
          : "Amazing shopping experience! High-quality products and very fast delivery. Highly recommend this store.",
      rating: 5,
    },
    {
      name: state.language === "ar" ? "سارة العلي" : "Sara Al-Ali",
      role: state.language === "ar" ? "مصممة أزياء" : "Fashion Designer",
      content:
        state.language === "ar"
          ? "أفضل متجر للأزياء والإكسسوارات. الأسعار مناسبة والجودة ممتازة. شكراً لكم!"
          : "Best store for fashion and accessories. Reasonable prices and excellent quality. Thank you!",
      rating: 5,
    },
    {
      name: state.language === "ar" ? "خالد الفهد" : "Khalid Al-Fahad",
      role: state.language === "ar" ? "مهندس برمجيات" : "Software Engineer",
      content:
        state.language === "ar"
          ? "منتجات إلكترونية أصلية بأسعار منافسة. خدمة العملاء ممتازة ومتعاونون جداً."
          : "Authentic electronics at competitive prices. Excellent customer service and very helpful.",
      rating: 5,
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-foreground">
            {state.language === "ar" ? "آراء عملائنا" : "Customer Reviews"}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {state.language === "ar"
              ? "ماذا يقول عملاؤنا عنا"
              : "What our customers say about us"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg"
            >
              <Quote className="mb-4 h-8 w-8 text-accent" />
              <p className="mb-4 text-muted-foreground leading-relaxed">
                {testimonial.content}
              </p>
              <div className="mb-3 flex">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterBanner() {
  const { t, state } = useStore();

  return (
    <section className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground">
            {state.language === "ar"
              ? "اشترك في نشرتنا الإخبارية"
              : "Subscribe to Our Newsletter"}
          </h2>
          <p className="mb-8 text-primary-foreground/80">
            {state.language === "ar"
              ? "احصل على أحدث العروض والتخفيضات مباشرة في بريدك الإلكتروني"
              : "Get the latest offers and discounts directly in your inbox"}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Input
              type="email"
              placeholder={t("enterEmail")}
              className="bg-primary-foreground text-foreground sm:w-80"
            />
            <Button variant="secondary" size="lg">
              {t("subscribe")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Testimonials />
      <NewsletterBanner />
    </>
  );
}
