import React, { useState, useRef, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useInquiries } from "../hooks/useInquiries";
import { useAnalytics } from "../hooks/useAnalytics";
import { useActivityLogs } from "../hooks/useActivityLogs";
import { useProducts } from "../hooks/useProducts";
import { apiService } from "../services/apiService";
import { Category, Product, InspirationItem, HeroSlide } from "../types";

const AdminDashboard: React.FC = () => {
  /* ===================== HOOKS ===================== */
  const { inquiries, loading: inquiriesLoading, refresh: refreshInquiries } =
    useInquiries();
  const { products, loading: productsLoading, refresh: refreshProducts } =
    useProducts();
  const { logs, loading: logsLoading, refresh: refreshLogs } =
    useActivityLogs();
  const { visits } = useAnalytics();
  
  const [galleryItems, setGalleryItems] = useState<InspirationItem[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);

  /* ===================== STATES ===================== */
  const [activeSection, setActiveSection] = useState<
    "overview" | "products" | "enquiries" | "gallery" | "hero"
  >("overview");

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  
  // New State for Gallery/Hero Forms
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false);
  const [editingHeroSlide, setEditingHeroSlide] = useState<HeroSlide | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [businessSettings, setBusinessSettings] = useState<any>(null);

  /* ===================== FETCH SETTINGS ===================== */
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await apiService.getBusinessInfo();
        setBusinessSettings(data);
      } catch (err) {
        console.error("Business settings fetch failed");
      }
    };
    fetchSettings();
  }, []);

  const loading =
    inquiriesLoading || logsLoading || productsLoading || !businessSettings;

  const refreshAll = () => {
    refreshInquiries();
    refreshProducts();
    refreshLogs();
    refreshLogs();
    fetchGallery();
    fetchHero();
  };

  const fetchGallery = async () => {
    const data = await apiService.getGallery();
    setGalleryItems(data);
  };

  const fetchHero = async () => {
    const data = await apiService.getHeroSlides();
    setHeroSlides(data);
  };

  useEffect(() => {
    fetchGallery();
    fetchHero();
  }, []);

  /* ===================== PRODUCT HANDLERS ===================== */
  const openProductModal = (product: Product | null = null) => {
    setEditingProduct(product);
    setImagePreview(product?.image || "");
    setIsProductModalOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleProductSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const data = {
      name: formData.get("name") as string,
      category: formData.get("category") as Category,
      description: formData.get("description") as string,
      priceRange: formData.get("priceRange") as string,
      image:
        imagePreview ||
        "https://picsum.photos/seed/product/600/400",
    };

    try {
      if (editingProduct) {
        await apiService.updateProduct(editingProduct.id, data);
      } else {
        await apiService.createProduct(data);
      }

      setIsProductModalOpen(false);
      setEditingProduct(null);
      setImagePreview("");
      refreshAll();
    } catch (error) {
      console.error(error);
      alert("Product save failed. Check console for details.");
    }
  };

  /* ===================== GALLERY HANDLERS ===================== */
  const handleGallerySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      category: formData.get("category") as string,
      src: imagePreview || "https://picsum.photos/seed/gallery/600/600",
    };
    try {
      await apiService.addGalleryItem(data);
      setIsGalleryModalOpen(false);
      setImagePreview("");
      fetchGallery();
    } catch (error) {
      console.error(error);
      alert("Gallery upload failed. Too large image?");
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (confirm("Delete this image?")) {
      await apiService.deleteGalleryItem(id);
      fetchGallery();
    }
  };

  /* ===================== HERO HANDLERS ===================== */
  const openHeroModal = (slide: HeroSlide | null = null) => {
    setEditingHeroSlide(slide);
    setImagePreview(slide?.image || "");
    setIsHeroModalOpen(true);
  };

  const handleHeroSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      subtitle: formData.get("subtitle") as string,
      image: imagePreview || "https://picsum.photos/seed/hero/1200/600",
    };
    try {
      if (editingHeroSlide) {
        await apiService.updateHeroSlide(editingHeroSlide._id, data);
      } else {
        await apiService.addHeroSlide(data);
      }
      setIsHeroModalOpen(false);
      setEditingHeroSlide(null);
      setImagePreview("");
      fetchHero();
    } catch (error) {
      console.error(error);
      alert("Hero slide save failed.");
    }
  };

  const handleDeleteHero = async (id: string) => {
    if (confirm("Delete this slide?")) {
      await apiService.deleteHeroSlide(id);
      fetchHero();
    }
  };

  /* ===================== LOADING SCREEN ===================== */
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-bold text-sm uppercase tracking-widest">
            Loading Dashboard...
          </p>
        </div>
      </div>
    );
  }

  /* ===================== UI ===================== */
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">

      {/* ===================== SIDEBAR ===================== */}
      <aside
        className={`${
          isSidebarOpen ? "w-64" : "w-20"
        } bg-black text-white transition-all duration-300 flex flex-col`}
      >
        <div className="p-6 font-bold text-lg">
          {isSidebarOpen
            ? businessSettings?.name || "Admin"
            : "A"}
        </div>

        <nav className="flex-1 space-y-2 px-3">
          {["overview", "products", "enquiries", "gallery", "hero"].map((item) => (
            <button
              key={item}
              onClick={() =>
                setActiveSection(item as any)
              }
              className={`w-full py-2 rounded text-sm uppercase font-semibold ${
                activeSection === item
                  ? "bg-white text-black"
                  : "hover:bg-gray-700"
              }`}
            >
              {isSidebarOpen ? item : item[0].toUpperCase()}
            </button>
          ))}
        </nav>

        <button
          onClick={() =>
            setIsSidebarOpen(!isSidebarOpen)
          }
          className="p-4 text-sm bg-gray-900"
        >
          Toggle
        </button>
      </aside>

      {/* ===================== MAIN CONTENT ===================== */}
      <div className="flex-1 flex flex-col overflow-hidden">

        <header className="bg-white border-b p-6">
          <h2 className="text-2xl font-bold capitalize">
            {activeSection}
          </h2>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">

          {/* ===================== OVERVIEW ===================== */}
          {activeSection === "overview" && (
            <div className="grid md:grid-cols-2 gap-8">

              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-semibold mb-2">
                  Visitors Today
                </h3>
                <p className="text-3xl font-bold">
                  {visits}
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-semibold mb-4">
                  Activity Chart
                </h3>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={logs.slice(0, 7).map((_, i) => ({
                        name: `Day ${i + 1}`,
                        value: 5 + Math.random() * 10,
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#000"
                        fill="#ccc"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* ===================== PRODUCTS ===================== */}
          {activeSection === "products" && (
            <div>
              <button
                onClick={() => openProductModal()}
                className="mb-6 bg-black text-white px-4 py-2 rounded"
              >
                Add Product
              </button>

              <div className="bg-white rounded-xl shadow p-6">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="flex justify-between border-b py-3"
                  >
                    <span className="truncate flex-1 mr-4">{p.name}</span>
                    <button
                      onClick={() => openProductModal(p)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===================== ENQUIRIES ===================== */}
          {activeSection === "enquiries" && (
            <div className="bg-white rounded-xl shadow p-6">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="border-b py-3"
                >
                  <p className="font-semibold truncate">
                    {inq.customerName}
                  </p>
                  <p className="text-sm text-gray-500 truncate">
                    {inq.productInterest}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* ===================== GALLERY ===================== */}
          {activeSection === "gallery" && (
            <div>
              <button
                onClick={() => { setImagePreview(""); setIsGalleryModalOpen(true); }}
                className="mb-6 bg-black text-white px-4 py-2 rounded"
              >
                Add Image
              </button>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {galleryItems.map((item) => (
                  <div key={item.id || item._id} className="bg-white rounded-xl shadow overflow-hidden group relative">
                    <img src={item.src} alt={item.title} className="w-full h-40 object-cover" />
                    <div className="p-3">
                      <p className="font-bold text-sm truncate">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.category}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteGallery(item.id || item._id)}
                      className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===================== HERO ===================== */}
          {activeSection === "hero" && (
            <div>
              <button
                onClick={() => openHeroModal()}
                className="mb-6 bg-black text-white px-4 py-2 rounded"
              >
                Add Slide
              </button>
              <div className="space-y-4">
                {heroSlides.map((slide) => (
                  <div key={slide._id} className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img src={slide.image} alt={slide.title} className="w-24 h-16 object-cover rounded" />
                      <div>
                        <h4 className="font-bold">{slide.title}</h4>
                        <p className="text-sm text-gray-500">{slide.subtitle}</p>
                      </div>
                    </div>
                    <div className="space-x-2">
                      <button onClick={() => openHeroModal(slide)} className="text-blue-600">Edit</button>
                      <button onClick={() => handleDeleteHero(slide._id)} className="text-red-600">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ===================== PRODUCT MODAL ===================== */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-white w-full max-w-lg p-8 rounded-xl">
            <h3 className="text-xl font-bold mb-6">
              {editingProduct
                ? "Edit Product"
                : "Add Product"}
            </h3>

            <form
              onSubmit={handleProductSubmit}
              className="space-y-4"
            >
              <input
                name="name"
                required
                placeholder="Product Name"
                defaultValue={editingProduct?.name}
                className="w-full border p-2 rounded"
              />

              <input
                name="priceRange"
                required
                placeholder="Price Range"
                defaultValue={
                  editingProduct?.priceRange
                }
                className="w-full border p-2 rounded"
              />

              <textarea
                name="description"
                required
                placeholder="Description"
                defaultValue={
                  editingProduct?.description
                }
                className="w-full border p-2 rounded"
              />

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
              />

              <button
                type="submit"
                className="bg-black text-white w-full py-2 rounded"
              >
                Save
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ===================== GALLERY MODAL ===================== */}
      {isGalleryModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg p-8 rounded-xl">
            <h3 className="text-xl font-bold mb-6">Add Gallery Image</h3>
            <form onSubmit={handleGallerySubmit} className="space-y-4">
              <input name="title" required placeholder="Image Title" className="w-full border p-2 rounded" />
              <select name="category" required className="w-full border p-2 rounded">
                <option value="Mehendi">Mehendi</option>
                <option value="Haldi">Haldi</option>
                <option value="Outdoor">Outdoor</option>
                <option value="Evening">Evening</option>
              </select>
              <input type="file" onChange={handleImageChange} />
              {imagePreview && <img src={imagePreview} className="w-full h-32 object-cover rounded" />}
              <div className="flex gap-2">
                <button type="button" onClick={() => setIsGalleryModalOpen(false)} className="flex-1 border py-2 rounded">Cancel</button>
                <button type="submit" className="flex-1 bg-black text-white py-2 rounded">Upload</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================== HERO MODAL ===================== */}
      {isHeroModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg p-8 rounded-xl">
            <h3 className="text-xl font-bold mb-6">{editingHeroSlide ? "Edit Slide" : "Add Slide"}</h3>
            <form onSubmit={handleHeroSubmit} className="space-y-4">
              <input name="title" required placeholder="Main Title" defaultValue={editingHeroSlide?.title} className="w-full border p-2 rounded" />
              <input name="subtitle" required placeholder="Subtitle" defaultValue={editingHeroSlide?.subtitle} className="w-full border p-2 rounded" />
              <input type="file" onChange={handleImageChange} />
              {imagePreview && <img src={imagePreview} className="w-full h-32 object-cover rounded" />}
              <div className="flex gap-2">
                <button type="button" onClick={() => setIsHeroModalOpen(false)} className="flex-1 border py-2 rounded">Cancel</button>
                <button type="submit" className="flex-1 bg-black text-white py-2 rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
