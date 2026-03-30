"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/lib/store-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
} from "lucide-react";

export default function CartPage() {
  const { state, dispatch, t, cartTotal, cartCount } = useStore();
  const Arrow = state.language === "ar" ? ArrowLeft : ArrowRight;

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id, quantity },
    });
  };

  const removeItem = (id: string) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  };

  const shipping = cartTotal >= 200 ? 0 : 25;
  const total = cartTotal + shipping;

  if (state.cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-foreground">
            {t("cartEmpty")}
          </h2>
          <p className="mb-6 text-muted-foreground">{t("cartEmptyDesc")}</p>
          <Link href="/products">
            <Button size="lg" className="gap-2">
              {t("continueShopping")}
              <Arrow className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="border-b border-border bg-secondary/30 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <ShoppingCart className="h-8 w-8" />
            {t("shoppingCart")}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {state.language === "ar"
              ? `لديك ${cartCount} منتج في سلتك`
              : `You have ${cartCount} items in your cart`}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-0">
                {state.cart.map((item, index) => (
                  <div key={item.id}>
                    <div className="flex gap-4 p-4 sm:p-6">
                      {/* Product Image */}
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary sm:h-32 sm:w-32" style={{ position: 'relative' }}>
                        <Image
                          src={item.image}
                          alt={item.name[state.language]}
                          fill
                          className="object-cover"
                          sizes="128px"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <Link
                            href={`/products/${item.id}`}
                            className="font-semibold text-foreground hover:text-accent transition-colors"
                          >
                            {item.name[state.language]}
                          </Link>
                          <p className="mt-1 text-lg font-bold text-foreground">
                            {item.price} {t("currency")}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          {/* Quantity Controls */}
                          <div className="flex items-center rounded-lg border border-border">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-10 text-center font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>

                          {/* Subtotal & Remove */}
                          <div className="flex items-center gap-4">
                            <span className="font-semibold text-foreground">
                              {item.price * item.quantity} {t("currency")}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:bg-destructive/10"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                    {index < state.cart.length - 1 && <Separator />}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Continue Shopping */}
            <div className="mt-6">
              <Link href="/products">
                <Button variant="outline" className="gap-2">
                  {state.language === "ar" ? (
                    <>
                      <ArrowRight className="h-4 w-4" />
                      {t("continueShopping")}
                    </>
                  ) : (
                    <>
                      <ArrowLeft className="h-4 w-4" />
                      {t("continueShopping")}
                    </>
                  )}
                </Button>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>
                  {state.language === "ar" ? "ملخص الطلب" : "Order Summary"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("subtotal")}</span>
                  <span className="font-medium">
                    {cartTotal} {t("currency")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("shipping")}</span>
                  <span className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-green-600">{t("freeShipping")}</span>
                    ) : (
                      `${shipping} ${t("currency")}`
                    )}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-muted-foreground">
                    {state.language === "ar"
                      ? `أضف ${200 - cartTotal} ر.س للحصول على شحن مجاني`
                      : `Add ${200 - cartTotal} SAR for free shipping`}
                  </p>
                )}
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>{t("total")}</span>
                  <span>
                    {total} {t("currency")}
                  </span>
                </div>

                <Link href="/checkout" className="block">
                  <Button size="lg" className="w-full gap-2">
                    {t("checkout")}
                    <Arrow className="h-4 w-4" />
                  </Button>
                </Link>

                {/* Trust Badges */}
                <div className="mt-4 flex items-center justify-center gap-4 pt-4">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png"
                    alt="Visa"
                    className="h-6 object-contain opacity-60 grayscale"
                  />
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png"
                    alt="Mastercard"
                    className="h-6 object-contain opacity-60 grayscale"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
