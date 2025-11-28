import React, { useState } from "react";
import { toast } from "sonner";
import { FiTruck, FiPackage, FiCheckCircle } from "react-icons/fi";

import paneerImg from "/paneer.png";
import gheeImg from "/ghee.png";
import butterImg from "/butter.png";
import milkImg from "/milk.png";
import curdImg from "/curd.jpeg";
import lassiImg from "/lassi.png";

import EventSection from "../componant/EventSection";
import Meta from "../Seo/Meta";

const ACCENT = "#6082B6";

const Order = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [selectedProducts, setSelectedProducts] = useState([]);

  const products = [
    { name: "Fresh Milk (1L)", image: milkImg, tag: "Daily Essential" },
    { name: "Premium Paneer (250g)", image: paneerImg, tag: "Best Seller" },
    { name: "Pure Ghee (500g)", image: gheeImg, tag: "Premium" },
    { name: "Fresh Butter (200g)", image: butterImg, tag: "Rich & Creamy" },
    { name: "Creamy Curd (500g)", image: curdImg, tag: "Matka Style" },
    { name: "Sweet Lassi (500ml)", image: lassiImg, tag: "Summer Favourite" },
  ];

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleProductClick = (productName) => {
    setSelectedProducts((prev) => {
      const exist = prev.find((p) => p.name === productName);
      if (exist) {
        return prev.filter((p) => p.name !== productName);
      }
      return [...prev, { name: productName, quantity: 1 }];
    });
  };

  const handleQuantityChange = (productName, value) => {
    const qty = Math.max(1, Number(value) || 1);
    setSelectedProducts((prev) =>
      prev.map((item) =>
        item.name === productName ? { ...item, quantity: qty } : item
      )
    );
  };

  const isProductSelected = (name) =>
    selectedProducts.some((p) => p.name === name);

  const getProductQuantity = (name) => {
    const item = selectedProducts.find((p) => p.name === name);
    return item ? item.quantity : 1;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedProducts.length === 0) {
      toast.error("Please select at least one product.");
      return;
    }

    const { name, email, phone, address, city, pincode } = formData;

    const productMessage = selectedProducts
      .map((p) => `• ${p.name} x ${p.quantity}`)
      .join("\n");

    const whatsapp = "919016875914";

    const text = `
🧾 *New Dairy Order*

👤 *Name:* ${name}
📧 *Email:* ${email}
📞 *Phone:* ${phone}

📦 *Products:*
${productMessage}

📍 *Address:*
${address}
${city} - ${pincode}

Thank you!
    `.trim();

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );

    toast.success("Redirecting to WhatsApp...");

    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      pincode: "",
    });

    setSelectedProducts([]);
  };

  return (
    <>
      <Meta
        title="Order Fresh Dairy Online | Kanha Dairy Surat"
        description="Order fresh milk, paneer, curd, butter and ghee online with same-day delivery."
        canonical="https://yourdomain.com/order"
        ogImage="https://you.com/assets/og-order.jpg"
      />

      <div className="min-h-screen bg-slate-50 mt-15">

        {/* HEADER */}
        <section className="relative w-full bg-gradient-to-br from-[#EEE7DC] via-white to-[#6082B6]">
          <div className="hidden lg:block absolute inset-0">
            <img
              src="https://res.cloudinary.com/duji9wpsp/image/upload/v1763975131/2_dswwmm.png"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/25" />
          </div>

          <div className="relative flex flex-col items-center text-center px-4 py-10 md:py-14 lg:py-16">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs md:text-sm bg-white/60 lg:bg-black/20 backdrop-blur-sm text-slate-900 lg:text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse"></span>
              Fresh dairy • Same-day delivery
            </span>

            <h1 className="mt-4 text-3xl md:text-5xl font-bold text-slate-900 lg:text-white drop-shadow-xl">
              Place Your Dairy Order
            </h1>

            <p className="text-sm md:text-lg max-w-2xl mt-3 text-slate-700 lg:text-blue-100">
              Choose your favourite products and complete your order directly on WhatsApp.
            </p>
          </div>
        </section>

        {/* ORDER FORM + PRODUCT LIST */}
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">

              {/* LEFT FORM */}
              <div className="bg-white rounded-3xl shadow-xl border border-slate-100/70 overflow-hidden">
                <div className="px-6 pt-6 md:px-8 md:pt-8 pb-2 border-b border-slate-100">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Step 1
                  </p>
                  <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
                    Enter Delivery Details
                  </h2>
                </div>

                <div className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block text-slate-800">
                          Full Name
                        </label>
                        <input
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block text-slate-800">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-800">
                        Phone (WhatsApp)
                      </label>
                      <input
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-800">
                        Address
                      </label>
                      <textarea
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200"
                      ></textarea>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block text-slate-800">
                          City
                        </label>
                        <input
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block text-slate-800">
                          Pincode
                        </label>
                        <input
                          name="pincode"
                          required
                          value={formData.pincode}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200"
                        />
                      </div>
                    </div>

                    {/* SELECTED PRODUCTS */}
                    <div>
                      <label className="text-sm font-medium mb-2 block text-slate-800">
                        Your Order
                      </label>

                      {selectedProducts.length === 0 ? (
                        <p className="text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-200 rounded-xl px-4 py-3">
                          No products selected yet.
                        </p>
                      ) : (
                        <div className="space-y-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 max-h-40 overflow-y-auto">
                          {selectedProducts.map((item) => (
                            <div key={item.name} className="flex justify-between text-sm">
                              <p>{item.name}</p>
                              <input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) =>
                                  handleQuantityChange(item.name, e.target.value)
                                }
                                className="w-16 px-2 py-1 border rounded-lg"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-2xl font-semibold text-white shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${ACCENT}, #4d6891)`,
                      }}
                    >
                      Place Order on WhatsApp
                    </button>

                  </form>
                </div>
              </div>

              {/* RIGHT SIDE — PRODUCT SELECTION */}
              <div className="space-y-8">
                <div className="bg-white rounded-3xl shadow-xl border border-slate-100/70 p-6 md:p-8">

                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-1">
                    Step 2
                  </p>
                  <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
                    Tap to choose products
                  </h2>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
                    {products.map((p) => {
                      const active = isProductSelected(p.name);
                      const qty = getProductQuantity(p.name);

                      return (
                        <button
                          key={p.name}
                          type="button"
                          onClick={() => handleProductClick(p.name)}
                          className={`relative bg-slate-50 rounded-2xl border p-4 transition hover:-translate-y-1 hover:shadow ${
                            active
                              ? "border-[rgba(96,130,182,0.9)] ring-2 ring-[rgba(96,130,182,0.3)] bg-white"
                              : "border-slate-200"
                          }`}
                        >
                          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 mb-3">
                            <img
                              src={p.image}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <h3 className="text-sm font-semibold text-slate-900 line-clamp-2">
                            {p.name}
                          </h3>

                          <div className="mt-2 flex justify-between text-[11px]">
                            <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                              {p.tag}
                            </span>

                            {active && (
                              <span className="text-[rgba(96,130,182,1)] flex items-center gap-1">
                                <FiCheckCircle className="text-xs" />
                                {`x${qty}`}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* WHY ORDER */}
                <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative">
                  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] bg-[length:18px_18px]"></div>

                  <div className="relative">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <FiCheckCircle className="text-sm" /> Why order from us?
                    </h3>
                    <ul className="space-y-3 text-sm text-slate-100">
                      <li className="flex gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 mt-1"></span>
                        Fresh dairy delivered every morning.
                      </li>
                      <li className="flex gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 mt-1"></span>
                        100% quality checked before dispatch.
                      </li>
                      <li className="flex gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 mt-1"></span>
                        Flexible daily subscription.
                      </li>
                      <li className="flex gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 mt-1"></span>
                        Free delivery above ₹500.
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* DELIVERY INFO */}
        <section className="py-12 md:py-16 bg-slate-100 border-t border-slate-200/70">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
              Delivery Information
            </h2>

            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-white rounded-2xl shadow-md p-7 text-center hover:-translate-y-1 hover:shadow-lg transition">
                <FiTruck className="text-5xl mx-auto mb-4" style={{ color: ACCENT }} />
                <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
                <p className="text-slate-600 text-sm">
                  Same-day delivery on orders placed before 8 PM.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-7 text-center hover:-translate-y-1 hover:shadow-lg transition">
                <FiPackage className="text-5xl mx-auto mb-4" style={{ color: ACCENT }} />
                <h3 className="text-lg font-semibold mb-2">Safe Packaging</h3>
                <p className="text-slate-600 text-sm">
                  Temperature-controlled transport keeps products fresh.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-7 text-center hover:-translate-y-1 hover:shadow-lg transition">
                <FiCheckCircle className="text-5xl mx-auto mb-4" style={{ color: ACCENT }} />
                <h3 className="text-lg font-semibold mb-2">Quality Checked</h3>
                <p className="text-slate-600 text-sm">
                  Every batch tested and verified before delivery.
                </p>
              </div>
            </div>
          </div>
        </section>

        <EventSection />

      </div>
    </>
  );
};

export default Order;
