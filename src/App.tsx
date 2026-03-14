import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Heart, User, Menu, X, Star, Leaf, 
  Award, Shield, Truck, ArrowRight, Plus, Minus 
} from 'lucide-react';
import { cn } from './utils/cn';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  shortDesc: string;
  ingredients: string[];
  benefits: string[];
  howToUse: string;
  skinType: string;
  rating: number;
  reviews: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Vitamin C Glow Serum",
    price: 1299,
    image: "https://picsum.photos/id/1015/600/600",
    description: "Our signature vitamin C serum brightens skin, reduces dark spots and boosts collagen production. Formulated with 20% L-ascorbic acid and hyaluronic acid.",
    shortDesc: "Brightens & evens skin tone",
    ingredients: ["20% L-Ascorbic Acid", "Hyaluronic Acid", "Vitamin E", "Ferulic Acid"],
    benefits: ["Fades dark spots", "Boosts collagen", "Antioxidant protection"],
    howToUse: "Apply 3-4 drops on clean face every morning. Follow with moisturizer and sunscreen.",
    skinType: "All skin types",
    rating: 4.8,
    reviews: 1243
  },
  {
    id: 2,
    name: "Retinol Renewal Cream",
    price: 1599,
    image: "https://picsum.photos/id/102/600/600",
    description: "Advanced retinol night cream that reduces fine lines and improves skin texture. Encapsulated retinol for gentle yet effective results.",
    shortDesc: "Anti-aging night treatment",
    ingredients: ["0.3% Encapsulated Retinol", "Niacinamide", "Ceramides", "Peptides"],
    benefits: ["Reduces wrinkles", "Improves texture", "Strengthens skin barrier"],
    howToUse: "Apply pea-sized amount on face and neck at night. Use 2-3 times per week initially.",
    skinType: "Normal, Dry, Mature",
    rating: 4.9,
    reviews: 875
  },
  {
    id: 3,
    name: "Barrier Repair Moisturizer",
    price: 999,
    image: "https://picsum.photos/id/106/600/600",
    description: "Intensely hydrating moisturizer that repairs and strengthens the skin barrier with ceramides and natural oils.",
    shortDesc: "Deep hydration & repair",
    ingredients: ["Ceramide Complex", "Squalane", "Shea Butter", "Cholesterol"],
    benefits: ["Repairs skin barrier", "Locks in moisture", "Soothes irritation"],
    howToUse: "Apply generously morning and night after serums.",
    skinType: "All skin types, especially dry and sensitive",
    rating: 4.7,
    reviews: 652
  },
  {
    id: 4,
    name: "Gentle Foaming Cleanser",
    price: 799,
    image: "https://picsum.photos/id/201/600/600",
    description: "pH-balanced foaming cleanser that removes impurities without stripping the skin's natural moisture.",
    shortDesc: "Daily gentle cleanser",
    ingredients: ["Cocamidopropyl Betaine", "Aloe Vera", "Green Tea Extract"],
    benefits: ["Removes makeup & dirt", "Non-drying formula", "Calms inflammation"],
    howToUse: "Massage onto wet face, rinse thoroughly. Use morning and night.",
    skinType: "All skin types",
    rating: 4.6,
    reviews: 943
  },
  {
    id: 5,
    name: "Broad Spectrum SPF 50",
    price: 899,
    image: "https://picsum.photos/id/133/600/600",
    description: "Lightweight sunscreen with broad spectrum protection. Non-greasy formula that doesn't leave white cast.",
    shortDesc: "Daily sun protection",
    ingredients: ["Zinc Oxide", "Titanium Dioxide", "Niacinamide", "Antioxidants"],
    benefits: ["UVA & UVB protection", "No white cast", "Hydrating finish"],
    howToUse: "Apply as the last step in your morning routine. Reapply every 2-3 hours.",
    skinType: "All skin types",
    rating: 4.8,
    reviews: 1321
  },
  {
    id: 6,
    name: "Hyaluronic Acid Hydrator",
    price: 1199,
    image: "https://picsum.photos/id/160/600/600",
    description: "Multi-molecular weight hyaluronic acid serum that provides intense hydration at different skin levels.",
    shortDesc: "Intense hydration booster",
    ingredients: ["Multi-MW Hyaluronic Acid", "Panthenol", "Glycerin"],
    benefits: ["Deep hydration", "Plumps skin", "Reduces fine lines"],
    howToUse: "Apply a few drops before moisturizer. Can be used morning and night.",
    skinType: "All skin types, especially dehydrated",
    rating: 4.9,
    reviews: 784
  }
];

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'products' | 'about' | 'contact'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleBuyNow = (product: Product) => {
    setOrderProduct(product);
    setQuantity(1);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      notes: ''
    });
    setShowOrderModal(true);
    setSelectedProduct(null);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderProduct) return;

    setIsSubmitting(true);

    // Simulate sending email / API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowOrderModal(false);
      setShowSuccessModal(true);
      
      const orderDetails = {
        ...formData,
        product: orderProduct.name,
        quantity,
        price: orderProduct.price * quantity,
        timestamp: new Date().toISOString()
      };
      
      console.log("ORDER DETAILS (would be sent to Gmail):", orderDetails);
      showToast(`Order for ${orderProduct.name} placed successfully! (Demo mode - email would be sent in production)`);
    }, 1200);
  };

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f8f5f2] font-sans">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#e8e0d8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#d4a373] rounded-2xl flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-3xl font-serif tracking-tighter text-[#2c2520]">glaze</div>
                <div className="text-[10px] text-[#8a6f4e] -mt-1">DERMA</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10 text-sm font-medium">
              <button 
                onClick={() => setCurrentView('home')}
                className={cn("hover:text-[#d4a373] transition-colors", currentView === 'home' ? "text-[#d4a373]" : "text-[#4a3f35]")}
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentView('products')}
                className={cn("hover:text-[#d4a373] transition-colors", currentView === 'products' ? "text-[#d4a373]" : "text-[#4a3f35]")}
              >
                Shop
              </button>
              <button 
                onClick={() => setCurrentView('about')}
                className={cn("hover:text-[#d4a373] transition-colors", currentView === 'about' ? "text-[#d4a373]" : "text-[#4a3f35]")}
              >
                About
              </button>
              <button 
                onClick={() => setCurrentView('contact')}
                className={cn("hover:text-[#d4a373] transition-colors", currentView === 'contact' ? "text-[#d4a373]" : "text-[#4a3f35]")}
              >
                Contact
              </button>
            </div>

            <div className="flex items-center gap-6">
              <button className="text-[#4a3f35] hover:text-[#d4a373] transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <button className="text-[#4a3f35] hover:text-[#d4a373] transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 bg-[#d4a373] text-white text-[10px] px-1.5 rounded-full">0</div>
              </button>
              <button className="text-[#4a3f35] hover:text-[#d4a373] transition-colors">
                <User className="w-5 h-5" />
              </button>
              
              {/* Mobile menu button */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-[#4a3f35]"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t"
            >
              <div className="px-6 py-8 flex flex-col gap-6 text-lg">
                {(['home', 'products', 'about', 'contact'] as const).map(view => (
                  <button 
                    key={view}
                    onClick={() => {
                      setCurrentView(view);
                      setIsMobileMenuOpen(false);
                    }}
                    className={cn(
                      "text-left py-2 border-b border-[#f0e9df]",
                      currentView === view ? "text-[#d4a373]" : ""
                    )}
                  >
                    {view.charAt(0).toUpperCase() + view.slice(1)}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence mode="wait">
        {/* HOME VIEW */}
        {currentView === 'home' && (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* HERO */}
            <div className="relative h-screen flex items-center bg-[#2c2520] overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://picsum.photos/id/1016/2000/1200')] bg-cover bg-center opacity-40"></div>
              
              <div className="relative max-w-5xl mx-auto px-6 text-center text-white z-10">
                <motion.div 
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md rounded-3xl text-sm tracking-[2px] mb-8">
                    DERMATOLOGIST FORMULATED
                  </div>
                  
                  <h1 className="text-7xl md:text-[92px] font-serif leading-none tracking-tighter mb-6">
                    RADIANCE<br />BEGINS HERE
                  </h1>
                  
                  <p className="max-w-md mx-auto text-xl text-white/80 mb-10">
                    Science-driven skincare for visible results. 
                    Premium ingredients. Proven formulas.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                      onClick={() => setCurrentView('products')}
                      className="group bg-white text-[#2c2520] px-10 py-5 rounded-2xl flex items-center justify-center gap-3 font-medium hover:bg-[#d4a373] hover:text-white transition-all active:scale-[0.985]"
                    >
                      SHOP COLLECTION
                      <ArrowRight className="group-hover:translate-x-1 transition" />
                    </button>
                    
                    <button 
                      onClick={() => scrollToSection('benefits')}
                      className="border border-white/70 px-8 py-5 rounded-2xl hover:bg-white/10 transition-all"
                    >
                      LEARN MORE
                    </button>
                  </div>
                </motion.div>
              </div>

              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="text-xs tracking-widest opacity-60 mb-3">SCROLL TO EXPLORE</div>
                <motion.div 
                  animate={{ y: [0, 12, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <ArrowRight className="rotate-90 w-6 h-6" />
                </motion.div>
              </div>
            </div>

            {/* TRUST BAR */}
            <div className="bg-white py-5 border-b">
              <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-x-12 gap-y-4 text-sm text-[#6b5d4a]">
                <div className="flex items-center gap-3">
                  <Shield className="w-4 h-4" /> DERMATOLOGIST TESTED
                </div>
                <div className="flex items-center gap-3">
                  <Leaf className="w-4 h-4" /> CLEAN INGREDIENTS
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-4 h-4" /> CRUELTY FREE
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="w-4 h-4" /> FREE SHIPPING ON ORDERS OVER ₹2000
                </div>
              </div>
            </div>

            {/* FEATURED PRODUCTS */}
            <div className="max-w-7xl mx-auto px-6 py-20">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <div className="uppercase tracking-[3px] text-xs text-[#a38a64]">BEST SELLERS</div>
                  <h2 className="text-5xl font-serif tracking-tighter text-[#2c2520]">Featured Collection</h2>
                </div>
                <button 
                  onClick={() => setCurrentView('products')}
                  className="hidden md:flex items-center gap-2 text-sm group"
                >
                  VIEW ALL 
                  <div className="w-8 h-px bg-[#d4a373] group-hover:w-12 transition-all"></div>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredProducts.map((product, index) => (
                  <motion.div 
                    key={product.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    onClick={() => setSelectedProduct(product)}
                    className="group bg-white rounded-3xl overflow-hidden cursor-pointer border border-transparent hover:border-[#e8e0d8] transition-all hover:-translate-y-2"
                  >
                    <div className="relative h-80 overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute top-5 right-5 bg-white px-4 py-1 rounded-3xl text-xs font-medium shadow">
                        ₹{product.price}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium text-lg leading-none mb-1">{product.name}</div>
                          <div className="text-[#8a6f4e] text-sm">{product.shortDesc}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1 mt-4 text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                        <span className="text-xs text-[#8a6f4e] ml-2">({product.reviews})</span>
                      </div>
                      
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleBuyNow(product); }}
                        className="mt-6 w-full bg-[#2c2520] hover:bg-black text-white py-4 text-sm rounded-2xl flex items-center justify-center gap-2 transition-colors"
                      >
                        BUY NOW
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* BENEFITS SECTION */}
            <div id="benefits" className="bg-[#2c2520] py-20 text-white">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-12 gap-16 items-center">
                  <div className="md:col-span-5">
                    <div className="sticky top-28">
                      <div className="uppercase text-[#d4a373] tracking-widest text-sm">WHY GLAZEDERMA</div>
                      <h2 className="text-6xl font-serif leading-none tracking-tighter mt-3">Skincare that actually works</h2>
                      <p className="mt-8 text-lg text-white/70 max-w-sm">We combine dermatological research with nature's best ingredients.</p>
                    </div>
                  </div>
                  
                  <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                      { icon: <Shield className="w-8 h-8" />, title: "DERMATOLOGIST APPROVED", desc: "All formulas reviewed and tested by board certified dermatologists" },
                      { icon: <Leaf className="w-8 h-8" />, title: "CLEAN & CONSCIOUS", desc: "No parabens, sulfates, phthalates or synthetic fragrance" },
                      { icon: <Award className="w-8 h-8" />, title: "CLINICALLY PROVEN", desc: "Visible results in as little as 14 days" },
                      { icon: <Truck className="w-8 h-8" />, title: "SUSTAINABLY SOURCED", desc: "Ethically sourced ingredients from responsible farms" },
                    ].map((benefit, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="bg-white/5 p-8 rounded-3xl"
                      >
                        <div className="text-[#d4a373] mb-6">{benefit.icon}</div>
                        <div className="text-2xl font-medium mb-3 tracking-tight">{benefit.title}</div>
                        <p className="text-white/70">{benefit.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* INGREDIENTS SECTION */}
            <div className="max-w-7xl mx-auto px-6 py-24">
              <div className="text-center mb-12">
                <div className="text-[#d4a373] text-sm tracking-[2px]">THE SCIENCE</div>
                <h2 className="text-5xl font-serif tracking-tight mt-2">Powerful ingredients.<br />Proven results.</h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { name: "Niacinamide", percent: "10%", desc: "Improves skin tone, reduces redness, strengthens barrier" },
                  { name: "Hyaluronic Acid", percent: "3%", desc: "Holds 1000x its weight in water for instant plumpness" },
                  { name: "Retinol", percent: "0.3%", desc: "Increases cell turnover for smoother, younger looking skin" }
                ].map((ing, i) => (
                  <div key={i} className="bg-white rounded-3xl p-10 border border-[#f0e9df]">
                    <div className="text-7xl font-light text-[#d4a373]">{ing.percent}</div>
                    <div className="text-3xl font-medium tracking-tighter mt-2 mb-4">{ing.name}</div>
                    <p className="text-[#67523a]">{ing.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* TESTIMONIALS */}
            <div className="bg-[#f8f1e9] py-20">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                  <div className="flex justify-center gap-1 text-[#d4a373]">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="fill-current w-6 h-6" />)}
                  </div>
                  <h2 className="text-4xl font-medium mt-4">Real results. Real people.</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { quote: "My skin has never looked better. The vitamin C serum gave me the glow I've been searching for!", name: "Priya Sharma", role: "Marketing Executive • 32" },
                    { quote: "The retinol cream is a game changer. Fine lines are visibly reduced and my skin feels so much firmer.", name: "Rohan Kapoor", role: "Architect • 41" },
                    { quote: "Finally a moisturizer that doesn't make me breakout. The barrier cream is now a staple in my routine.", name: "Meera Patel", role: "Teacher • 28" },
                  ].map((testimonial, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ y: -8 }}
                      className="bg-white p-10 rounded-3xl shadow-sm"
                    >
                      <div className="italic text-lg leading-relaxed text-[#3f3227] mb-8">“{testimonial.quote}”</div>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-xs text-[#8a6f4e]">{testimonial.role}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* PRODUCTS VIEW */}
        {currentView === 'products' && (
          <motion.div 
            key="products"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto px-6 pt-12 pb-24"
          >
            <div className="flex flex-col items-center text-center mb-16">
              <div className="uppercase text-xs tracking-widest text-amber-700">OUR COLLECTION</div>
              <h1 className="text-6xl font-serif tracking-tighter mt-4 mb-6">Skincare for every concern</h1>
              <p className="max-w-md text-[#67523a]">All products are formulated with clinically proven ingredients for real results</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map(product => (
                <div 
                  key={product.id} 
                  className="bg-white rounded-3xl overflow-hidden group cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="h-[380px] relative">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute bottom-6 right-6 bg-white/90 text-xs font-mono px-5 py-3 rounded-2xl shadow">
                      ₹{product.price}
                    </div>
                  </div>
                  
                  <div className="px-8 py-8">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-2xl font-medium tracking-tight">{product.name}</h3>
                    </div>
                    <p className="text-[#8a6f4e] text-sm mt-1.5 line-clamp-2">{product.shortDesc}</p>
                    
                    <div className="mt-6 flex items-center justify-between">
                      <div className="flex text-amber-400">
                        {Array(5).fill(0).map((_, i) => <Star key={i} className="w-4 h-4" />)}
                      </div>
                      <button 
                        onClick={(e) => {e.stopPropagation(); handleBuyNow(product); }}
                        className="px-8 py-3.5 bg-[#2c2520] text-white text-sm rounded-2xl hover:bg-black transition"
                      >
                        ADD TO BAG
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ABOUT VIEW */}
        {currentView === 'about' && (
          <div className="max-w-4xl mx-auto px-6 py-24">
            <div className="prose prose-lg max-w-none">
              <div className="text-center mb-16">
                <div className="mx-auto w-20 h-20 bg-[#d4a373] rounded-full flex items-center justify-center mb-8">
                  <Leaf className="text-white w-10 h-10" />
                </div>
                <h1 className="text-6xl font-serif tracking-tighter">Our Story</h1>
              </div>
              
              <div className="text-lg leading-relaxed space-y-8 text-[#3f3227]">
                <p>GlazeDerma was founded in 2019 by two dermatologists who were frustrated with the lack of transparency and science in the Indian skincare market.</p>
                
                <p>After years of treating patients with skin issues caused by ineffective products, they decided to create their own line that uses only evidence-backed ingredients in optimal concentrations.</p>
                
                <div className="bg-white border-l-4 border-[#d4a373] p-8 my-12">
                  <p className="italic text-xl">"Skincare shouldn't be complicated or expensive. It should be effective."</p>
                  <p className="text-xs mt-4 text-[#8a6f4e]">- Dr. Anika Mehra, Co-Founder</p>
                </div>
                
                <p>Today GlazeDerma is one of India's fastest growing clean skincare brands. Every product is made in our own GMP-certified facility in Bangalore.</p>
              </div>
              
              <div className="mt-20 grid grid-cols-2 gap-6 text-center">
                <div className="bg-white p-8 rounded-3xl">
                  <div className="text-6xl font-light text-[#d4a373]">28k+</div>
                  <div className="text-sm mt-2">HAPPY CUSTOMERS</div>
                </div>
                <div className="bg-white p-8 rounded-3xl">
                  <div className="text-6xl font-light text-[#d4a373]">4.8</div>
                  <div className="text-sm mt-2">AVERAGE RATING</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CONTACT VIEW */}
        {currentView === 'contact' && (
          <div className="max-w-2xl mx-auto px-6 py-20">
            <div className="text-center">
              <h1 className="font-serif text-6xl tracking-tighter">Get in touch</h1>
              <p className="mt-6 text-lg text-[#67523a]">Have a question about our products or ingredients? Our skincare experts are here to help.</p>
            </div>
            
            <div className="mt-16 bg-white rounded-3xl p-12">
              <form className="space-y-8">
                <div>
                  <label className="block text-xs tracking-widest mb-3">YOUR NAME</label>
                  <input type="text" className="w-full border-b py-4 focus:outline-none text-lg placeholder:text-[#c3b29d]" placeholder="Aarav Singh" />
                </div>
                
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs tracking-widest mb-3">EMAIL ADDRESS</label>
                    <input type="email" className="w-full border-b py-4 focus:outline-none text-lg placeholder:text-[#c3b29d]" placeholder="you@email.com" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest mb-3">PHONE</label>
                    <input type="tel" className="w-full border-b py-4 focus:outline-none text-lg placeholder:text-[#c3b29d]" placeholder="+91 98765 43210" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs tracking-widest mb-3">MESSAGE</label>
                  <textarea className="w-full border-b py-4 focus:outline-none text-lg h-36 placeholder:text-[#c3b29d] resize-y" placeholder="Hi, I wanted to know more about..."></textarea>
                </div>
                
                <button 
                  type="button"
                  onClick={() => showToast("Thank you. We'll get back to you shortly!")}
                  className="mt-4 bg-[#2c2520] text-white w-full py-6 rounded-2xl text-sm tracking-wider hover:bg-black"
                >
                  SEND MESSAGE
                </button>
              </form>
            </div>
            
            <div className="text-center text-xs text-[#8a6f4e] mt-10">BANGALORE • INDIA</div>
          </div>
        )}
      </AnimatePresence>

      {/* PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onClick={() => setSelectedProduct(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-5xl rounded-3xl overflow-hidden max-h-[92vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex flex-col lg:flex-row">
                {/* Image */}
                <div className="lg:w-5/12 bg-[#f8f5f2] p-8 flex items-center justify-center">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    className="max-h-[520px] object-contain rounded-2xl shadow-xl" 
                  />
                </div>
                
                {/* Content */}
                <div className="lg:w-7/12 p-10 lg:p-12">
                  <button onClick={() => setSelectedProduct(null)} className="float-right text-[#8a6f4e]">
                    <X className="w-6 h-6" />
                  </button>
                  
                  <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#a38a64]">
                    <div className="w-2 h-px bg-current"></div>
                    GLAZEDERMA
                  </div>
                  
                  <h2 className="text-4xl font-medium mt-3 leading-none">{selectedProduct.name}</h2>
                  
                  <div className="flex items-center gap-4 mt-6">
                    <div className="text-4xl font-light">₹{selectedProduct.price}</div>
                    <div className="text-xs px-4 py-2.5 border rounded-3xl border-[#d4a373] text-[#d4a373]">BESTSELLER</div>
                  </div>
                  
                  <div className="mt-8 text-[#67523a] leading-relaxed">
                    {selectedProduct.description}
                  </div>
                  
                  <div className="my-10">
                    <div className="uppercase text-xs mb-4 tracking-wider">Key Ingredients</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.ingredients.map((ing, idx) => (
                        <div key={idx} className="text-xs px-5 py-2 bg-[#f8f1e9] rounded-3xl">{ing}</div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8 text-sm">
                    <div>
                      <div className="font-medium mb-2">BENEFITS</div>
                      <ul className="space-y-2 text-[#67523a]">
                        {selectedProduct.benefits.map((b, idx) => <li key={idx}>• {b}</li>)}
                      </ul>
                    </div>
                    <div>
                      <div className="font-medium mb-2">HOW TO USE</div>
                      <div className="text-[#67523a] text-sm leading-snug">{selectedProduct.howToUse}</div>
                      <div className="mt-6 pt-6 border-t">
                        <div className="font-medium mb-1">SKIN TYPE</div>
                        <div className="text-[#67523a]">{selectedProduct.skinType}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-12 flex gap-4">
                    <button 
                      onClick={() => handleBuyNow(selectedProduct)}
                      className="flex-1 py-6 bg-[#2c2520] text-white rounded-2xl font-medium hover:bg-black transition-all flex items-center justify-center gap-3"
                    >
                      BUY THIS PRODUCT
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                    
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="flex-1 py-6 border border-[#d4a373] text-[#d4a373] rounded-2xl font-medium"
                    >
                      MAYBE LATER
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ORDER MODAL */}
      <AnimatePresence>
        {showOrderModal && orderProduct && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[200] p-4" onClick={() => setShowOrderModal(false)}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-lg rounded-3xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="px-8 pt-8 pb-4">
                <div className="flex justify-between items-center mb-6">
                  <div className="font-medium text-xl">Complete your order</div>
                  <button onClick={() => setShowOrderModal(false)}>
                    <X className="w-6 h-6 text-gray-400" />
                  </button>
                </div>
                
                <div className="flex items-center gap-4 bg-[#f8f5f2] p-4 rounded-2xl mb-8">
                  <img src={orderProduct.image} className="w-16 h-16 object-cover rounded-xl" alt="" />
                  <div className="flex-1">
                    <div className="font-medium">{orderProduct.name}</div>
                    <div className="text-xs text-[#8a6f4e]">₹{orderProduct.price} × {quantity}</div>
                  </div>
                  <div className="flex items-center border rounded-2xl">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2"><Minus className="w-3 h-3" /></button>
                    <div className="px-4 font-mono text-sm">{quantity}</div>
                    <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2"><Plus className="w-3 h-3" /></button>
                  </div>
                </div>

                <form onSubmit={handleSubmitOrder} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs block mb-2 text-[#67523a]">FULL NAME</label>
                      <input 
                        required
                        value={formData.fullName}
                        onChange={(e) => updateForm('fullName', e.target.value)}
                        type="text" 
                        className="w-full px-5 py-3.5 border rounded-2xl focus:outline-none focus:border-[#d4a373]" 
                        placeholder="Anika Reddy" 
                      />
                    </div>
                    <div>
                      <label className="text-xs block mb-2 text-[#67523a]">PHONE NUMBER</label>
                      <input 
                        required
                        value={formData.phone}
                        onChange={(e) => updateForm('phone', e.target.value)}
                        type="tel" 
                        className="w-full px-5 py-3.5 border rounded-2xl focus:outline-none focus:border-[#d4a373]" 
                        placeholder="9876543210" 
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-xs block mb-2 text-[#67523a]">EMAIL ADDRESS</label>
                    <input 
                      required
                      value={formData.email}
                      onChange={(e) => updateForm('email', e.target.value)}
                      type="email" 
                      className="w-full px-5 py-3.5 border rounded-2xl focus:outline-none focus:border-[#d4a373]" 
                      placeholder="hello@youremail.com" 
                    />
                  </div>
                  
                  <div>
                    <label className="text-xs block mb-2 text-[#67523a]">DELIVERY ADDRESS</label>
                    <input 
                      required
                      value={formData.address}
                      onChange={(e) => updateForm('address', e.target.value)}
                      type="text" 
                      className="w-full px-5 py-3.5 border rounded-2xl focus:outline-none focus:border-[#d4a373]" 
                      placeholder="House no, Street, Locality" 
                    />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs block mb-2 text-[#67523a]">CITY</label>
                      <input 
                        required
                        value={formData.city}
                        onChange={(e) => updateForm('city', e.target.value)}
                        type="text" 
                        className="w-full px-5 py-3.5 border rounded-2xl focus:outline-none focus:border-[#d4a373]" 
                        placeholder="Mumbai" 
                      />
                    </div>
                    <div>
                      <label className="text-xs block mb-2 text-[#67523a]">STATE</label>
                      <input 
                        required
                        value={formData.state}
                        onChange={(e) => updateForm('state', e.target.value)}
                        type="text" 
                        className="w-full px-5 py-3.5 border rounded-2xl focus:outline-none focus:border-[#d4a373]" 
                        placeholder="Maharashtra" 
                      />
                    </div>
                    <div>
                      <label className="text-xs block mb-2 text-[#67523a]">PINCODE</label>
                      <input 
                        required
                        value={formData.pincode}
                        onChange={(e) => updateForm('pincode', e.target.value)}
                        type="text" 
                        className="w-full px-5 py-3.5 border rounded-2xl focus:outline-none focus:border-[#d4a373]" 
                        placeholder="400001" 
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-xs block mb-2 text-[#67523a]">ADDITIONAL NOTES (OPTIONAL)</label>
                    <textarea 
                      value={formData.notes}
                      onChange={(e) => updateForm('notes', e.target.value)}
                      className="w-full px-5 py-3.5 border rounded-2xl focus:outline-none focus:border-[#d4a373] h-20 resize-y" 
                      placeholder="Leave at the security gate..."
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-4 w-full py-6 text-lg bg-gradient-to-r from-[#2c2520] to-black text-white rounded-3xl disabled:opacity-70 flex justify-center items-center gap-3 transition-all"
                  >
                    {isSubmitting ? "PROCESSING ORDER..." : `PLACE ORDER • ₹${orderProduct.price * quantity}`}
                  </button>
                  
                  <div className="text-[10px] text-center text-[#8a6f4e] mt-4">You will receive an order confirmation via SMS and email</div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUCCESS MODAL */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 bg-black/70 z-[210] flex items-center justify-center p-4" onClick={() => setShowSuccessModal(false)}>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-3xl max-w-md w-full text-center px-8 py-14 relative"
            >
              <div className="mx-auto w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-8">
                <Award className="w-12 h-12 text-green-600" />
              </div>
              
              <div className="text-3xl font-medium">Thank you!</div>
              <p className="mt-3 text-[#67523a]">Your order has been received.</p>
              
              <div className="my-8 border-t border-b py-8 text-left text-sm">
                <div className="flex justify-between py-2">
                  <div className="text-[#8a6f4e]">Product</div>
                  <div>{orderProduct?.name}</div>
                </div>
                <div className="flex justify-between py-2">
                  <div className="text-[#8a6f4e]">Quantity</div>
                  <div>{quantity}</div>
                </div>
                <div className="flex justify-between py-2">
                  <div className="text-[#8a6f4e]">Total</div>
                  <div>₹{orderProduct ? orderProduct.price * quantity : 0}</div>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  setShowSuccessModal(false);
                  setCurrentView('home');
                }}
                className="w-full py-4 bg-[#2c2520] text-white text-sm rounded-2xl"
              >
                CONTINUE SHOPPING
              </button>
              
              <div className="text-[10px] mt-8 text-[#8a6f4e]">A confirmation email has been sent to your inbox.</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className={cn(
              "fixed bottom-6 left-1/2 -translate-x-1/2 px-8 py-4 rounded-2xl shadow-xl z-[300] flex items-center gap-3 text-sm",
              toast.type === 'success' ? 'bg-[#2c2520] text-white' : 'bg-red-500 text-white'
            )}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="bg-[#2c2520] text-white/80 pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-y-14">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 text-white">
              <div className="w-8 h-8 bg-[#d4a373] rounded-2xl flex items-center justify-center">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="font-serif text-4xl tracking-[-2px]">glaze</span>
            </div>
            <div className="text-xs mt-3 text-white/40">SCIENCE • SKIN • SOUL</div>
          </div>
          
          <div>
            <div className="uppercase text-xs mb-6 text-white/40">SHOP</div>
            <div className="space-y-3 text-sm">
              <div>Serums</div>
              <div>Moisturizers</div>
              <div>Cleansers</div>
              <div>Sunscreen</div>
            </div>
          </div>
          
          <div>
            <div className="uppercase text-xs mb-6 text-white/40">EXPLORE</div>
            <div className="space-y-3 text-sm">
              <div onClick={() => setCurrentView('about')} className="cursor-pointer">Our Story</div>
              <div>Ingredients</div>
              <div>Journal</div>
              <div>Reviews</div>
            </div>
          </div>
          
          <div>
            <div className="uppercase text-xs mb-6 text-white/40">SUPPORT</div>
            <div className="space-y-3 text-sm">
              <div>Contact Us</div>
              <div>Shipping Policy</div>
              <div>Returns</div>
              <div>Track Order</div>
            </div>
          </div>
          
          <div className="col-span-2 md:col-span-1">
            <div className="uppercase text-xs mb-6 text-white/40">NEWSLETTER</div>
            <div className="text-sm">Stay up to date on new launches and skincare tips.</div>
            
            <div className="mt-6 relative">
              <input type="text" placeholder="YOUR EMAIL" className="bg-transparent border border-white/30 placeholder:text-white/30 text-sm py-4 px-5 w-full rounded-3xl focus:outline-none" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-black px-8 py-3 rounded-3xl text-xs font-medium">JOIN</button>
            </div>
          </div>
        </div>
        
        <div className="text-center text-[10px] text-white/30 mt-20">© 2025 GLAZEDERMA PRIVATE LIMITED. MADE WITH LOVE IN INDIA.</div>
      </footer>
    </div>
  );
}

export default App;
