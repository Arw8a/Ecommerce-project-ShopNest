export interface Product {
  id: string;
  name: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  featured?: boolean;
  newArrival?: boolean;
}

export interface Category {
  id: string;
  name: {
    ar: string;
    en: string;
  };
  image: string;
  count: number;
}

export const categories: Category[] = [
  {
    id: "electronics",
    name: { ar: "الإلكترونيات", en: "Electronics" },
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop",
    count: 156,
  },
  {
    id: "fashion",
    name: { ar: "الأزياء", en: "Fashion" },
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop",
    count: 243,
  },
  {
    id: "home",
    name: { ar: "المنزل والحديقة", en: "Home & Garden" },
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=400&fit=crop",
    count: 89,
  },
  {
    id: "sports",
    name: { ar: "الرياضة", en: "Sports" },
    image: "https://images.unsplash.com/photo-1461896836934- voices?w=400&h=400&fit=crop",
    count: 67,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: { ar: "سماعات لاسلكية برو", en: "Wireless Pro Headphones" },
    description: {
      ar: "سماعات لاسلكية عالية الجودة مع إلغاء الضوضاء النشط وعمر بطارية يصل إلى 30 ساعة",
      en: "High-quality wireless headphones with active noise cancellation and up to 30 hours battery life",
    },
    price: 299,
    originalPrice: 399,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    category: "electronics",
    rating: 4.8,
    reviews: 234,
    inStock: true,
    featured: true,
  },
  {
    id: "2",
    name: { ar: "ساعة ذكية إليجانت", en: "Elegant Smart Watch" },
    description: {
      ar: "ساعة ذكية أنيقة مع مراقبة الصحة ومقاومة للماء",
      en: "Elegant smartwatch with health monitoring and water resistance",
    },
    price: 199,
    originalPrice: 249,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    category: "electronics",
    rating: 4.6,
    reviews: 189,
    inStock: true,
    featured: true,
  },
  {
    id: "3",
    name: { ar: "حقيبة جلدية فاخرة", en: "Luxury Leather Bag" },
    description: {
      ar: "حقيبة جلدية أصلية مصنوعة يدوياً بتصميم كلاسيكي",
      en: "Handcrafted genuine leather bag with classic design",
    },
    price: 450,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop",
    category: "fashion",
    rating: 4.9,
    reviews: 156,
    inStock: true,
    featured: true,
  },
  {
    id: "4",
    name: { ar: "نظارات شمسية عصرية", en: "Modern Sunglasses" },
    description: {
      ar: "نظارات شمسية بتصميم عصري مع حماية UV400",
      en: "Modern design sunglasses with UV400 protection",
    },
    price: 89,
    originalPrice: 120,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
    category: "fashion",
    rating: 4.5,
    reviews: 98,
    inStock: true,
    newArrival: true,
  },
  {
    id: "5",
    name: { ar: "كاميرا احترافية", en: "Professional Camera" },
    description: {
      ar: "كاميرا رقمية احترافية مع عدسة 50 ميجابكسل",
      en: "Professional digital camera with 50MP lens",
    },
    price: 1299,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=600&fit=crop",
    category: "electronics",
    rating: 4.9,
    reviews: 312,
    inStock: true,
    featured: true,
  },
  {
    id: "6",
    name: { ar: "حذاء رياضي مريح", en: "Comfortable Sneakers" },
    description: {
      ar: "حذاء رياضي خفيف الوزن مع نعل مبطن للراحة القصوى",
      en: "Lightweight sneakers with cushioned sole for maximum comfort",
    },
    price: 129,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    category: "fashion",
    rating: 4.7,
    reviews: 445,
    inStock: true,
    newArrival: true,
  },
  {
    id: "7",
    name: { ar: "مصباح طاولة ذكي", en: "Smart Table Lamp" },
    description: {
      ar: "مصباح LED ذكي مع تحكم صوتي وإعدادات ألوان متعددة",
      en: "Smart LED lamp with voice control and multiple color settings",
    },
    price: 79,
    originalPrice: 99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=600&fit=crop",
    category: "home",
    rating: 4.4,
    reviews: 167,
    inStock: true,
  },
  {
    id: "8",
    name: { ar: "سماعات أذن لاسلكية", en: "Wireless Earbuds" },
    description: {
      ar: "سماعات أذن لاسلكية مع صوت عالي الدقة وعزل للضوضاء",
      en: "Wireless earbuds with high-fidelity sound and noise isolation",
    },
    price: 149,
    originalPrice: 179,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop",
    category: "electronics",
    rating: 4.6,
    reviews: 289,
    inStock: true,
  },
  {
    id: "9",
    name: { ar: "محفظة جلدية أنيقة", en: "Elegant Leather Wallet" },
    description: {
      ar: "محفظة جلدية أصلية بتصميم بسيط وأنيق مع حماية RFID",
      en: "Genuine leather wallet with minimalist design and RFID protection",
    },
    price: 59,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop",
    category: "fashion",
    rating: 4.8,
    reviews: 203,
    inStock: true,
  },
  {
    id: "10",
    name: { ar: "زجاجة مياه ذكية", en: "Smart Water Bottle" },
    description: {
      ar: "زجاجة مياه ذكية مع تتبع شرب المياه ومؤشر درجة الحرارة",
      en: "Smart water bottle with hydration tracking and temperature indicator",
    },
    price: 45,
    originalPrice: 60,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop",
    category: "sports",
    rating: 4.3,
    reviews: 124,
    inStock: true,
    newArrival: true,
  },
  {
    id: "11",
    name: { ar: "لوحة مفاتيح ميكانيكية", en: "Mechanical Keyboard" },
    description: {
      ar: "لوحة مفاتيح ميكانيكية RGB للألعاب والعمل الاحترافي",
      en: "RGB mechanical keyboard for gaming and professional work",
    },
    price: 159,
    originalPrice: 199,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&h=600&fit=crop",
    category: "electronics",
    rating: 4.7,
    reviews: 356,
    inStock: true,
  },
  {
    id: "12",
    name: { ar: "وسادة نوم مريحة", en: "Comfort Sleep Pillow" },
    description: {
      ar: "وسادة نوم طبية مع رغوة الذاكرة لدعم الرقبة",
      en: "Memory foam pillow with neck support for better sleep",
    },
    price: 69,
    image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&h=600&fit=crop",
    category: "home",
    rating: 4.5,
    reviews: 178,
    inStock: true,
  },
];

export const translations = {
  ar: {
    // Navigation
    home: "الرئيسية",
    products: "المنتجات",
    about: "من نحن",
    contact: "تواصل معنا",
    cart: "السلة",
    search: "بحث...",
    searchProducts: "ابحث عن منتجات...",
    
    // Hero
    heroTitle: "اكتشف أفضل المنتجات",
    heroSubtitle: "تسوق أحدث صيحات الموضة والإلكترونيات بأسعار منافسة",
    shopNow: "تسوق الآن",
    viewCollection: "شاهد المجموعة",
    
    // Products
    featuredProducts: "منتجات مميزة",
    newArrivals: "وصل حديثاً",
    allProducts: "جميع المنتجات",
    categories: "الفئات",
    addToCart: "أضف للسلة",
    viewDetails: "عرض التفاصيل",
    inStock: "متوفر",
    outOfStock: "غير متوفر",
    reviews: "تقييم",
    filterByCategory: "تصفية حسب الفئة",
    all: "الكل",
    sortBy: "ترتيب حسب",
    priceLowHigh: "السعر: من الأقل للأعلى",
    priceHighLow: "السعر: من الأعلى للأقل",
    rating: "التقييم",
    newest: "الأحدث",
    
    // Product Details
    productDetails: "تفاصيل المنتج",
    description: "الوصف",
    quantity: "الكمية",
    relatedProducts: "منتجات ذات صلة",
    
    // Cart
    shoppingCart: "سلة التسوق",
    cartEmpty: "سلة التسوق فارغة",
    cartEmptyDesc: "لم تقم بإضافة أي منتجات بعد",
    continueShopping: "متابعة التسوق",
    subtotal: "المجموع الفرعي",
    shipping: "الشحن",
    freeShipping: "مجاني",
    total: "الإجمالي",
    checkout: "إتمام الشراء",
    remove: "حذف",
    updateCart: "تحديث السلة",
    
    // Checkout
    checkoutTitle: "إتمام الطلب",
    customerInfo: "معلومات العميل",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    shippingAddress: "عنوان الشحن",
    address: "العنوان",
    city: "المدينة",
    country: "الدولة",
    postalCode: "الرمز البريدي",
    paymentMethod: "طريقة الدفع",
    cashOnDelivery: "الدفع عند الاستلام",
    creditCard: "بطاقة ائتمان",
    placeOrder: "تأكيد الطلب",
    orderSuccess: "تم تأكيد طلبك بنجاح!",
    orderNumber: "رقم الطلب",
    thankYou: "شكراً لتسوقك معنا",
    
    // About
    aboutTitle: "من نحن",
    aboutSubtitle: "قصتنا ورسالتنا",
    ourStory: "قصتنا",
    ourMission: "رسالتنا",
    ourVision: "رؤيتنا",
    ourTeam: "فريقنا",
    
    // Contact
    contactTitle: "تواصل معنا",
    contactSubtitle: "نحن هنا لمساعدتك",
    sendMessage: "إرسال رسالة",
    name: "الاسم",
    message: "الرسالة",
    send: "إرسال",
    messageSent: "تم إرسال رسالتك بنجاح!",
    
    // Footer
    footerDesc: "متجرك الإلكتروني الموثوق لأفضل المنتجات بأفضل الأسعار",
    quickLinks: "روابط سريعة",
    customerService: "خدمة العملاء",
    privacyPolicy: "سياسة الخصوصية",
    termsConditions: "الشروط والأحكام",
    returnPolicy: "سياسة الإرجاع",
    faq: "الأسئلة الشائعة",
    followUs: "تابعنا",
    newsletter: "النشرة الإخبارية",
    newsletterDesc: "اشترك للحصول على آخر العروض والتحديثات",
    subscribe: "اشتراك",
    enterEmail: "أدخل بريدك الإلكتروني",
    allRightsReserved: "جميع الحقوق ��حفوظة",
    
    // Common
    currency: "ج.م",
    language: "اللغة",
    darkMode: "الوضع الليلي",
    lightMode: "الوضع النهاري",
    
    // Wishlist
    wishlist: "المفضلة",
    wishlistEmpty: "قائمة المفضلة فارغة",
    wishlistEmptyDesc: "لم تقم بإضافة أي منتجات للمفضلة بعد",
    addToWishlist: "أضف للمفضلة",
    removeFromWishlist: "إزالة من المفضلة",
    inWishlist: "في المفضلة",
  },
  en: {
    // Navigation
    home: "Home",
    products: "Products",
    about: "About",
    contact: "Contact",
    cart: "Cart",
    search: "Search...",
    searchProducts: "Search products...",
    
    // Hero
    heroTitle: "Discover the Best Products",
    heroSubtitle: "Shop the latest trends in fashion and electronics at competitive prices",
    shopNow: "Shop Now",
    viewCollection: "View Collection",
    
    // Products
    featuredProducts: "Featured Products",
    newArrivals: "New Arrivals",
    allProducts: "All Products",
    categories: "Categories",
    addToCart: "Add to Cart",
    viewDetails: "View Details",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    reviews: "reviews",
    filterByCategory: "Filter by Category",
    all: "All",
    sortBy: "Sort by",
    priceLowHigh: "Price: Low to High",
    priceHighLow: "Price: High to Low",
    rating: "Rating",
    newest: "Newest",
    
    // Product Details
    productDetails: "Product Details",
    description: "Description",
    quantity: "Quantity",
    relatedProducts: "Related Products",
    
    // Cart
    shoppingCart: "Shopping Cart",
    cartEmpty: "Your cart is empty",
    cartEmptyDesc: "You haven't added any products yet",
    continueShopping: "Continue Shopping",
    subtotal: "Subtotal",
    shipping: "Shipping",
    freeShipping: "Free",
    total: "Total",
    checkout: "Checkout",
    remove: "Remove",
    updateCart: "Update Cart",
    
    // Checkout
    checkoutTitle: "Checkout",
    customerInfo: "Customer Information",
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email",
    phone: "Phone",
    shippingAddress: "Shipping Address",
    address: "Address",
    city: "City",
    country: "Country",
    postalCode: "Postal Code",
    paymentMethod: "Payment Method",
    cashOnDelivery: "Cash on Delivery",
    creditCard: "Credit Card",
    placeOrder: "Place Order",
    orderSuccess: "Your order has been placed successfully!",
    orderNumber: "Order Number",
    thankYou: "Thank you for shopping with us",
    
    // About
    aboutTitle: "About Us",
    aboutSubtitle: "Our Story and Mission",
    ourStory: "Our Story",
    ourMission: "Our Mission",
    ourVision: "Our Vision",
    ourTeam: "Our Team",
    
    // Contact
    contactTitle: "Contact Us",
    contactSubtitle: "We're here to help",
    sendMessage: "Send Message",
    name: "Name",
    message: "Message",
    send: "Send",
    messageSent: "Your message has been sent successfully!",
    
    // Footer
    footerDesc: "Your trusted online store for the best products at the best prices",
    quickLinks: "Quick Links",
    customerService: "Customer Service",
    privacyPolicy: "Privacy Policy",
    termsConditions: "Terms & Conditions",
    returnPolicy: "Return Policy",
    faq: "FAQ",
    followUs: "Follow Us",
    newsletter: "Newsletter",
    newsletterDesc: "Subscribe to get the latest offers and updates",
    subscribe: "Subscribe",
    enterEmail: "Enter your email",
    allRightsReserved: "All Rights Reserved",
    
    // Common
    currency: "EGP",
    language: "Language",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    
    // Wishlist
    wishlist: "Wishlist",
    wishlistEmpty: "Your wishlist is empty",
    wishlistEmptyDesc: "You haven't added any products to your wishlist yet",
    addToWishlist: "Add to Wishlist",
    removeFromWishlist: "Remove from Wishlist",
    inWishlist: "In Wishlist",
  },
};
