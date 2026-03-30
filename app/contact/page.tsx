"use client";

import { useState } from "react";
import { useStore } from "@/lib/store-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  Headphones,
  HelpCircle,
} from "lucide-react";

export default function ContactPage() {
  const { t, state } = useStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: state.language === "ar" ? "البريد الإلكتروني" : "Email",
      value: "support@souq.com",
      link: "mailto:support@souq.com",
    },
    {
      icon: Phone,
      title: state.language === "ar" ? "الهاتف" : "Phone",
      value: "+20 88 123 4567",
      link: "tel:+20881234567",
    },
    {
      icon: MapPin,
      title: state.language === "ar" ? "العنوان" : "Address",
      value:
        state.language === "ar"
          ? "أسيوط، مصر"
          : "Assiut, Egypt",
      link: "#",
    },
    {
      icon: Clock,
      title: state.language === "ar" ? "ساعات العمل" : "Working Hours",
      value:
        state.language === "ar"
          ? "السبت - الخميس: 9 ص - 9 م"
          : "Sat - Thu: 9 AM - 9 PM",
      link: "#",
    },
  ];

  const supportOptions = [
    {
      icon: MessageSquare,
      title: state.language === "ar" ? "الدردشة المباشرة" : "Live Chat",
      description:
        state.language === "ar"
          ? "تحدث مع فريقنا مباشرة"
          : "Chat with our team directly",
    },
    {
      icon: Headphones,
      title: state.language === "ar" ? "الدعم الهاتفي" : "Phone Support",
      description:
        state.language === "ar"
          ? "اتصل بنا على مدار الساعة"
          : "Call us 24/7",
    },
    {
      icon: HelpCircle,
      title: state.language === "ar" ? "مركز المساعدة" : "Help Center",
      description:
        state.language === "ar"
          ? "ابحث في الأسئلة الشائعة"
          : "Browse our FAQ",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-secondary to-background py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground md:text-5xl">
            {t("contactTitle")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t("contactSubtitle")}
          </p>
        </div>
      </div>

      {/* Support Options */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-3">
            {supportOptions.map((option, index) => (
              <Card
                key={index}
                className="border-border/50 text-center transition-shadow hover:shadow-md cursor-pointer"
              >
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                    <option.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">
                    {option.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {option.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>{t("sendMessage")}</CardTitle>
                </CardHeader>
                <CardContent>
                  {isSubmitted && (
                    <div className="mb-6 flex items-center gap-3 rounded-lg bg-green-100 p-4 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>{t("messageSent")}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">{t("name")}</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">{t("email")}</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="phone">{t("phone")}</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          dir="ltr"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">
                          {state.language === "ar" ? "الموضوع" : "Subject"}
                        </Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">{t("message")}</Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full gap-2 sm:w-auto"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                          {state.language === "ar" ? "جاري الإرسال..." : "Sending..."}
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          {t("send")}
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div>
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>
                    {state.language === "ar" ? "معلومات التواصل" : "Contact Information"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.link}
                      className="flex items-start gap-4 transition-colors hover:text-accent"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary">
                        <info.icon className="h-5 w-5 text-foreground" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{info.title}</p>
                        <p className="font-medium text-foreground" dir={info.title === "Phone" || info.title === "الهاتف" ? "ltr" : undefined}>
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ))}

                  {/* Map Placeholder */}
                  <div className="mt-6 aspect-video overflow-hidden rounded-lg bg-secondary">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d221771.03789562527!2d30.950621949999998!3d27.180958099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14450b5a8b5d0b4d%3A0x56c8d7f4b28a6b0!2sAssiut%2C%20Egypt!5e0!3m2!1sen!2sus!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Location Map"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground">
              {state.language === "ar" ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
              {state.language === "ar"
                ? "إجابات على أكثر الأسئلة شيوعاً"
                : "Answers to the most common questions"}
            </p>
          </div>
          <div className="mx-auto max-w-3xl space-y-4">
            {[
              {
                q: state.language === "ar" ? "ما هي سياسة الإرجاع؟" : "What is your return policy?",
                a:
                  state.language === "ar"
                    ? "يمكنك إرجاع المنتجات خلال 14 يوماً من تاريخ الاستلام بشرط أن تكون في حالتها الأصلية."
                    : "You can return products within 14 days of receipt, provided they are in their original condition.",
              },
              {
                q: state.language === "ar" ? "كم تستغرق عملية الشحن؟" : "How long does shipping take?",
                a:
                  state.language === "ar"
                    ? "يتم الشحن خلال 2-5 أيام عمل داخل مصر."
                    : "Shipping takes 2-5 business days within Egypt.",
              },
              {
                q: state.language === "ar" ? "هل يمكنني تتبع طلبي؟" : "Can I track my order?",
                a:
                  state.language === "ar"
                    ? "نعم، سنرسل لك رقم التتبع عبر البريد الإلكتروني بمجرد شحن طلبك."
                    : "Yes, we will send you a tracking number via email once your order is shipped.",
              },
              {
                q: state.language === "ar" ? "ما هي طرق الدفع المتاحة؟" : "What payment methods are available?",
                a:
                  state.language === "ar"
                    ? "نقبل الدفع عند الاستلام، البطاقات الائتمانية (Visa, Mastercard)، و Apple Pay."
                    : "We accept Cash on Delivery, Credit Cards (Visa, Mastercard), and Apple Pay.",
              },
            ].map((faq, index) => (
              <Card key={index} className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="mb-2 font-semibold text-foreground">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
