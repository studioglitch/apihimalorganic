'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product, ProductCategory, ProductAvailability } from '@/types/product';
import { INITIAL_PRODUCTS } from '@/data/products';
import {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  resetToDefaultProducts,
} from '@/data/productStore';
import AdminOrdersPanel from '@/components/AdminOrdersPanel';
import ProductImage from '@/components/ProductImage';
import { AdminOrder, OrderStatus, WholesaleLead } from '@/types/admin';
import {
  MdAdd,
  MdEdit,
  MdDelete,
  MdLogout,
  MdSearch,
  MdCheckCircle,
  MdClose,
  MdRestartAlt,
  MdLock,
  MdPerson,
  MdKey,
} from 'react-icons/md';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [wholesaleLeads, setWholesaleLeads] = useState<WholesaleLead[]>([]);
  const [ordersError, setOrdersError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [formNameNe, setFormNameNe] = useState('');
  const [formNameEn, setFormNameEn] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('fruits');
  const [formPrice, setFormPrice] = useState<number>(100);
  const [formWeight, setFormWeight] = useState('1 kg');
  const [formAvailability, setFormAvailability] = useState<ProductAvailability>('In Stock');
  const [formOriginNe, setFormOriginNe] = useState('');
  const [formOriginEn, setFormOriginEn] = useState('');
  const [formDescNe, setFormDescNe] = useState('');
  const [formDescEn, setFormDescEn] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);

  const [statusMsg, setStatusMsg] = useState('');

  const loadProducts = useCallback(async () => {
    setProducts(await fetchProducts());
  }, []);

  const loadOrders = useCallback(async () => {
    const response = await fetch('/api/orders', { cache: 'no-store' });
    const result = await response.json() as AdminOrder[] | { error?: string };
    if (!response.ok) throw new Error(!Array.isArray(result) ? result.error : 'Could not load orders.');
    setOrders(result as AdminOrder[]);
    setOrdersError('');
  }, []);

  const loadWholesaleLeads = useCallback(async () => {
    const response = await fetch('/api/wholesale', { cache: 'no-store' });
    const result = await response.json() as WholesaleLead[] | { error?: string };
    if (!response.ok) throw new Error(!Array.isArray(result) ? result.error : 'Could not load wholesale enquiries.');
    setWholesaleLeads(result as WholesaleLead[]);
  }, []);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      try {
        const response = await fetch('/api/admin/session', { cache: 'no-store' });
        const result = await response.json() as { authenticated?: boolean };
        if (!active || !response.ok || !result.authenticated) return;
        setIsAuthenticated(true);
        const results = await Promise.allSettled([loadProducts(), loadOrders(), loadWholesaleLeads()]);
        for (const result of results) {
          if (result.status === 'rejected') {
            console.error('Could not restore admin data:', result.reason);
            setOrdersError('Some admin data could not be loaded. Check Supabase configuration.');
          }
        }
      } catch (error) {
        console.error('Could not restore admin session:', error);
      }
    };
    void restoreSession();
    return () => { active = false; };
  }, [loadProducts, loadOrders, loadWholesaleLeads]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usernameInput, password: passwordInput }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setLoginError(result.error || 'लगइन असफल भयो। (Sign in failed.)');
        return;
      }
      setIsAuthenticated(true);
      setPasswordInput('');
      const results = await Promise.allSettled([loadProducts(), loadOrders(), loadWholesaleLeads()]);
      if (results.some((loadResult) => loadResult.status === 'rejected')) {
        setOrdersError('Some admin data could not be loaded. Check Supabase configuration.');
      }
    } catch (error) {
      console.error('Admin login request failed:', error);
      setLoginError('लगइन सेवा उपलब्ध छैन। कृपया पछि पुनः प्रयास गर्नुहोस्।');
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/admin/logout', { method: 'POST' });
      if (!response.ok) throw new Error(`Logout API returned ${response.status}.`);
    } catch (error) {
      console.error('Admin logout request failed:', error);
    }
    setIsAuthenticated(false);
    setUsernameInput('');
    setPasswordInput('');
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormNameNe('');
    setFormNameEn('');
    setFormCategory('fruits');
    setFormPrice(150);
    setFormWeight('1 kg');
    setFormAvailability('In Stock');
    setFormOriginNe('नेपाल');
    setFormOriginEn('Nepal');
    setFormDescNe('');
    setFormDescEn('');
    setFormImage('https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80');
    setFormFeatured(false);
    setIsModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormNameNe(p.nameNe);
    setFormNameEn(p.nameEn);
    setFormCategory(p.category);
    setFormPrice(p.price);
    setFormWeight(p.weight);
    setFormAvailability(p.availability);
    setFormOriginNe(p.originNe);
    setFormOriginEn(p.originEn);
    setFormDescNe(p.descriptionNe);
    setFormDescEn(p.descriptionEn);
    setFormImage(p.image);
    setFormFeatured(!!p.featured);
    setIsModalOpen(true);
  };

  const getCategoryNameNe = (cat: ProductCategory) => {
    switch (cat) {
      case 'fruits': return 'ताजा फलफूल';
      case 'vegetables': return 'ताजा तरकारी';
      case 'himalayan': return 'हिमाली उत्पादनहरू';
      case 'organic_foods': return 'प्राकृतिक खाद्यवस्तु';
      case 'ayurvedic': return 'आयुर्वेदिक तथा परम्परागत';
      case 'pulses_grains': return 'दाल तथा रैथाने अन्न';
      case 'herbs_spices': return 'जडीबुटी तथा मसला';
      default: return 'अन्य';
    }
  };

  const getCategoryNameEn = (cat: ProductCategory) => {
    switch (cat) {
      case 'fruits': return 'Fresh Fruits';
      case 'vegetables': return 'Fresh Vegetables';
      case 'himalayan': return 'Himalayan Products';
      case 'organic_foods': return 'Organic & Natural Foods';
      case 'ayurvedic': return 'Ayurvedic & Traditional';
      case 'pulses_grains': return 'Pulses & Lentils';
      case 'herbs_spices': return 'Herbs & Spices';
      default: return 'Others';
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const productPayload: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      nameNe: formNameNe.trim() || 'नयाँ उत्पादन',
      nameEn: formNameEn.trim() || 'New Product',
      category: formCategory,
      categoryNameNe: getCategoryNameNe(formCategory),
      categoryNameEn: getCategoryNameEn(formCategory),
      price: Number(formPrice) || 0,
      weight: formWeight.trim() || '1 kg',
      availability: formAvailability,
      originNe: formOriginNe.trim() || 'नेपाल',
      originEn: formOriginEn.trim() || 'Nepal',
      descriptionNe: formDescNe.trim() || 'शुद्ध र ताजा प्राकृतिक उत्पादन।',
      descriptionEn: formDescEn.trim() || 'Pure and fresh natural product.',
      image: formImage.trim() || 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80',
      featured: formFeatured,
    };

    try {
      const savedToSupabase = editingProduct
        ? await updateProduct(productPayload)
        : await addProduct(productPayload);
      await loadProducts();
      setStatusMsg(savedToSupabase
        ? editingProduct
          ? 'उत्पादन सफलतापूर्वक सम्पादन गरियो! (Product updated in Supabase)'
          : 'नयाँ उत्पादन सफलतापूर्वक थपियो! (Product added to Supabase)'
        : 'Supabase is unavailable; product was saved only on this device.');
      setIsModalOpen(false);
      setTimeout(() => setStatusMsg(''), 4000);
    } catch (error) {
      console.error('Could not save product:', error);
      setStatusMsg(error instanceof Error ? error.message : 'Product could not be saved.');
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (confirm(`के तपाईं निश्चित हुनुहुन्छ कि "${name}" मेटाउन चाहनुहुन्छ?`)) {
      try {
        const savedToSupabase = await deleteProduct(id);
        await loadProducts();
        setStatusMsg(savedToSupabase
          ? 'उत्पादन मेटाइयो! (Product deleted from Supabase)'
          : 'Supabase is unavailable; product was removed only on this device.');
        setTimeout(() => setStatusMsg(''), 3000);
      } catch (error) {
        console.error('Could not delete product:', error);
        setStatusMsg(error instanceof Error ? error.message : 'Product could not be deleted.');
      }
    }
  };

  const handleResetDefaults = async () => {
    if (confirm('के तपाईं सबै उत्पादनहरू प्रारम्भिक डेमो अवस्थामा रिसेट गर्न चाहनुहुन्छ?')) {
      try {
        const savedToSupabase = await resetToDefaultProducts();
        await loadProducts();
        setStatusMsg(savedToSupabase
          ? 'सबै उत्पादनहरू रिसेट गरियो! (Reset Supabase products to defaults)'
          : 'Supabase is unavailable; defaults were restored only on this device.');
        setTimeout(() => setStatusMsg(''), 3000);
      } catch (error) {
        console.error('Could not reset products:', error);
        setStatusMsg(error instanceof Error ? error.message : 'Products could not be reset.');
      }
    }
  };

  const handleOrderStatusChange = async (id: string, status: OrderStatus) => {
    try {
      const response = await fetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || `Order API returned ${response.status}.`);
      await loadOrders();
    } catch (error) {
      console.error('Could not update order status:', error);
      setOrdersError(error instanceof Error ? error.message : 'Order status could not be updated.');
    }
  };

  // Filter products for display in Admin
  const filteredProducts = products.filter((p) => {
    if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      return (
        p.nameNe.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.originNe.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // 1. LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center p-4 bg-[#F7F8F3]">
        <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xl">
          <div className="text-center mb-6 space-y-2">
            <div className="relative h-14 w-14 mx-auto overflow-hidden rounded-full border-2 border-[#C9A45C] bg-white p-0.5 shadow-sm">
              <Image src="/logo.png" alt="Logo" fill className="object-contain" priority />
            </div>
            <h1 className="text-xl font-bold text-[#244C38] font-heading">
              अपि हिमाल अर्गानिक - एडमिन प्यानल
            </h1>
            <p className="text-xs text-stone-500">
              Admin & Product Management Portal
            </p>
          </div>

          {loginError && (
            <div className="mb-4 rounded-xl bg-red-50 p-3 text-xs text-red-600 border border-red-200">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                युजरनेम (Username)
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Username"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 p-2.5 pl-9 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                />
                <MdPerson className="absolute left-3 top-3 text-stone-400 text-base" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                पासवर्ड (Password)
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 p-2.5 pl-9 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                />
                <MdKey className="absolute left-3 top-3 text-stone-400 text-base" />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#244C38] py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#1a3829] transition-all"
            >
              <MdLock size={16} className="text-[#C9A45C]" />
              <span>लगइन गर्नुहोस् (Sign In)</span>
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link href="/" className="text-xs text-stone-500 hover:text-[#244C38]">
              ← वेबसाइटमा फर्कनुहोस् (Back to Store)
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED ADMIN DASHBOARD
  return (
    <div className="py-8 sm:py-12 bg-[#F7F8F3] min-h-screen">
      <div className="himal-container">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 rounded-3xl bg-white p-5 sm:p-6 border border-stone-200 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#C9A45C] bg-white p-0.5">
              <Image src="/logo.png" alt="Logo" fill className="object-contain" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#244C38] font-heading">
                एडमिन उत्पादन व्यवस्थापन (Store Admin)
              </h1>
              <p className="text-xs text-stone-500">
                जम्मा उत्पादनहरू: <strong className="text-[#244C38]">{products.length}</strong> वटा
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {activeTab === 'products' && (
              <>
                <button
                  onClick={openAddModal}
                  className="flex items-center gap-1.5 rounded-full bg-[#244C38] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1a3829] transition-all"
                >
                  <MdAdd size={16} className="text-[#C9A45C]" />
                  <span>नयाँ उत्पादन थप्नुहोस् (Add Product)</span>
                </button>

                <button
                  onClick={handleResetDefaults}
                  className="flex items-center gap-1 rounded-full border border-stone-300 bg-stone-50 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 transition-colors"
                  title="Reset default demo items"
                >
                  <MdRestartAlt size={16} />
                  <span className="hidden md:inline">डेमो रिसेट</span>
                </button>
              </>
            )}

            <button
              onClick={handleLogout}
              className="flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100 transition-colors ml-auto sm:ml-0"
            >
              <MdLogout size={15} />
              <span>लगआउट</span>
            </button>
          </div>
        </div>

        {/* Status Notification Message */}
        {statusMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-xs font-bold text-emerald-800 border border-emerald-300 shadow-xs">
            <MdCheckCircle size={18} />
            <span>{statusMsg}</span>
          </div>
        )}

        <div role="tablist" aria-label="Admin sections" className="mb-6 flex gap-2 rounded-2xl border border-stone-200 bg-white p-2 shadow-xs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'products'}
            onClick={() => setActiveTab('products')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${activeTab === 'products' ? 'bg-[#244C38] text-white' : 'text-stone-600 hover:bg-stone-100'}`}
          >
            Products
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'orders'}
            onClick={() => setActiveTab('orders')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${activeTab === 'orders' ? 'bg-[#244C38] text-white' : 'text-stone-600 hover:bg-stone-100'}`}
          >
            Orders & Wholesale
          </button>
        </div>

        {activeTab === 'products' && (
          <>
        {/* Filter and Search Bar */}
        <div className="mb-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between rounded-2xl bg-white p-4 border border-stone-200 shadow-xs">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="उत्पादन वा ठेगाना खोज्नुहोस्..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 p-2 pl-9 text-xs text-[#303630] outline-none focus:border-[#244C38]"
            />
            <MdSearch className="absolute left-3 top-2.5 text-stone-400 text-base" />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-500 font-medium">वर्ग:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-stone-200 bg-stone-50 p-2 text-xs font-medium text-[#303630] outline-none focus:border-[#244C38]"
            >
              <option value="all">सबै (All Categories)</option>
              <option value="fruits">ताजा फलफूल (Fruits)</option>
              <option value="vegetables">ताजा तरकारी (Vegetables)</option>
              <option value="himalayan">हिमाली उत्पादनहरू (Himalayan)</option>
              <option value="organic_foods">प्राकृतिक खाद्यवस्तु (Organic Foods)</option>
              <option value="pulses_grains">दाल तथा अन्न (Pulses & Grains)</option>
              <option value="herbs_spices">जडीबुटी तथा मसला (Herbs & Spices)</option>
              <option value="ayurvedic">आयुर्वेदिक (Ayurvedic)</option>
            </select>
          </div>
        </div>

        {/* Products Table (Desktop) & Cards (Mobile) */}
        <div className="rounded-3xl border border-stone-200 bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-stone-700">
              <thead className="bg-[#244C38] text-white uppercase text-[10px] tracking-wider font-semibold">
                <tr>
                  <th className="p-3.5 pl-5">फोटो</th>
                  <th className="p-3.5">उत्पादनको नाम (नेपाली / English)</th>
                  <th className="p-3.5">वर्ग (Category)</th>
                  <th className="p-3.5">मूल्य (Price)</th>
                  <th className="p-3.5">परिमाण (Weight)</th>
                  <th className="p-3.5">उपलब्धता (Stock)</th>
                  <th className="p-3.5">उत्पत्ति (Origin)</th>
                  <th className="p-3.5 pr-5 text-right">कार्य (Actions)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-stone-50 transition-colors">
                    <td className="p-3 pl-5">
                      <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-stone-100 border border-stone-200">
                        <ProductImage product={p} sizes="48px" className="object-cover" />
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="font-bold text-stone-900">{p.nameNe}</div>
                      <div className="text-[11px] text-stone-500">{p.nameEn}</div>
                      {p.featured && (
                        <span className="inline-block mt-1 rounded bg-[#C9A45C]/20 px-1.5 py-0.5 text-[9px] font-bold text-[#806044]">
                          ★ Featured Grid
                        </span>
                      )}
                    </td>
                    <td className="p-3 font-medium text-stone-600">
                      {p.categoryNameNe}
                    </td>
                    <td className="p-3 font-bold text-[#244C38]">
                      रु. {p.price}
                    </td>
                    <td className="p-3 font-medium text-stone-600">
                      {p.weight}
                    </td>
                    <td className="p-3">
                      <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        p.availability === 'In Stock'
                          ? 'bg-emerald-100 text-emerald-800'
                          : p.availability === 'Seasonal'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {p.availability}
                      </span>
                    </td>
                    <td className="p-3 text-[11px] text-stone-500">
                      {p.originNe}
                    </td>
                    <td className="p-3 pr-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(p)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-100 text-stone-700 hover:bg-[#244C38] hover:text-white transition-colors"
                          title="सम्पादन गर्नुहोस् (Edit)"
                        >
                          <MdEdit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id, p.nameNe)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                          title="मेटाउनुहोस् (Delete)"
                        >
                          <MdDelete size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-stone-400">
          <p>
            Product changes are stored in Supabase; this device keeps a fallback cache if the database is unavailable.
          </p>
        </div>
          </>
        )}

        {activeTab === 'orders' && (
          <AdminOrdersPanel
            orders={orders}
            leads={wholesaleLeads}
            error={ordersError}
            onChangeStatus={handleOrderStatusChange}
          />
        )}
      </div>

      {/* 3. ADD / EDIT PRODUCT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsModalOpen(false)} />
          <div className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <h2 className="text-base font-bold text-[#244C38] font-heading">
                {editingProduct ? 'उत्पादन सम्पादन गर्नुहोस् (Edit Product)' : 'नयाँ उत्पादन थप्नुहोस् (Add New Product)'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-full p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              >
                <MdClose size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    नाम नेपालीमा (Nepali Name) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. मुस्ताङी स्याउ"
                    value={formNameNe}
                    onChange={(e) => setFormNameNe(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-[#303630] outline-none focus:border-[#244C38]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    नाम अंग्रेजीमा (English Name) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mustang Mountain Apple"
                    value={formNameEn}
                    onChange={(e) => setFormNameEn(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-[#303630] outline-none focus:border-[#244C38]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    वर्ग (Category) *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-[#303630] outline-none focus:border-[#244C38]"
                  >
                    <option value="fruits">ताजा फलफूल (Fruits)</option>
                    <option value="vegetables">ताजा तरकारी (Vegetables)</option>
                    <option value="himalayan">हिमाली उत्पादनहरू (Himalayan)</option>
                    <option value="organic_foods">प्राकृतिक खाद्यवस्तु (Organic Foods)</option>
                    <option value="pulses_grains">दाल तथा अन्न (Pulses & Grains)</option>
                    <option value="herbs_spices">जडीबुटी तथा मसला (Herbs & Spices)</option>
                    <option value="ayurvedic">आयुर्वेदिक (Ayurvedic)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    मूल्य रु. मा (Price Rs.) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="280"
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-[#303630] outline-none focus:border-[#244C38]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    परिमाण/साइज (Weight/Unit) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="1 kg / 500g / 100g"
                    value={formWeight}
                    onChange={(e) => setFormWeight(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-[#303630] outline-none focus:border-[#244C38]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    उपलब्धता (Availability)
                  </label>
                  <select
                    value={formAvailability}
                    onChange={(e) => setFormAvailability(e.target.value as ProductAvailability)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-[#303630] outline-none focus:border-[#244C38]"
                  >
                    <option value="In Stock">In Stock (स्टकमा उपलब्ध)</option>
                    <option value="Seasonal">Seasonal (मौसमी)</option>
                    <option value="Pre-order">Pre-order (अग्रिम अर्डर)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    स्रोत / उत्पत्ति (Origin Nepali)
                  </label>
                  <input
                    type="text"
                    placeholder="मुस्ताङ, नेपाल"
                    value={formOriginNe}
                    onChange={(e) => setFormOriginNe(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-[#303630] outline-none focus:border-[#244C38]"
                  />
                </div>
              </div>

              {/* Photo URL & Image Preview */}
              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  फोटोको URL (Image URL) *
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    required
                    placeholder="https://images.unsplash.com/..."
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    className="flex-1 rounded-xl border border-stone-300 p-2.5 text-[#303630] outline-none focus:border-[#244C38]"
                  />
                  {formImage && (
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-stone-200">
                      <ProductImage
                        product={{ image: formImage, nameEn: formNameEn || 'Image preview', category: formCategory }}
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
                <p className="mt-1 text-[10px] text-stone-400">
                  (You can paste any direct web image URL or /local-path)
                </p>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  विवरण नेपालीमा (Nepali Description)
                </label>
                <textarea
                  rows={2}
                  placeholder="उत्पादनको स्वाद, शुद्धता र विशेषता..."
                  value={formDescNe}
                  onChange={(e) => setFormDescNe(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 p-2 text-[#303630] outline-none focus:border-[#244C38]"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  विवरण अंग्रेजीमा (English Description)
                </label>
                <textarea
                  rows={2}
                  placeholder="Product highlights and benefits..."
                  value={formDescEn}
                  onChange={(e) => setFormDescEn(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 p-2 text-[#303630] outline-none focus:border-[#244C38]"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="featuredCheck"
                  checked={formFeatured}
                  onChange={(e) => setFormFeatured(e.target.checked)}
                  className="h-4 w-4 rounded text-[#244C38] focus:ring-[#244C38]"
                />
                <label htmlFor="featuredCheck" className="font-semibold text-stone-700 cursor-pointer">
                  गृहपृष्ठको विशेष ग्रिडमा देखाउनुहोस् (Show on Homepage Featured Grid)
                </label>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                >
                  रद्द गर्नुहोस् (Cancel)
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#244C38] px-5 py-2 text-xs font-bold text-white hover:bg-[#1a3829] shadow-sm"
                >
                  सुरक्षित गर्नुहोस् (Save Product)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
