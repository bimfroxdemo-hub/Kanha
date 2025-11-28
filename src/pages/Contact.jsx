import React, { useState } from "react";
import { toast } from "sonner";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiStar
} from "react-icons/fi";
import EventSection from "../componant/EventSection";
import Meta from "../Seo/Meta";

const ACCENT = "#6082B6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent successfully! We will get back to you soon.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <>
      <Meta
        title="Contact Kanha Dairy — Surat | Call +91 9016875914"
        description="Contact Kanha Dairy for queries, bulk orders, events and daily dairy supply."
        canonical="https://yourdomain.com/contact"
        ogImage="https://you.com/assets/og-contact.jpg"
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 ">

        {/* HERO SECTION */}
        <section className="relative w-full bg-gradient-to-br from-[#EEE7DC] via-white to-[#6082B6]">
          <div className="hidden lg:block absolute inset-0">
            <img
              src="https://res.cloudinary.com/duji9wpsp/image/upload/v1763975132/3_lmcuwj.png"
              alt="Contact Banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          <div className="relative flex justify-center items-center px-4 py-8 md:py-14 lg:py-16">
            <div className="text-center max-w-2xl mt-5">
              <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 lg:text-white drop-shadow-md">
                Contact Us
              </h1>

              <p className="mt-3 text-sm md:text-base lg:text-lg text-slate-700 lg:text-blue-100 max-w-xl mx-auto">
                Have a question, bulk order, or special request? Our team will get back to you as soon as possible.
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3 text-[11px] md:text-sm">

                <span className="inline-flex items-center gap-2 rounded-full bg-white/60 lg:bg-black/20 px-3 py-1 backdrop-blur text-slate-900 lg:text-white">
                  <FiClock className="w-4 h-4" />
                  Daily fresh supply
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-white/60 lg:bg-black/20 px-3 py-1 backdrop-blur text-slate-900 lg:text-white">
                  <FiStar className="w-4 h-4" />
                  Event & party support
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/40 lg:bg-black/10 px-4 py-1 text-xs md:text-sm font-medium backdrop-blur text-slate-900 lg:text-white">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  We’re here to help you, every day.
                </span>

              </div>
            </div>
          </div>
        </section>

        {/* INFO + FORM */}
        <section className="py-12 md:py-20">
          <div className="max-w-6xl mx-auto px-4">

            <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">

              {/* LEFT: CONTACT INFO */}
              <div className="space-y-6 slide-up">

                <div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">Get in touch</h2>
                  <p className="text-gray-600 mb-4 text-sm md:text-base">
                    Call, email, or visit us — we’re always happy to assist with orders, subscriptions and events.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">

                  {/* PHONE */}
                  <div className="relative group">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-100/70 to-blue-50 opacity-0 group-hover:opacity-100 transition" />
                    <div className="relative bg-white/90 rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6 flex gap-4 backdrop-blur group-hover:shadow-md">
                      <div className="shrink-0 rounded-xl bg-blue-50 p-3">
                        <FiPhone className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                        <p className="text-gray-600 text-sm md:text-base">+91 9016875914</p>
                      </div>
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div className="relative group">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-100/70 to-blue-50 opacity-0 group-hover:opacity-100 transition" />
                    <div className="relative bg-white/90 rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6 flex gap-4 backdrop-blur group-hover:shadow-md">
                      <div className="shrink-0 rounded-xl bg-blue-50 p-3">
                        <FiMail className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                        <p className="text-gray-600 text-sm md:text-base break-all">
                          upadhyaysubhansh4@gmail.com
                        </p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* ADDRESS */}
                <div className="relative group">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-50 to-blue-50 opacity-0 group-hover:opacity-100 transition" />
                  <div className="relative bg-white/90 rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6 flex gap-4 backdrop-blur group-hover:shadow-md">
                    <div className="shrink-0 rounded-xl bg-blue-50 p-3">
                      <FiMapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                      <p className="text-gray-600 text-sm md:text-base">
                        B-6, Sai Poojan Residency  
                        Godadra, Udhana, Surat  
                        Gujarat 395012
                      </p>
                    </div>
                  </div>
                </div>

                {/* BUSINESS HOURS */}
                <div className="relative group">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-50 to-blue-50 opacity-0 group-hover:opacity-100 transition" />
                  <div className="relative bg-white/90 rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6 flex gap-4 backdrop-blur group-hover:shadow-md">
                    <div className="shrink-0 rounded-xl bg-blue-50 p-3">
                      <FiClock className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Business Hours</h3>
                      <p className="text-gray-600 text-sm md:text-base">
                        Mon – Sat: 6:00 AM – 8:00 PM
                      </p>
                      <p className="text-gray-600 text-sm md:text-base">
                        Sunday: 7:00 AM – 6:00 PM
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* RIGHT: FORM */}
              <div className="slide-up" style={{ animationDelay: "0.2s" }}>
                <div className="bg-white/95 rounded-2xl border border-gray-100 shadow-xl p-6 md:p-8 backdrop-blur hover:shadow-2xl transition">

                  <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">
                    Send us a message
                  </h2>
                  <p className="text-gray-500 text-sm mb-6">
                    Share your enquiry or feedback and we’ll respond shortly.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">

                    {/* NAME + EMAIL */}
                    <div className="grid md:grid-cols-2 gap-4 md:gap-5">
                      <div>
                        <label className="block text-xs md:text-sm font-medium mb-2 text-gray-800">Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div>
                        <label className="block text-xs md:text-sm font-medium mb-2 text-gray-800">Email</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    {/* PHONE + SUBJECT */}
                    <div className="grid md:grid-cols-2 gap-4 md:gap-5">
                      <div>
                        <label className="block text-xs md:text-sm font-medium mb-2 text-gray-800">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>

                      <div>
                        <label className="block text-xs md:text-sm font-medium mb-2 text-gray-800">Subject</label>
                        <input
                          type="text"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
                          placeholder="How can we help you?"
                        />
                      </div>
                    </div>

                    {/* MESSAGE */}
                    <div>
                      <label className="block text-xs md:text-sm font-medium mb-2 text-gray-800">
                        Message
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 text-sm md:text-base resize-none md:resize-y"
                        placeholder="Tell us more about your requirement..."
                      />
                    </div>

                    {/* SUBMIT BUTTON */}
                    <button
                      type="submit"
                      className="w-full py-3 md:py-3.5 rounded-xl text-white font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
                      style={{
                        background: `linear-gradient(135deg, ${ACCENT}, #3b5ba0)`
                      }}
                    >
                      Send Message
                    </button>

                    <p className="text-[11px] md:text-xs text-gray-400 text-center">
                      By submitting this form, you agree to be contacted regarding your enquiry.
                    </p>

                  </form>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EVENTS */}
        <EventSection />

        {/* MAP */}
        <section className="py-12 md:py-20 bg-gray-100">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 md:mb-3 text-center text-gray-900">
              Find Us
            </h2>
            <p className="text-center text-gray-600 text-sm md:text-base mb-6 md:mb-8">
              Visit our location pinned on the map below.
            </p>

            <div className="rounded-2xl overflow-hidden shadow-lg h-72 md:h-96 border border-gray-200 bg-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!4v1763983517083!6m8!1m7!1sGY9KKrgDo_qigq3k5SeGSw!2m2!1d21.16383478966851!2d72.86636435383433!3f174.34000303893842!4f2.799469122071713!5f0.7820865974627469"
                width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
                allowFullScreen
                title="Sai Poojan Residency - Kanha Dairy Location"
              ></iframe>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default Contact;
