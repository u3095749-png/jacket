import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  Check,
  Edit2,
  Package,
  Plus,
  RefreshCw,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  TrendingUp,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { JacketCategory, Product } from '../types';

export const AdminDashboardModal: React.FC = () => {
  const {
    isAdminOpen,
    setIsAdminOpen,
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    resetToDefaultCatalog,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'add' | 'orders'>('overview');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // New product form fields
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<JacketCategory>('leather');
  const [newPrice, setNewPrice] = useState<number>(18000);
  const [newOriginalPrice, setNewOriginalPrice] = useState<number>(24000);
  const [newImage, setNewImage] = useState('/src/assets/images/velora_leather_jacket_1798540104151.jpg');
  const [newDescription, setNewDescription] = useState('');
  const [newBadge, setNewBadge] = useState('New Release');
  const [newStock, setNewStock] = useState<number>(15);

  if (!isAdminOpen) return null;

  // Overview metrics
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalOrdersCount = orders.length;
  const totalCatalogCount = products.length;
  const lowStockCount = products.filter((p) => p.stockCount < 8).length;

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      showToast('Product title is required');
      return;
    }

    const categoryLabels: Record<JacketCategory, string> = {
      leather: 'Leather Jackets',
      puffer: 'Puffer Jackets',
      varsity: 'Varsity Jackets',
      denim: 'Denim Jackets',
      hooded: 'Hooded Jackets',
      coat: 'Winter Coats',
    };

    const discount =
      newOriginalPrice > newPrice
        ? Math.round(((newOriginalPrice - newPrice) / newOriginalPrice) * 100)
        : 0;

    addProduct({
      name: newName,
      category: newCategory,
      categoryLabel: categoryLabels[newCategory],
      price: Number(newPrice),
      originalPrice: Number(newOriginalPrice),
      discountPercent: discount,
      rating: 4.95,
      reviewsCount: 1,
      image: newImage,
      gallery: [newImage],
      badge: newBadge || undefined,
      description: newDescription || 'Crafted with signature Velora bespoke materials and antique copper hardware.',
      story: 'Artisan handcrafted outerwear from our master atelier.',
      features: ['Premium Handcrafted Construction', 'Antique Copper Hardwares', 'Satin Quilted Lining'],
      material: '100% Genuine Luxury Outerwear Material',
      lining: 'Silky Cupro Satin Lining',
      hardware: 'Custom Antiqued Burnt Copper Finishes',
      fit: 'European tailored silhouette',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Deep Teal', hex: '#082C2E' },
        { name: 'Burnt Copper', hex: '#B96F48' },
        { name: 'Charcoal Black', hex: '#111719' },
      ],
      inStock: true,
      stockCount: Number(newStock),
    });

    // Reset form
    setNewName('');
    setNewDescription('');
    setActiveTab('products');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    updateProduct(editingProduct);
    setEditingProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-300">
      <div className="relative w-full max-w-5xl rounded-3xl bg-[#061C20] border border-[#B96F48]/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-[#B96F48]/25 bg-[#082C2E]/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-editorial text-xl sm:text-2xl text-[#F4EBDD] font-medium">
                  Velora Admin Control Hub
                </h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#B96F48] text-white uppercase font-bold tracking-wider">
                  Storefront Mode
                </span>
              </div>
              <p className="text-xs text-[#D9B99A]/70">
                Manage luxury jacket catalog, prices, inventory, and customer orders in real-time
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAdminOpen(false)}
            className="p-1.5 rounded-full text-[#D9B99A] hover:text-white hover:bg-[#082C2E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 py-2.5 border-b border-[#B96F48]/20 bg-[#082C2E]/40 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-2">
            {[
              { id: 'overview', label: 'Analytics Overview', icon: TrendingUp },
              { id: 'products', label: `Manage Jackets (${products.length})`, icon: Boxes },
              { id: 'add', label: 'Add New Jacket', icon: Plus },
              { id: 'orders', label: `Customer Orders (${orders.length})`, icon: ShoppingBag },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setEditingProduct(null);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#B96F48] text-white shadow-sm'
                      : 'text-[#D9B99A]/80 hover:text-white hover:bg-[#082C2E]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={resetToDefaultCatalog}
            className="text-xs text-[#D69A72] hover:text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
            title="Restore default Velora initial products"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Default Catalog
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#082C2E]/70 border border-[#B96F48]/25 space-y-1">
                  <span className="text-xs text-[#D9B99A]/70 uppercase tracking-wider">Total Sales Volume</span>
                  <p className="font-mono text-2xl font-bold text-[#F4EBDD]">
                    Rs. {totalRevenue.toLocaleString()}
                  </p>
                  <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" /> Live LocalStorage Sync
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#082C2E]/70 border border-[#B96F48]/25 space-y-1">
                  <span className="text-xs text-[#D9B99A]/70 uppercase tracking-wider">Total Orders</span>
                  <p className="font-mono text-2xl font-bold text-[#F4EBDD]">{totalOrdersCount}</p>
                  <span className="text-[11px] text-[#D69A72]">Across Pakistan</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#082C2E]/70 border border-[#B96F48]/25 space-y-1">
                  <span className="text-xs text-[#D9B99A]/70 uppercase tracking-wider">Live Catalog Items</span>
                  <p className="font-mono text-2xl font-bold text-[#F4EBDD]">{totalCatalogCount}</p>
                  <span className="text-[11px] text-[#D9B99A]">6 Categories</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#082C2E]/70 border border-[#B96F48]/25 space-y-1">
                  <span className="text-xs text-[#D9B99A]/70 uppercase tracking-wider">Low Stock Alerts</span>
                  <p className="font-mono text-2xl font-bold text-amber-300">{lowStockCount}</p>
                  <span className="text-[11px] text-amber-300/80">&lt; 8 pieces remaining</span>
                </div>
              </div>

              {/* Quick Actions & Recent Orders Summary */}
              <div className="p-5 rounded-2xl bg-[#082C2E]/50 border border-[#B96F48]/20 space-y-4">
                <h3 className="font-editorial text-lg text-[#F4EBDD]">Recent Storefront Activity</h3>
                {orders.length === 0 ? (
                  <p className="text-xs text-[#D9B99A]/70 py-4">
                    No customer orders placed yet. Place a test order through the storefront checkout to see it appear here!
                  </p>
                ) : (
                  <div className="divide-y divide-[#B96F48]/15">
                    {orders.slice(0, 4).map((ord) => (
                      <div key={ord.id} className="py-2.5 flex items-center justify-between text-xs">
                        <div>
                          <span className="font-mono font-bold text-[#F4EBDD]">{ord.id}</span>
                          <span className="text-[#D9B99A] ml-2 font-medium">{ord.customerName}</span>
                          <span className="text-[#D9B99A]/60 block text-[11px]">
                            {ord.city} · {ord.createdAt} · {ord.items.length} jackets
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-bold text-[#D69A72] block">
                            Rs. {ord.total.toLocaleString()}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-medium">
                            {ord.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS LIST & EDIT */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              {editingProduct ? (
                <form onSubmit={handleSaveEdit} className="p-5 rounded-2xl bg-[#082C2E] border border-[#B96F48] space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-editorial text-lg text-[#F4EBDD]">
                      Editing: {editingProduct.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="text-xs text-[#D9B99A] hover:underline"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-[#F4EBDD] mb-1">Product Title</label>
                      <input
                        type="text"
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                      />
                    </div>

                    <div>
                      <label className="block text-[#F4EBDD] mb-1">Price in PKR</label>
                      <input
                        type="number"
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                        className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                      />
                    </div>

                    <div>
                      <label className="block text-[#F4EBDD] mb-1">Original Price (Strikethrough)</label>
                      <input
                        type="number"
                        value={editingProduct.originalPrice}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, originalPrice: Number(e.target.value) })
                        }
                        className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                      />
                    </div>

                    <div>
                      <label className="block text-[#F4EBDD] mb-1">Stock Count</label>
                      <input
                        type="number"
                        value={editingProduct.stockCount}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, stockCount: Number(e.target.value) })
                        }
                        className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#B96F48] text-white text-xs font-semibold tracking-wide shadow-md"
                  >
                    Save Changes to Catalog
                  </button>
                </form>
              ) : null}

              <div className="divide-y divide-[#B96F48]/15 bg-[#082C2E]/60 rounded-2xl border border-[#B96F48]/25 overflow-hidden">
                {products.map((prod) => (
                  <div key={prod.id} className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-14 h-14 object-contain rounded-xl bg-[#061C20] p-1 border border-[#B96F48]/20 shrink-0"
                      />
                      <div>
                        <h4 className="font-editorial text-sm font-medium text-[#F4EBDD]">{prod.name}</h4>
                        <span className="text-[11px] text-[#D69A72]">{prod.categoryLabel}</span>
                        <div className="flex items-center gap-3 text-xs mt-0.5">
                          <span className="font-mono text-[#F4EBDD] font-bold">
                            Rs. {prod.price.toLocaleString()}
                          </span>
                          <span className="text-[11px] text-[#D9B99A]/60">Stock: {prod.stockCount}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingProduct(prod)}
                        className="p-2 rounded-lg bg-[#061C20] text-[#D69A72] hover:text-white border border-[#B96F48]/30 transition-colors"
                        title="Edit product"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteProduct(prod.id)}
                        className="p-2 rounded-lg bg-[#061C20] text-red-400 hover:text-red-300 border border-red-500/30 transition-colors"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ADD NEW PRODUCT */}
          {activeTab === 'add' && (
            <form onSubmit={handleCreateProduct} className="p-6 rounded-2xl bg-[#082C2E]/70 border border-[#B96F48]/30 space-y-4">
              <h3 className="font-editorial text-xl text-[#F4EBDD]">Add New Luxury Jacket to Storefront</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[#F4EBDD] mb-1">Jacket Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. The Monarch Cashmere Biker"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    required
                    className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40 focus:border-[#B96F48]"
                  />
                </div>

                <div>
                  <label className="block text-[#F4EBDD] mb-1">Category *</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as JacketCategory)}
                    className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                  >
                    <option value="leather">Leather Jackets</option>
                    <option value="puffer">Puffer Jackets</option>
                    <option value="varsity">Varsity Jackets</option>
                    <option value="denim">Denim Jackets</option>
                    <option value="hooded">Hooded Jackets</option>
                    <option value="coat">Winter Coats</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#F4EBDD] mb-1">Selling Price (PKR) *</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    required
                    className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                  />
                </div>

                <div>
                  <label className="block text-[#F4EBDD] mb-1">Original Price (PKR)</label>
                  <input
                    type="number"
                    value={newOriginalPrice}
                    onChange={(e) => setNewOriginalPrice(Number(e.target.value))}
                    className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                  />
                </div>

                <div>
                  <label className="block text-[#F4EBDD] mb-1">Product Photograph (Select Preset or URL)</label>
                  <select
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                  >
                    <option value="/src/assets/images/velora_leather_jacket_1798540104151.jpg">Italian Leather Biker</option>
                    <option value="/src/assets/images/velora_puffer_jacket_1798540104056.jpg">Ivory Quilted Down Puffer</option>
                    <option value="/src/assets/images/velora_varsity_jacket_1798540105202.jpg">Varsity Bomber Jacket</option>
                    <option value="/src/assets/images/velora_denim_jacket_1798540105144.jpg">Artisan Selvedge Denim</option>
                    <option value="/src/assets/images/velora_hooded_jacket_1798540105113.jpg">Polar Sherpa Hooded</option>
                    <option value="/src/assets/images/velora_winter_coat_1798540105930.jpg">Cashmere Wool Overcoat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#F4EBDD] mb-1">Badge Tag</label>
                  <input
                    type="text"
                    value={newBadge}
                    placeholder="e.g. Atelier Edition, Limited Run"
                    onChange={(e) => setNewBadge(e.target.value)}
                    className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#F4EBDD] mb-1 text-xs">Description</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  placeholder="Enter detailed description of craftsmanship, silhouette, and hardware..."
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full bg-[#061C20] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/40"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] text-white text-xs font-semibold tracking-wide shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Publish Jacket to Catalog</span>
              </button>
            </form>
          )}

          {/* TAB 4: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-16 bg-[#082C2E]/40 rounded-2xl border border-[#B96F48]/20">
                  <Package className="w-12 h-12 text-[#D69A72]/50 mx-auto mb-2" />
                  <h3 className="font-editorial text-lg text-[#F4EBDD]">No Orders Recorded Yet</h3>
                  <p className="text-xs text-[#D9B99A]/70">
                    Orders placed via Cash on Delivery or WhatsApp will automatically register here.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#B96F48]/15 bg-[#082C2E]/60 rounded-2xl border border-[#B96F48]/25 overflow-hidden">
                  {orders.map((order) => (
                    <div key={order.id} className="p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-sm text-[#F4EBDD]">{order.id}</span>
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#B96F48]/20 text-[#D69A72] border border-[#B96F48]/30 font-medium">
                            {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'WhatsApp Order'}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-base font-bold text-[#D69A72]">
                            Rs. {order.total.toLocaleString()}
                          </span>
                          <span className="text-xs text-[#D9B99A]/60">{order.createdAt}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#D9B99A]/80 bg-[#061C20]/50 p-3 rounded-xl">
                        <div>
                          <strong className="text-[#F4EBDD]">Customer:</strong> {order.customerName} ({order.phone})
                        </div>
                        <div>
                          <strong className="text-[#F4EBDD]">City & Address:</strong> {order.address}, {order.city}
                        </div>
                      </div>

                      <div className="space-y-1 text-xs">
                        <span className="text-[11px] text-[#D69A72] uppercase font-semibold">Items Ordered:</span>
                        <div className="flex flex-wrap gap-2">
                          {order.items.map((item, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 rounded bg-[#082C2E] border border-[#B96F48]/20 text-[11px] text-[#F4EBDD]"
                            >
                              {item.product.name} ({item.selectedSize}, {item.selectedColor}) x{item.quantity}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
