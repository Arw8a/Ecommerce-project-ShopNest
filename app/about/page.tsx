"use client";

import Image from "next/image";
import { useStore } from "@/lib/store-context";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Users, Award, TrendingUp } from "lucide-react";

export default function AboutPage() {
  const { t, state } = useStore();

  const stats = [
    {
      value: "10K+",
      label: state.language === "ar" ? "عميل سعيد" : "Happy Customers",
    },
    {
      value: "500+",
      label: state.language === "ar" ? "منتج متنوع" : "Products",
    },
    {
      value: "50+",
      label: state.language === "ar" ? "علامة تجارية" : "Brands",
    },
    {
      value: "99%",
      label: state.language === "ar" ? "رضا العملاء" : "Satisfaction",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: state.language === "ar" ? "الجودة أولاً" : "Quality First",
      description:
        state.language === "ar"
          ? "نختار منتجاتنا بعناية فائقة لضمان أعلى مستويات الجودة"
          : "We carefully select our products to ensure the highest quality standards",
    },
    {
      icon: Users,
      title: state.language === "ar" ? "خدمة متميزة" : "Excellent Service",
      description:
        state.language === "ar"
          ? "فريقنا متاح على مدار الساعة لمساعدتك وتقديم أفضل تجربة"
          : "Our team is available 24/7 to help you and provide the best experience",
    },
    {
      icon: Award,
      title: state.language === "ar" ? "ضمان الأصالة" : "Authenticity Guaranteed",
      description:
        state.language === "ar"
          ? "جميع منتجاتنا أصلية 100% مع ضمان شامل"
          : "All our products are 100% authentic with comprehensive warranty",
    },
    {
      icon: TrendingUp,
      title: state.language === "ar" ? "أسعار تنافسية" : "Competitive Prices",
      description:
        state.language === "ar"
          ? "نقدم أفضل الأسعار في السوق مع عروض وخصومات مستمرة"
          : "We offer the best market prices with ongoing offers and discounts",
    },
  ];

  const team = [
    {
      name: state.language === "ar" ? "محمد الأحمد" : "Mohammed Al-Ahmad",
      role: state.language === "ar" ? "المؤسس والرئيس التنفيذي" : "Founder & CEO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    },
    {
      name: state.language === "ar" ? "سارة العمري" : "Sara Al-Omari",
      role: state.language === "ar" ? "مديرة التسويق" : "Marketing Director",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
    },
    {
      name: state.language === "ar" ? "خالد الفهد" : "Khalid Al-Fahad",
      role: state.language === "ar" ? "مدير العمليات" : "Operations Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
    },
    {
      name: state.language === "ar" ? "نورة السالم" : "Noura Al-Salem",
      role: state.language === "ar" ? "خدمة العملاء" : "Customer Service",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-secondary to-background py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground md:text-5xl">
            {t("aboutTitle")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t("aboutSubtitle")}
          </p>
        </div>
      </div>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
                alt="Our Story"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Target className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-bold text-foreground">{t("ourStory")}</h2>
              </div>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  {state.language === "ar"
                    ? "تأسس متجر سوق في عام 2020 بهدف تقديم تجربة تسوق إلكترونية استثنائية للعملاء في المنطقة العربية. بدأنا برؤية واضحة: توفير منتجات عالية الجودة بأسعار منافسة مع خدمة عملاء لا مثيل لها."
                    : "Souq store was founded in 2020 with the goal of providing an exceptional online shopping experience for customers in the Arab region. We started with a clear vision: providing high-quality products at competitive prices with unmatched customer service."}
                </p>
                <p>
                  {state.language === "ar"
                    ? "على مر السنين، نمينا لنصبح واحدة من أبرز المتاجر الإلكترونية في المنطقة، حيث نخدم آلاف العملاء يومياً ونقدم مجموعة متنوعة من المنتجات من أفضل العلامات التجارية العالمية."
                    : "Over the years, we have grown to become one of the leading online stores in the region, serving thousands of customers daily and offering a diverse range of products from the best global brands."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl font-bold text-primary-foreground md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-primary-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-border/50">
              <CardContent className="p-8">
                <div className="mb-4 flex items-center gap-2">
                  <Target className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl font-bold text-foreground">{t("ourMission")}</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {state.language === "ar"
                    ? "مهمتنا هي تمكين العملاء من الوصول إلى أفضل المنتجات بأسهل الطرق وأفضل الأسعار، مع الحفاظ على أعلى معايير الجودة والخدمة. نسعى لأن نكون الخيار الأول للتسوق الإلكتروني في المنطقة العربية."
                    : "Our mission is to enable customers to access the best products in the easiest ways and best prices, while maintaining the highest standards of quality and service. We strive to be the first choice for online shopping in the Arab region."}
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-8">
                <div className="mb-4 flex items-center gap-2">
                  <Eye className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl font-bold text-foreground">{t("ourVision")}</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {state.language === "ar"
                    ? "رؤيتنا هي أن نصبح المنصة الرائدة للتجارة الإلكترونية في الشرق الأوسط، من خلال الابتكار المستمر وتقديم تجربة تسوق لا مثيل لها تلبي احتياجات وتطلعات عملائنا."
                    : "Our vision is to become the leading e-commerce platform in the Middle East, through continuous innovation and providing an unmatched shopping experience that meets the needs and aspirations of our customers."}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground">
              {state.language === "ar" ? "قيمنا" : "Our Values"}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
              {state.language === "ar"
                ? "المبادئ التي نلتزم بها في كل ما نقوم به"
                : "The principles we adhere to in everything we do"}
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} className="border-border/50 text-center">
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                    <value.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground">{t("ourTeam")}</h2>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
              {state.language === "ar"
                ? "تعرف على الفريق الذي يجعل هذا ممكناً"
                : "Meet the team that makes this possible"}
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative mx-auto mb-4 h-40 w-40 overflow-hidden rounded-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
