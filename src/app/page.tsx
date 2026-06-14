'use client';

import React, { useState, useMemo, useRef } from 'react';
import { useCartStore, type CartItem } from '@/store/cart-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  ShoppingCart, Plus, Minus, Trash2, X, Phone, MessageCircle,
  ChevronRight, Star, UtensilsCrossed, Search, Settings,
  Package, Tags, ChefHat, Check, ArrowLeft, Send, Eye, EyeOff,
  Sparkles, Truck, MapPin, CalendarDays, Clock, Users, Leaf,
  Flame, Award, Store, Navigation, Camera, Pencil, ImagePlus, Loader2,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface Ingredient {
  id: string; name: string; price: number; group: string; available: boolean;
}
interface ProductIngredient {
  id: string; productId: string; ingredientId: string; isDefault: boolean; canRemove: boolean; ingredient: Ingredient;
}
interface Extra { id: string; name: string; price: number; group: string; available: boolean; }
interface ProductExtra { id: string; productId: string; extraId: string; extra: Extra; }
interface Product {
  id: string; name: string; description: string | null; price: number; image: string | null;
  categoryId: string; available: boolean; featured: boolean; vegan: boolean; bestSeller: boolean;
  specialty: boolean; order: number; ingredients: ProductIngredient[]; extras: ProductExtra[];
}
interface Category {
  id: string; name: string; description: string | null; icon: string; order: number;
  active: boolean; products: Product[];
}
interface DeliveryZone { id: string; name: string; price: number; active: boolean; }
interface AdminProduct {
  id: string; name: string; description: string | null; price: number; image: string | null;
  categoryId: string; available: boolean; featured: boolean; vegan: boolean; bestSeller: boolean;
  specialty: boolean; order: number; category: { name: string };
}
interface AdminCategory {
  id: string; name: string; description: string | null; icon: string; order: number;
  active: boolean; _count: { products: number };
}

type View = 'home' | 'menu' | 'product' | 'reservations' | 'admin';

/* ------------------------------------------------------------------ */
/*  Main App                                                           */
/* ------------------------------------------------------------------ */

export default function FlorDePoleoApp() {
  const [view, setView] = useState<View>('home');
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [deliveryZones, setDeliveryZones] = useState<DeliveryZone[]>([]);
  const [selectedZone, setSelectedZone] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Admin state
  const [adminProducts, setAdminProducts] = useState<AdminProduct[]>([]);
  const [adminCategories, setAdminCategories] = useState<AdminCategory[]>([]);
  const [adminIngredients, setAdminIngredients] = useState<Ingredient[]>([]);
  const [adminExtras, setAdminExtras] = useState<Extra[]>([]);
  const [adminTab, setAdminTab] = useState('products');
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminAuth, setIsAdminAuth] = useState(false);

  // Edit product dialog
  const [editProduct, setEditProduct] = useState<AdminProduct | null>(null);
  const [editForm, setEditForm] = useState({ name: '', description: '', price: 0, image: '', categoryId: '', available: true, featured: false, vegan: false, bestSeller: false, specialty: false });
  const [imageMode, setImageMode] = useState<'url' | 'upload'>('url');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const cart = useCartStore();
  const { toast } = useToast();

  const currency = settings.currency || '$';
  const whatsappNumber = settings.whatsapp_number || '529511234567';
  const restaurantName = settings.restaurant_name || 'Flor de Poleo';

  /* Fetch data */
  const fetchData = async () => {
    try {
      const [catRes, setRes, zoneRes] = await Promise.all([
        fetch('/api/categories'), fetch('/api/settings'), fetch('/api/delivery-zones'),
      ]);
      setCategories(await catRes.json());
      setSettings(await setRes.json());
      setDeliveryZones(await zoneRes.json());
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const fetchAdminData = async () => {
    try {
      const [p, c, i, e] = await Promise.all([
        fetch('/api/admin/products'), fetch('/api/admin/categories'),
        fetch('/api/admin/ingredients'), fetch('/api/admin/extras'),
      ]);
      setAdminProducts(await p.json());
      setAdminCategories(await c.json());
      setAdminIngredients(await i.json());
      setAdminExtras(await e.json());
    } catch (err) { console.error(err); }
  };

  // Initial load
  const [initialLoad, setInitialLoad] = useState(false);
  if (!initialLoad) { setInitialLoad(true); fetchData(); }
  const [adminLoad, setAdminLoad] = useState(false);
  if (isAdminAuth && !adminLoad) { setAdminLoad(true); fetchAdminData(); }

  /* Filters */
  const filteredCategories = useMemo(() => {
    let cats = categories;
    if (selectedCategory !== 'all') cats = cats.filter(c => c.id === selectedCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      cats = cats.map(cat => ({
        ...cat, products: cat.products.filter(p =>
          p.name.toLowerCase().includes(q) || (p.description && p.description.toLowerCase().includes(q))
        ),
      })).filter(cat => cat.products.length > 0);
    }
    return cats;
  }, [categories, selectedCategory, searchQuery]);

  const featuredProducts = useMemo(() => categories.flatMap(c => c.products.filter(p => p.featured)), [categories]);

  /* Delivery fee */
  const deliveryFee = useMemo(() => {
    const zone = deliveryZones.find(z => z.id === selectedZone);
    return zone ? zone.price : 0;
  }, [deliveryZones, selectedZone]);

  /* WhatsApp message */
  const buildWhatsAppMessage = () => {
    const items = cart.items;
    if (items.length === 0) return '';
    let msg = `🌸 *Nuevo Pedido - ${restaurantName}*\n`;
    msg += `📍 Tlacolula de Matamoros, Oaxaca\n\n`;
    items.forEach((item, idx) => {
      msg += `*${idx + 1}. ${item.productName}*\n`;
      msg += `   Cantidad: ${item.quantity}\n`;
      if (item.removedIngredients.length > 0) msg += `   ❌ Sin: ${item.removedIngredients.join(', ')}\n`;
      if (item.addedIngredients.length > 0) msg += `   ➕ Agregar: ${item.addedIngredients.map(i => i.name).join(', ')}\n`;
      if (item.extras.length > 0) msg += `   🌟 Extras: ${item.extras.map(e => e.name).join(', ')}\n`;
      if (item.notes) msg += `   📝 Nota: ${item.notes}\n`;
      const eT = item.extras.reduce((s, e) => s + e.price, 0);
      const aT = item.addedIngredients.reduce((s, i) => s + i.price, 0);
      msg += `   💰 ${currency}${((item.productPrice + eT + aT) * item.quantity).toFixed(2)}\n\n`;
    });
    msg += `──────────────────\n`;
    const zoneName = deliveryZones.find(z => z.id === selectedZone)?.name || 'Recoger en tienda';
    msg += `🛵 Envío: ${zoneName} - ${currency}${deliveryFee.toFixed(2)}\n`;
    msg += `💵 *TOTAL: ${currency}${(cart.getTotal() + deliveryFee).toFixed(2)}*\n`;
    msg += `📦 ${cart.getItemCount()} artículos\n`;
    return msg;
  };

  const sendWhatsApp = () => {
    const msg = buildWhatsAppMessage();
    if (!msg) { toast({ title: 'Carrito vacío', variant: 'destructive' }); return; }
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  /* Admin handlers */
  const handleAdminLogin = () => {
    if (adminPassword === 'flor2024') {
      setIsAdminAuth(true);
      toast({ title: 'Acceso concedido' });
    } else { toast({ title: 'Contraseña incorrecta', variant: 'destructive' }); }
  };

  const toggleProductAvailability = async (id: string, available: boolean) => {
    await fetch(`/api/admin/products/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ available: !available }) });
    fetchAdminData(); fetchData();
    toast({ title: `Producto ${!available ? 'activado' : 'desactivado'}` });
  };

  const toggleCategoryActive = async (id: string, active: boolean) => {
    await fetch(`/api/admin/categories/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ active: !active }) });
    fetchAdminData(); fetchData();
    toast({ title: `Categoría ${!active ? 'activada' : 'desactivada'}` });
  };

  /* ------------------------------------------------------------------ */
  /*  RENDER                                                             */
  /* ------------------------------------------------------------------ */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-green-50">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-green-700 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-lg font-medium text-gray-600">Cargando menú de Flor de Poleo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-amber-50/50 to-white">
      {/* ===== NAVBAR ===== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-amber-100">
        <div className="max-w-5xl mx-auto px-3 py-2.5 flex items-center justify-between">
          <button onClick={() => { setView('home'); setSelectedProduct(null); }} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-green-700 to-green-800 rounded-xl flex items-center justify-center text-white text-lg shadow-sm">🌸</div>
            <div className="hidden sm:block">
              <h1 className="font-extrabold text-base leading-tight text-green-900">{restaurantName}</h1>
              <p className="text-[10px] text-green-600 leading-tight">Tlacolula de Matamoros, Oaxaca</p>
            </div>
          </button>
          <div className="flex items-center gap-1.5">
            {view !== 'home' && (
              <Button variant="ghost" size="sm" onClick={() => { setView('home'); setSelectedProduct(null); }} className="text-green-700 h-8 px-2">
                <ArrowLeft className="w-4 h-4 mr-0.5" /> <span className="hidden sm:inline text-xs">Inicio</span>
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => setView('menu')} className="text-green-700 font-medium h-8 px-2">
              <UtensilsCrossed className="w-3.5 h-3.5 mr-0.5" /> <span className="text-xs">Menú</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setView('reservations')} className="text-green-700 h-8 px-2">
              <CalendarDays className="w-3.5 h-3.5 mr-0.5" /> <span className="hidden sm:inline text-xs">Reservar</span>
            </Button>
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-white text-xs font-bold shadow-sm transition-transform hover:scale-105 h-8"
              style={{ backgroundColor: '#25D366' }}>
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <Sheet open={cart.isOpen} onOpenChange={cart.setCartOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="relative border-green-200 hover:bg-green-50 h-8 w-8 p-0" onClick={() => cart.setCartOpen(true)}>
                  <ShoppingCart className="w-4 h-4" />
                  {cart.getItemCount() > 0 && (
                    <Badge className="absolute -top-1.5 -right-1.5 h-4 w-4 flex items-center justify-center p-0 bg-red-600 text-white text-[10px]">
                      {cart.getItemCount()}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md flex flex-col">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-green-900">
                    <ShoppingCart className="w-5 h-5 text-green-700" />
                    Tu Pedido ({cart.getItemCount()})
                  </SheetTitle>
                </SheetHeader>
                {cart.items.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                    <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-3">
                      <ShoppingCart className="w-8 h-8 text-amber-300" />
                    </div>
                    <h3 className="font-semibold text-gray-700 mb-1 text-sm">Tu canasta está vacía</h3>
                    <p className="text-xs text-gray-500 mb-3">Agrega platillos del menú para comenzar</p>
                    <Button onClick={() => { cart.setCartOpen(false); setView('menu'); }} variant="outline" className="border-green-200 text-green-700 text-xs h-8">
                      Ver Menú
                    </Button>
                  </div>
                ) : (
                  <>
                    <ScrollArea className="flex-1 -mx-6 px-6">
                      <div className="space-y-2 py-3">
                        {cart.items.map((item) => <CartItemCard key={item.id} item={item} currency={currency} />)}
                      </div>
                    </ScrollArea>
                    {/* Delivery Zone Selector */}
                    <div className="border-t pt-3 space-y-3">
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1.5 block">🛵 Zona de Envío</label>
                        <Select value={selectedZone} onValueChange={setSelectedZone}>
                          <SelectTrigger className="h-9 text-xs">
                            <SelectValue placeholder="Selecciona tu zona" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pickup">📦 Recoger en tienda (gratis)</SelectItem>
                            {deliveryZones.filter(z => z.active).map(z => (
                              <SelectItem key={z.id} value={z.id}>{z.name} (+{currency}{z.price})</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {deliveryFee > 0 && (
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Envío</span><span>{currency}{deliveryFee.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span>Total</span><span className="text-green-700">{currency}{(cart.getTotal() + deliveryFee).toFixed(2)}</span>
                      </div>
                      <Button onClick={sendWhatsApp} className="w-full text-white font-bold py-5 text-sm whatsapp-pulse" style={{ backgroundColor: '#25D366' }}>
                        <Send className="w-4 h-4 mr-2" /> Enviar Pedido por WhatsApp
                      </Button>
                      <Button variant="outline" onClick={() => cart.clearCart()} className="w-full text-red-600 border-red-200 hover:bg-red-50 text-xs h-8">
                        <Trash2 className="w-3 h-3 mr-1" /> Vaciar
                      </Button>
                    </div>
                  </>
                )}
              </SheetContent>
            </Sheet>
            <Button variant="ghost" size="sm" onClick={() => setView('admin')} className="text-gray-400 hover:text-gray-600 h-8 w-8 p-0">
              <Settings className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1">

        {/* ========== HOME VIEW ========== */}
        {view === 'home' && (
          <>
            {/* Hero */}
            <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-amber-900 text-white">
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.25 }} />
              <div className="relative max-w-5xl mx-auto px-4 py-14 sm:py-20 text-center">
                <Badge className="bg-amber-500/20 text-amber-200 border-amber-400/30 px-3 py-1 rounded-full font-bold mb-4 text-xs backdrop-blur-sm">
                  🌸 Tradición Oaxaqueña desde Tlacolula
                </Badge>
                <h1 className="text-3xl sm:text-5xl font-black mb-3 leading-tight">
                  Flor de Poleo
                </h1>
                <p className="text-base sm:text-lg text-white/80 max-w-lg mx-auto mb-6">
                  Sabores auténticos de los Valles Centrales de Oaxaca. Chilaquiles, mole negro, tlayudas y más, directo a tu mesa.
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                  <Button onClick={() => setView('menu')} size="lg" className="bg-amber-500 hover:bg-amber-600 text-green-950 font-bold rounded-full px-6 text-sm shadow-lg">
                    <UtensilsCrossed className="w-4 h-4 mr-2" /> Ver el Menú
                  </Button>
                  <Button onClick={() => setView('reservations')} size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-6 text-sm">
                    <CalendarDays className="w-4 h-4 mr-2" /> Reservar Mesa
                  </Button>
                </div>
              </div>
            </section>

            {/* Features */}
            <section className="max-w-5xl mx-auto px-4 py-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: <Flame className="w-6 h-6" />, title: 'Receta Ancestral', desc: 'Mole negro de tres generaciones y platillos que honran la tradición de los Valles.', color: 'bg-red-50 text-red-600' },
                  { icon: <Leaf className="w-6 h-6" />, title: 'Ingredientes Locales', desc: 'Maíz de la milpa, chiles de la Sierra, quesillo artesanal y cacao de la Costa.', color: 'bg-green-50 text-green-700' },
                  { icon: <Truck className="w-6 h-6" />, title: 'Envío en Tlacolula', desc: 'Llevamos la comida a tu puerta o ven a disfrutarla en nuestro local en el centro.', color: 'bg-amber-50 text-amber-600' },
                ].map((f, i) => (
                  <Card key={i} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-5 text-center">
                      <div className={`w-12 h-12 rounded-full ${f.color} flex items-center justify-center mx-auto mb-2`}>{f.icon}</div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1">{f.title}</h3>
                      <p className="text-xs text-gray-500">{f.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Featured */}
            {featuredProducts.length > 0 && (
              <section className="max-w-5xl mx-auto px-4 pb-10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <Badge className="bg-amber-100 text-amber-700 border-0 mb-1 font-bold text-[10px]">⭐ ESPECIALIDADES</Badge>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-green-900">Lo Más Pedido</h2>
                  </div>
                  <Button variant="outline" onClick={() => setView('menu')} className="border-green-200 text-green-700 hover:bg-green-50 text-xs h-8">
                    Ver Todo <ChevronRight className="w-3 h-3 ml-0.5" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {featuredProducts.slice(0, 8).map(p => (
                    <ProductCard key={p.id} product={p} currency={currency} onClick={() => { setSelectedProduct(p); setView('product'); }} />
                  ))}
                </div>
              </section>
            )}

            {/* How it works */}
            <section className="bg-green-50/50 py-10">
              <div className="max-w-5xl mx-auto px-4 text-center">
                <Badge className="bg-green-100 text-green-700 border-0 mb-1 font-bold text-[10px]">📱 CÓMO FUNCIONA</Badge>
                <h2 className="text-xl sm:text-2xl font-extrabold text-green-900 mb-6">Pide en 3 Pasos</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { step: '1', icon: <UtensilsCrossed className="w-7 h-7" />, title: 'Elige del Menú', desc: 'Explora desayunos, comidas y bebidas tradicionales' },
                    { step: '2', icon: <Sparkles className="w-7 h-7" />, title: 'Personaliza', desc: 'Agrega o quita ingredientes y elige tus extras' },
                    { step: '3', icon: <MessageCircle className="w-7 h-7" />, title: 'Envía por WhatsApp', desc: 'Tu pedido llega directo a la cocina de Flor de Poleo' },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-14 h-14 bg-green-700 text-white rounded-full flex items-center justify-center text-xl font-black mb-3 shadow-lg shadow-green-200">{s.step}</div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1">{s.title}</h3>
                      <p className="text-xs text-gray-500 max-w-[200px]">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Map Section */}
            <section className="max-w-5xl mx-auto px-4 py-10">
              <div className="text-center mb-6">
                <Badge className="bg-red-100 text-red-700 border-0 mb-1 font-bold text-[10px]">📍 UBICACIÓN</Badge>
                <h2 className="text-xl sm:text-2xl font-extrabold text-green-900">Encuéntranos en Tlacolula</h2>
                <p className="text-xs text-gray-500 mt-1">Centro, Tlacolula de Matamoros, Oaxaca</p>
              </div>
              <Card className="border-0 shadow-md overflow-hidden">
                <div className="aspect-[16/9] sm:aspect-[21/9] relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15193.5!2d-96.4706!3d16.9544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cf8e1d6b0b7b0f%3A0x1234567890abcdef!2sTlacolula+de+Matamoros%2C+Oaxaca!5e0!3m2!1ses-419!2smx!4v1700000000000"
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de Flor de Poleo en Tlacolula de Matamoros"
                  />
                </div>
                <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-3">
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-bold text-green-900 text-sm flex items-center justify-center sm:justify-start gap-1.5">
                      <Store className="w-4 h-4" /> Flor de Poleo
                    </h3>
                    <p className="text-xs text-gray-500">Centro, Tlacolula de Matamoros, Oaxaca, México</p>
                  </div>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=16.9544,-96.4706"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-green-700 text-white text-xs font-bold hover:bg-green-800 transition shadow-sm"
                  >
                    <Navigation className="w-3.5 h-3.5" /> ¿Cómo llegar?
                  </a>
                </CardContent>
              </Card>
            </section>

            {/* CTA */}
            <section className="max-w-5xl mx-auto px-4 pb-10 text-center">
              <Card className="border-0 bg-gradient-to-r from-green-800 to-green-700 text-white shadow-xl overflow-hidden">
                <CardContent className="p-8 sm:p-10">
                  <h2 className="text-xl sm:text-2xl font-black mb-2">¿Se te antojó?</h2>
                  <p className="text-white/70 mb-5 text-sm max-w-md mx-auto">Haz tu pedido ahora o reserva mesa para tu próxima visita a Tlacolula.</p>
                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                    <Button onClick={() => setView('menu')} size="lg" className="bg-amber-500 hover:bg-amber-600 text-green-950 font-bold rounded-full px-6 text-sm">
                      <UtensilsCrossed className="w-4 h-4 mr-2" /> Hacer Pedido
                    </Button>
                    <Button onClick={() => setView('reservations')} size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-6 text-sm">
                      <CalendarDays className="w-4 h-4 mr-2" /> Reservar Mesa
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </section>
          </>
        )}

        {/* ========== MENU VIEW ========== */}
        {view === 'menu' && (
          <div className="max-w-5xl mx-auto px-3 py-5">
            <div className="mb-4 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input placeholder="Buscar chilaquiles, mole, tlayuda..." value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-amber-200 focus:border-green-400 focus:ring-green-200 h-9 text-sm" />
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
                <Button variant={selectedCategory === 'all' ? 'default' : 'outline'} size="sm"
                  onClick={() => setSelectedCategory('all')}
                  className={selectedCategory === 'all' ? 'bg-green-700 hover:bg-green-800 shrink-0 text-xs h-7' : 'shrink-0 text-xs h-7'}>
                  🍽️ Todo
                </Button>
                {categories.map((cat) => (
                  <Button key={cat.id} variant={selectedCategory === cat.id ? 'default' : 'outline'} size="sm"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={selectedCategory === cat.id ? 'bg-green-700 hover:bg-green-800 shrink-0 text-xs h-7' : 'shrink-0 text-xs h-7'}>
                    {cat.icon} {cat.name}
                  </Button>
                ))}
              </div>
            </div>
            {filteredCategories.length === 0 ? (
              <div className="text-center py-12">
                <Search className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No se encontraron platillos</p>
              </div>
            ) : (
              filteredCategories.map((category) => (
                <section key={category.id} className="mb-8" aria-label={`Categoría ${category.name}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">{category.icon}</span>
                    <h2 className="text-lg font-extrabold text-green-900">{category.name}</h2>
                    {category.description && <span className="text-[10px] text-gray-500 hidden sm:block">— {category.description}</span>}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {category.products.map(p => (
                      <ProductCard key={p.id} product={p} currency={currency} onClick={() => { setSelectedProduct(p); setView('product'); }} />
                    ))}
                  </div>
                </section>
              ))
            )}
          </div>
        )}

        {/* ========== PRODUCT DETAIL VIEW ========== */}
        {view === 'product' && selectedProduct && (
          <ProductDetailView product={selectedProduct} currency={currency} onBack={() => setView('menu')}
            onAddToCart={(item) => { cart.addItem(item); cart.setCartOpen(true); toast({ title: 'Agregado al carrito', description: item.productName }); }}
          />
        )}

        {/* ========== RESERVATIONS VIEW ========== */}
        {view === 'reservations' && (
          <ReservationView restaurantName={restaurantName} whatsappNumber={whatsappNumber} onBack={() => setView('home')} />
        )}

        {/* ========== ADMIN VIEW ========== */}
        {view === 'admin' && !isAdminAuth && (
          <div className="max-w-sm mx-auto px-4 py-16 text-center">
            <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Settings className="w-7 h-7 text-green-400" />
            </div>
            <h2 className="text-xl font-bold mb-1 text-green-900">Panel Administrativo</h2>
            <p className="text-xs text-gray-500 mb-5">Gestiona el menú y las reservaciones de Flor de Poleo</p>
            <div className="flex gap-2">
              <Input type="password" placeholder="Contraseña" value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAdminLogin()} />
              <Button onClick={handleAdminLogin} className="bg-green-700 hover:bg-green-800 text-xs">Entrar</Button>
            </div>
            <p className="text-[10px] text-gray-400 mt-2">Demo: flor2024</p>
          </div>
        )}

        {view === 'admin' && isAdminAuth && (
          <div className="max-w-5xl mx-auto px-4 py-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h1 className="text-xl font-extrabold text-green-900">Panel Admin</h1>
                <p className="text-xs text-gray-500">Gestiona Flor de Poleo</p>
              </div>
              <Button variant="outline" onClick={() => { setIsAdminAuth(false); setAdminLoad(false); setView('home'); }}
                className="text-red-600 border-red-200 text-xs h-8">
                <ArrowLeft className="w-3 h-3 mr-1" /> Salir
              </Button>
            </div>
            <Tabs value={adminTab} onValueChange={setAdminTab}>
              <TabsList className="grid grid-cols-4 mb-4 h-9">
                <TabsTrigger value="products" className="text-xs"><Package className="w-3 h-3 mr-1 hidden sm:inline" />Productos</TabsTrigger>
                <TabsTrigger value="categories" className="text-xs"><Tags className="w-3 h-3 mr-1 hidden sm:inline" />Categorías</TabsTrigger>
                <TabsTrigger value="ingredients" className="text-xs"><ChefHat className="w-3 h-3 mr-1 hidden sm:inline" />Ingredientes</TabsTrigger>
                <TabsTrigger value="reservations" className="text-xs"><CalendarDays className="w-3 h-3 mr-1 hidden sm:inline" />Reservas</TabsTrigger>
              </TabsList>

              <TabsContent value="products">
                <Card className="border-0 shadow-sm"><CardContent className="p-0">
                  <ScrollArea className="max-h-[65vh]">
                    <Table>
                      <TableHeader><TableRow>
                        <TableHead className="text-xs">Producto</TableHead>
                        <TableHead className="text-xs hidden sm:table-cell">Categoría</TableHead>
                        <TableHead className="text-xs text-right">Precio</TableHead>
                        <TableHead className="text-xs text-center">Activo</TableHead>
                        <TableHead className="text-xs text-center hidden sm:table-cell">Etiquetas</TableHead>
                        <TableHead className="text-xs text-center w-12">Foto</TableHead>
                      </TableRow></TableHeader>
                      <TableBody>
                        {adminProducts.map(p => (
                          <TableRow key={p.id} className="cursor-pointer hover:bg-green-50/50" onClick={() => {
                            setEditProduct(p);
                            setEditForm({
                              name: p.name, description: p.description || '', price: p.price,
                              image: p.image || '', categoryId: p.categoryId, available: p.available,
                              featured: p.featured, vegan: p.vegan, bestSeller: p.bestSeller, specialty: p.specialty,
                            });
                            setImageMode('url');
                          }}>
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">
                                {p.image ? (
                                  <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover border border-amber-100" />
                                ) : (
                                  <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center border border-amber-100">
                                    <Camera className="w-4 h-4 text-amber-300" />
                                  </div>
                                )}
                                <span className="text-xs font-semibold">{p.name}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-xs text-gray-500 hidden sm:table-cell">{p.category.name}</TableCell>
                            <TableCell className="text-right text-xs font-bold">{currency}{p.price}</TableCell>
                            <TableCell className="text-center">
                              <Switch checked={p.available} onCheckedChange={(e) => { e.stopPropagation(); toggleProductAvailability(p.id, p.available); }} />
                            </TableCell>
                            <TableCell className="text-center hidden sm:table-cell">
                              <div className="flex gap-1 justify-center">
                                {p.bestSeller && <Badge className="bg-amber-100 text-amber-700 text-[9px] px-1 py-0">Vendido</Badge>}
                                {p.specialty && <Badge className="bg-red-100 text-red-700 text-[9px] px-1 py-0">Especial</Badge>}
                                {p.vegan && <Badge className="bg-green-100 text-green-700 text-[9px] px-1 py-0">Vegano</Badge>}
                              </div>
                            </TableCell>
                            <TableCell className="text-center">
                              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-green-600 hover:text-green-800 hover:bg-green-50">
                                <Pencil className="w-3 h-3" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent></Card>

                {/* Edit Product Dialog */}
                <Dialog open={!!editProduct} onOpenChange={(open) => { if (!open) setEditProduct(null); }}>
                  <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2 text-green-900">
                        <Pencil className="w-4 h-4" /> Editar Producto
                      </DialogTitle>
                    </DialogHeader>
                    {editProduct && (
                      <div className="space-y-4 pt-2">
                        {/* Image Section */}
                        <div className="space-y-3">
                          <label className="text-sm font-bold text-gray-700">Foto del Producto</label>
                          <div className="flex flex-col items-center gap-3">
                            <div className="relative w-40 h-40 rounded-xl overflow-hidden bg-amber-50 border-2 border-dashed border-amber-200 group">
                              {editForm.image ? (
                                <>
                                  <img src={editForm.image} alt="Preview" className="w-full h-full object-cover" />
                                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Camera className="w-6 h-6 text-white" />
                                  </div>
                                </>
                              ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-amber-400">
                                  <ImagePlus className="w-8 h-8 mb-1" />
                                  <span className="text-[10px]">Sin foto</span>
                                </div>
                              )}
                            </div>

                            {/* Image Mode Tabs */}
                            <div className="flex gap-1 w-full">
                              <Button type="button" variant={imageMode === 'upload' ? 'default' : 'outline'} size="sm"
                                className={`flex-1 text-xs h-8 ${imageMode === 'upload' ? 'bg-green-700' : ''}`}
                                onClick={() => setImageMode('upload')}>
                                <Camera className="w-3 h-3 mr-1" /> Subir Foto
                              </Button>
                              <Button type="button" variant={imageMode === 'url' ? 'default' : 'outline'} size="sm"
                                className={`flex-1 text-xs h-8 ${imageMode === 'url' ? 'bg-green-700' : ''}`}
                                onClick={() => setImageMode('url')}>
                                <ImagePlus className="w-3 h-3 mr-1" /> URL
                              </Button>
                            </div>

                            {imageMode === 'upload' ? (
                              <div className="w-full">
                                <input
                                  ref={fileInputRef}
                                  type="file"
                                  accept="image/jpeg,image/png,image/webp,image/gif"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    setUploading(true);
                                    try {
                                      const fd = new FormData();
                                      fd.append('file', file);
                                      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
                                      const data = await res.json();
                                      if (data.url) {
                                        setEditForm(f => ({ ...f, image: data.url }));
                                        toast({ title: 'Foto subida', description: 'La imagen se guardó correctamente' });
                                      } else {
                                        toast({ title: 'Error al subir', description: data.error, variant: 'destructive' });
                                      }
                                    } catch (err) {
                                      toast({ title: 'Error al subir foto', variant: 'destructive' });
                                    }
                                    setUploading(false);
                                    if (fileInputRef.current) fileInputRef.current.value = '';
                                  }}
                                />
                                <Button type="button" variant="outline" className="w-full h-9 text-xs border-dashed border-green-300 hover:bg-green-50"
                                  disabled={uploading}
                                  onClick={() => fileInputRef.current?.click()}>
                                  {uploading ? (
                                    <><Loader2 className="w-3 h-3 mr-1 animate-spin" /> Subiendo...</>
                                  ) : (
                                    <><Camera className="w-3 h-3 mr-1" /> Seleccionar foto del celular/computadora</>
                                  )}
                                </Button>
                                <p className="text-[10px] text-gray-400 mt-1 text-center">JPG, PNG, WebP. Máximo 5MB</p>
                              </div>
                            ) : (
                              <div className="w-full space-y-1.5">
                                <Input placeholder="https://ejemplo.com/foto.jpg" value={editForm.image}
                                  onChange={(e) => setEditForm(f => ({ ...f, image: e.target.value }))}
                                  className="h-9 text-xs" />
                                <p className="text-[10px] text-gray-400">Pega una URL de imagen (Unsplash, Imgur, etc.)</p>
                              </div>
                            )}

                            {editForm.image && (
                              <Button type="button" variant="ghost" size="sm" className="text-red-500 text-xs h-7"
                                onClick={() => setEditForm(f => ({ ...f, image: '' }))}>
                                <Trash2 className="w-3 h-3 mr-1" /> Quitar foto
                              </Button>
                            )}
                          </div>
                        </div>

                        <Separator />

                        {/* Product Info */}
                        <div className="space-y-3">
                          <div>
                            <label className="text-xs font-semibold text-gray-600 mb-1 block">Nombre</label>
                            <Input value={editForm.name} onChange={(e) => setEditForm(f => ({ ...f, name: e.target.value }))} className="h-9 text-sm" />
                          </div>
                          <div>
                            <label className="text-xs font-semibold text-gray-600 mb-1 block">Descripción</label>
                            <Textarea value={editForm.description} onChange={(e) => setEditForm(f => ({ ...f, description: e.target.value }))} rows={2} className="text-sm" />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-xs font-semibold text-gray-600 mb-1 block">Precio ({currency})</label>
                              <Input type="number" value={editForm.price} onChange={(e) => setEditForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))} className="h-9 text-sm" />
                            </div>
                            <div>
                              <label className="text-xs font-semibold text-gray-600 mb-1 block">Categoría</label>
                              <Select value={editForm.categoryId} onValueChange={(v) => setEditForm(f => ({ ...f, categoryId: v }))}>
                                <SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                  {adminCategories.map(c => <SelectItem key={c.id} value={c.id}>{c.icon} {c.name}</SelectItem>)}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        {/* Tags */}
                        <div>
                          <label className="text-xs font-semibold text-gray-600 mb-2 block">Etiquetas</label>
                          <div className="flex flex-wrap gap-2">
                            <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 cursor-pointer text-xs">
                              <input type="checkbox" checked={editForm.bestSeller} onChange={(e) => setEditForm(f => ({ ...f, bestSeller: e.target.checked }))} className="accent-amber-500" /> ⭐ Más Vendido
                            </label>
                            <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 cursor-pointer text-xs">
                              <input type="checkbox" checked={editForm.specialty} onChange={(e) => setEditForm(f => ({ ...f, specialty: e.target.checked }))} className="accent-red-500" /> 🏆 Especialidad
                            </label>
                            <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 cursor-pointer text-xs">
                              <input type="checkbox" checked={editForm.vegan} onChange={(e) => setEditForm(f => ({ ...f, vegan: e.target.checked }))} className="accent-green-500" /> 🌿 Vegano
                            </label>
                            <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 cursor-pointer text-xs">
                              <input type="checkbox" checked={editForm.featured} onChange={(e) => setEditForm(f => ({ ...f, featured: e.target.checked }))} className="accent-blue-500" /> ✨ Destacado
                            </label>
                          </div>
                        </div>

                        {/* Save Button */}
                        <div className="flex gap-2 pt-2">
                          <Button className="flex-1 bg-green-700 hover:bg-green-800 font-bold h-10"
                            onClick={async () => {
                              await fetch(`/api/admin/products/${editProduct.id}`, {
                                method: 'PUT',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify(editForm),
                              });
                              fetchAdminData(); fetchData();
                              setEditProduct(null);
                              toast({ title: 'Producto actualizado', description: editForm.name });
                            }}>
                            <Check className="w-4 h-4 mr-1" /> Guardar Cambios
                          </Button>
                          <Button variant="outline" onClick={() => setEditProduct(null)} className="h-10">Cancelar</Button>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              </TabsContent>

              <TabsContent value="categories">
                <Card className="border-0 shadow-sm"><CardContent className="p-0">
                  <Table>
                    <TableHeader><TableRow>
                      <TableHead className="text-xs">Icono</TableHead><TableHead className="text-xs">Nombre</TableHead>
                      <TableHead className="text-xs text-center">Productos</TableHead><TableHead className="text-xs text-center">Activo</TableHead>
                    </TableRow></TableHeader>
                    <TableBody>
                      {adminCategories.map(c => (
                        <TableRow key={c.id}>
                          <TableCell className="text-xl">{c.icon}</TableCell>
                          <TableCell className="text-xs font-semibold">{c.name}</TableCell>
                          <TableCell className="text-center"><Badge variant="secondary" className="text-[10px]">{c._count.products}</Badge></TableCell>
                          <TableCell className="text-center"><Switch checked={c.active} onCheckedChange={() => toggleCategoryActive(c.id, c.active)} /></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent></Card>
              </TabsContent>

              <TabsContent value="ingredients">
                <Card className="border-0 shadow-sm"><CardContent className="p-0">
                  <ScrollArea className="max-h-[65vh]">
                    <Table>
                      <TableHeader><TableRow>
                        <TableHead className="text-xs">Nombre</TableHead><TableHead className="text-xs">Grupo</TableHead>
                        <TableHead className="text-xs text-right">Precio</TableHead><TableHead className="text-xs text-center">Disponible</TableHead>
                      </TableRow></TableHeader>
                      <TableBody>
                        {adminIngredients.map(ing => (
                          <TableRow key={ing.id}>
                            <TableCell className="text-xs font-medium">{ing.name}</TableCell>
                            <TableCell><Badge variant="outline" className="capitalize text-[10px]">{ing.group}</Badge></TableCell>
                            <TableCell className="text-right text-xs">{ing.price > 0 ? `${currency}${ing.price}` : 'Gratis'}</TableCell>
                            <TableCell className="text-center"><Switch checked={ing.available} onCheckedChange={async () => {
                              await fetch(`/api/admin/ingredients/${ing.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ available: !ing.available }) });
                              fetchAdminData(); fetchData();
                            }} /></TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent></Card>
              </TabsContent>

              <TabsContent value="reservations">
                <ReservationAdminTab />
              </TabsContent>
            </Tabs>
          </div>
        )}
      </main>

      {/* Floating WhatsApp */}
      {view !== 'admin' && (
        <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer"
          className="fixed bottom-5 right-5 z-40 w-13 h-13 rounded-full flex items-center justify-center text-white shadow-lg whatsapp-pulse transition-transform hover:scale-110"
          style={{ backgroundColor: '#25D366', width: 52, height: 52 }}>
          <MessageCircle className="w-6 h-6" />
        </a>
      )}

      {/* Footer */}
      <footer className="bg-green-900 text-white/60 py-6 mt-auto">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-xs mb-1">🌸 {restaurantName} — Tlacolula de Matamoros, Oaxaca</p>
          <p className="text-[10px]">&copy; 2026 Todos los derechos reservados</p>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sub-Components                                                     */
/* ------------------------------------------------------------------ */

function ProductCard({ product, currency, onClick }: { product: Product; currency: string; onClick: () => void }) {
  return (
    <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-all cursor-pointer group" onClick={onClick}>
      <div className="aspect-[4/3] relative overflow-hidden bg-amber-50">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl bg-gradient-to-br from-green-50 to-amber-50">🍽️</div>
        )}
        <div className="absolute top-1.5 left-1.5 flex flex-col gap-1">
          {product.bestSeller && <Badge className="bg-amber-500 text-white border-0 text-[9px] px-1.5 py-0"><Flame className="w-2.5 h-2.5 mr-0.5" />Más vendido</Badge>}
          {product.specialty && <Badge className="bg-red-600 text-white border-0 text-[9px] px-1.5 py-0"><Award className="w-2.5 h-2.5 mr-0.5" />Especialidad</Badge>}
          {product.vegan && <Badge className="bg-green-600 text-white border-0 text-[9px] px-1.5 py-0"><Leaf className="w-2.5 h-2.5 mr-0.5" />Vegano</Badge>}
        </div>
      </div>
      <CardContent className="p-2.5">
        <h3 className="font-bold text-xs text-green-900 mb-0.5 truncate">{product.name}</h3>
        {product.description && <p className="text-[10px] text-gray-500 line-clamp-2 mb-1.5">{product.description}</p>}
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-green-700 text-sm">{currency}{product.price}</span>
          <div className="w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus className="w-3 h-3" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProductDetailView({ product, currency, onBack, onAddToCart }: {
  product: Product; currency: string; onBack: () => void; onAddToCart: (item: CartItem) => void;
}) {
  const [quantity, setQuantity] = useState(1);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [addedIngredients, setAddedIngredients] = useState<{ id: string; name: string; price: number }[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<{ id: string; name: string; price: number }[]>([]);
  const [notes, setNotes] = useState('');

  const defaultIngredients = product.ingredients.filter(i => i.isDefault);
  const optionalIngredients = product.ingredients.filter(i => !i.isDefault);
  const availableExtras = product.extras.filter(e => e.extra.available);

  const groupedOptional = optionalIngredients.reduce<Record<string, typeof optionalIngredients>>((acc, item) => {
    const g = item.ingredient.group; if (!acc[g]) acc[g] = []; acc[g].push(item); return acc;
  }, {});

  const totalPrice = useMemo(() => {
    const aT = addedIngredients.reduce((s, i) => s + i.price, 0);
    const eT = selectedExtras.reduce((s, e) => s + e.price, 0);
    return (product.price + aT + eT) * quantity;
  }, [product.price, addedIngredients, selectedExtras, quantity]);

  const handleAddToCart = () => {
    onAddToCart({
      id: `${product.id}-${Date.now()}`, productId: product.id, productName: product.name,
      productPrice: product.price, quantity, removedIngredients, addedIngredients,
      extras: selectedExtras, notes, imageUrl: product.image || undefined,
    });
  };

  const toggleRemoved = (name: string) => setRemovedIngredients(p => p.includes(name) ? p.filter(n => n !== name) : [...p, name]);
  const toggleAdded = (id: string, name: string, price: number) => setAddedIngredients(p => p.find(i => i.id === id) ? p.filter(i => i.id !== id) : [...p, { id, name, price }]);
  const toggleExtra = (id: string, name: string, price: number) => setSelectedExtras(p => p.find(e => e.id === id) ? p.filter(e => e.id !== id) : [...p, { id, name, price }]);

  return (
    <div className="max-w-2xl mx-auto px-3 py-5">
      <Button variant="ghost" onClick={onBack} className="mb-3 text-green-700 text-xs h-8">
        <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Volver al Menú
      </Button>
      <div className="relative rounded-2xl overflow-hidden mb-5 bg-amber-50 aspect-[16/10]">
        {product.image ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-5xl">🍽️</div>}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {product.bestSeller && <Badge className="bg-amber-500 text-white border-0 text-xs"><Flame className="w-3 h-3 mr-0.5" />Más vendido</Badge>}
          {product.specialty && <Badge className="bg-red-600 text-white border-0 text-xs"><Award className="w-3 h-3 mr-0.5" />Especialidad</Badge>}
          {product.vegan && <Badge className="bg-green-600 text-white border-0 text-xs"><Leaf className="w-3 h-3 mr-0.5" />Vegano</Badge>}
        </div>
      </div>
      <div className="mb-5">
        <h1 className="text-xl sm:text-2xl font-black text-green-900 mb-1">{product.name}</h1>
        {product.description && <p className="text-xs text-gray-500 mb-2">{product.description}</p>}
        <span className="text-2xl font-black text-green-700">{currency}{product.price}</span>
      </div>

      {defaultIngredients.length > 0 && (
        <div className="mb-5">
          <h3 className="font-bold text-green-900 text-sm mb-2 flex items-center gap-1.5">
            <span className="w-1 h-5 bg-green-700 rounded-full" />Ingredientes Incluidos
          </h3>
          <p className="text-[10px] text-gray-400 mb-2">Toca para quitar</p>
          <div className="flex flex-wrap gap-1.5">
            {defaultIngredients.map(pi => (
              <button key={pi.id} onClick={() => pi.canRemove && toggleRemoved(pi.ingredient.name)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  removedIngredients.includes(pi.ingredient.name) ? 'bg-red-50 text-red-400 line-through border border-red-200' :
                  'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100'
                } ${!pi.canRemove ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}>
                {removedIngredients.includes(pi.ingredient.name) ? <X className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                {pi.ingredient.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {Object.keys(groupedOptional).length > 0 && (
        <div className="mb-5">
          <h3 className="font-bold text-green-900 text-sm mb-2 flex items-center gap-1.5">
            <span className="w-1 h-5 bg-amber-500 rounded-full" />Agregar Ingredientes
          </h3>
          {Object.entries(groupedOptional).map(([group, items]) => (
            <div key={group} className="mb-3">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5 capitalize">{group}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {items.map(pi => (
                  <button key={pi.id} onClick={() => toggleAdded(pi.ingredientId, pi.ingredient.name, pi.ingredient.price)}
                    className={`flex items-center justify-between p-2.5 rounded-xl text-xs transition-all text-left ${
                      addedIngredients.find(i => i.id === pi.ingredientId) ? 'bg-amber-50 border-2 border-amber-400 text-amber-700' :
                      'bg-gray-50 border-2 border-transparent text-gray-700 hover:border-gray-200'
                    }`}>
                    <span className="font-medium text-[11px]">{pi.ingredient.name}</span>
                    {pi.ingredient.price > 0 && <span className="text-[10px] font-bold">+{currency}{pi.ingredient.price}</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {availableExtras.length > 0 && (
        <div className="mb-5">
          <h3 className="font-bold text-green-900 text-sm mb-2 flex items-center gap-1.5">
            <span className="w-1 h-5 bg-yellow-500 rounded-full" />Extras
          </h3>
          <div className="space-y-1.5">
            {availableExtras.map(pe => (
              <button key={pe.id} onClick={() => toggleExtra(pe.extraId, pe.extra.name, pe.extra.price)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-xs transition-all ${
                  selectedExtras.find(e => e.id === pe.extraId) ? 'bg-yellow-50 border-2 border-yellow-400' : 'bg-gray-50 border-2 border-transparent hover:border-gray-200'
                }`}>
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedExtras.find(e => e.id === pe.extraId) ? 'bg-yellow-500 border-yellow-500' : 'border-gray-300'
                  }`}>{selectedExtras.find(e => e.id === pe.extraId) && <Check className="w-2.5 h-2.5 text-white" />}</div>
                  <span className="font-medium">{pe.extra.name}</span>
                </div>
                <span className={`font-bold ${selectedExtras.find(e => e.id === pe.extraId) ? 'text-yellow-600' : 'text-gray-400'}`}>
                  +{currency}{pe.extra.price}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-5">
        <h3 className="font-bold text-green-900 text-sm mb-2 flex items-center gap-1.5">
          <span className="w-1 h-5 bg-gray-400 rounded-full" />Notas
        </h3>
        <Textarea placeholder="Ej: Sin sal, bien picante..." value={notes} onChange={(e) => setNotes(e.target.value)} className="resize-none text-xs" rows={2} />
      </div>

      <div className="sticky bottom-0 bg-white/95 backdrop-blur-md border-t pt-3 pb-3 -mx-3 px-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-gray-100 rounded-full p-0.5">
            <Button variant="ghost" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-7 h-7 rounded-full p-0" disabled={quantity <= 1}><Minus className="w-3 h-3" /></Button>
            <span className="w-6 text-center font-bold text-sm">{quantity}</span>
            <Button variant="ghost" size="sm" onClick={() => setQuantity(quantity + 1)} className="w-7 h-7 rounded-full p-0"><Plus className="w-3 h-3" /></Button>
          </div>
          <Button onClick={handleAddToCart} className="flex-1 bg-green-700 hover:bg-green-800 text-white font-bold py-5 text-sm rounded-xl shadow-lg shadow-green-200">
            <ShoppingCart className="w-4 h-4 mr-1.5" /> Agregar · {currency}{totalPrice.toFixed(2)}
          </Button>
        </div>
      </div>
    </div>
  );
}

function ReservationView({ restaurantName, whatsappNumber, onBack }: { restaurantName: string; whatsappNumber: string; onBack: () => void }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', phone: '', email: '', date: '', time: '', guests: 2, notes: '' });
  const [submitting, setSubmitting] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const timeSlots = ['9:00','9:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30','20:00'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) {
      toast({ title: 'Campos requeridos', description: 'Nombre, teléfono, fecha y hora son obligatorios', variant: 'destructive' });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast({ title: 'Horario no disponible', description: data.error, variant: 'destructive' });
      } else {
        toast({ title: '¡Reservación enviada!', description: 'Te confirmaremos por WhatsApp pronto.' });
        const msg = `🌸 *Nueva Reservación - ${restaurantName}*\n\n👤 Nombre: ${form.name}\n📞 Teléfono: ${form.phone}\n📅 Fecha: ${form.date}\n🕐 Hora: ${form.time}\n👥 Personas: ${form.guests}${form.notes ? `\n📝 Notas: ${form.notes}` : ''}`;
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
        setForm({ name: '', phone: '', email: '', date: '', time: '', guests: 2, notes: '' });
      }
    } catch {
      toast({ title: 'Error', description: 'No se pudo enviar la reservación', variant: 'destructive' });
    }
    setSubmitting(false);
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <Button variant="ghost" onClick={onBack} className="mb-3 text-green-700 text-xs h-8">
        <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Inicio
      </Button>
      <div className="text-center mb-6">
        <Badge className="bg-green-100 text-green-700 border-0 mb-2 font-bold text-[10px]">📅 RESERVACIONES</Badge>
        <h1 className="text-2xl font-black text-green-900 mb-1">Reserva tu Mesa</h1>
        <p className="text-xs text-gray-500">Asegura tu lugar en Flor de Poleo, Tlacolula</p>
      </div>
      <Card className="border-0 shadow-md">
        <CardContent className="p-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">👤 Nombre *</label>
              <Input placeholder="Tu nombre completo" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="h-9 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">📞 Teléfono *</label>
              <Input placeholder="+52 951..." value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="h-9 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">📧 Correo (opcional)</label>
              <Input type="email" placeholder="tu@correo.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="h-9 text-xs" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-1 block">📅 Fecha *</label>
                <Input type="date" min={today} max={maxDate} value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="h-9 text-xs" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-1 block">🕐 Hora *</label>
                <Select value={form.time} onValueChange={v => setForm({...form, time: v})}>
                  <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Selecciona" /></SelectTrigger>
                  <SelectContent>
                    {timeSlots.map(t => <SelectItem key={t} value={t} className="text-xs">{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">👥 Número de personas</label>
              <div className="flex items-center gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setForm({...form, guests: Math.max(1, form.guests - 1)})} className="w-8 h-8 p-0"><Minus className="w-3 h-3" /></Button>
                <span className="font-bold text-lg w-8 text-center">{form.guests}</span>
                <Button type="button" variant="outline" size="sm" onClick={() => setForm({...form, guests: Math.min(20, form.guests + 1)})} className="w-8 h-8 p-0"><Plus className="w-3 h-3" /></Button>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">📝 Notas especiales</label>
              <Textarea placeholder="Cumpleaños, alergias, preferencias..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} className="text-xs resize-none" rows={2} />
            </div>
            <Button type="submit" disabled={submitting} className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-5 text-sm rounded-xl shadow-lg shadow-green-200">
              {submitting ? (
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <><CalendarDays className="w-4 h-4 mr-2" /> Reservar Mesa</>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
      <p className="text-[10px] text-gray-400 text-center mt-3">También puedes reservar directamente por WhatsApp</p>
    </div>
  );
}

function ReservationAdminTab() {
  const [reservations, setReservations] = useState<Array<{ id: string; name: string; phone: string; date: string; time: string; guests: number; status: string; notes: string | null; createdAt: string }>>([]);
  const { toast } = useToast();

  const fetchReservations = async () => {
    const res = await fetch('/api/admin/reservations');
    setReservations(await res.json());
  };

  const [loaded, setLoaded] = useState(false);
  if (!loaded) { setLoaded(true); fetchReservations(); }

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/reservations/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
    fetchReservations();
    toast({ title: `Reservación ${status === 'confirmed' ? 'confirmada' : status === 'cancelled' ? 'cancelada' : 'actualizada'}` });
  };

  const statusColors: Record<string, string> = { pending: 'bg-amber-100 text-amber-700', confirmed: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700', completed: 'bg-gray-100 text-gray-700' };
  const statusLabels: Record<string, string> = { pending: 'Pendiente', confirmed: 'Confirmada', cancelled: 'Cancelada', completed: 'Completada' };

  return (
    <Card className="border-0 shadow-sm"><CardContent className="p-0">
      <ScrollArea className="max-h-[65vh]">
        {reservations.length === 0 ? (
          <div className="p-8 text-center text-xs text-gray-400">No hay reservaciones aún</div>
        ) : (
          <Table>
            <TableHeader><TableRow>
              <TableHead className="text-xs">Nombre</TableHead>
              <TableHead className="text-xs hidden sm:table-cell">Fecha</TableHead>
              <TableHead className="text-xs">Hora</TableHead>
              <TableHead className="text-xs">Estado</TableHead>
              <TableHead className="text-xs text-right">Acción</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {reservations.map(r => (
                <TableRow key={r.id}>
                  <TableCell className="text-xs">
                    <div><span className="font-semibold">{r.name}</span></div>
                    <div className="text-[10px] text-gray-400">{r.phone} · {r.guests} personas</div>
                  </TableCell>
                  <TableCell className="text-xs hidden sm:table-cell">{r.date}</TableCell>
                  <TableCell className="text-xs">{r.time}</TableCell>
                  <TableCell><Badge className={`${statusColors[r.status] || statusColors.pending} text-[9px]`}>{statusLabels[r.status] || r.status}</Badge></TableCell>
                  <TableCell className="text-right">
                    {r.status === 'pending' && (
                      <div className="flex gap-1 justify-end">
                        <Button variant="ghost" size="sm" onClick={() => updateStatus(r.id, 'confirmed')} className="text-green-600 text-[10px] h-6 px-1.5">✓</Button>
                        <Button variant="ghost" size="sm" onClick={() => updateStatus(r.id, 'cancelled')} className="text-red-600 text-[10px] h-6 px-1.5">✗</Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </ScrollArea>
    </CardContent></Card>
  );
}

function CartItemCard({ item, currency }: { item: CartItem; currency: string }) {
  const cart = useCartStore();
  const eT = item.extras.reduce((s, e) => s + e.price, 0);
  const aT = item.addedIngredients.reduce((s, i) => s + i.price, 0);
  const total = (item.productPrice + eT + aT) * item.quantity;
  return (
    <Card className="border shadow-none"><CardContent className="p-2.5">
      <div className="flex gap-2">
        {item.imageUrl && <img src={item.imageUrl} alt={item.productName} className="w-12 h-12 rounded-lg object-cover shrink-0" />}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h4 className="font-bold text-xs text-green-900 truncate">{item.productName}</h4>
            <Button variant="ghost" size="sm" onClick={() => cart.removeItem(item.id)} className="text-red-400 p-0 h-auto w-auto"><Trash2 className="w-3 h-3" /></Button>
          </div>
          {item.removedIngredients.length > 0 && <p className="text-[10px] text-red-500">❌ Sin: {item.removedIngredients.join(', ')}</p>}
          {item.addedIngredients.length > 0 && <p className="text-[10px] text-amber-600">➕ {item.addedIngredients.map(i => i.name).join(', ')}</p>}
          {item.extras.length > 0 && <p className="text-[10px] text-yellow-600">🌟 {item.extras.map(e => e.name).join(', ')}</p>}
          {item.notes && <p className="text-[10px] text-gray-400 italic">📝 {item.notes}</p>}
          <div className="flex items-center justify-between mt-1.5">
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm" onClick={() => cart.updateQuantity(item.id, item.quantity - 1)} className="w-5 h-5 p-0 rounded-full" disabled={item.quantity <= 1}><Minus className="w-2.5 h-2.5" /></Button>
              <span className="w-5 text-center text-xs font-bold">{item.quantity}</span>
              <Button variant="outline" size="sm" onClick={() => cart.updateQuantity(item.id, item.quantity + 1)} className="w-5 h-5 p-0 rounded-full"><Plus className="w-2.5 h-2.5" /></Button>
            </div>
            <span className="font-bold text-green-700 text-xs">{currency}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </CardContent></Card>
  );
}

