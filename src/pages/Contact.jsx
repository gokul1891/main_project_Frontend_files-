import { useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

import contactHero from "../assets/contact-hero.jpg";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://main-project-backend-files.onrender.com/api/contact", formData);
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <div>
      <Header/>
      {/* ================= HERO ================= */}
      <section
        className="relative h-[320px] bg-cover bg-center"
        style={{ backgroundImage: `url(${contactHero})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

         <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-10">
          <p className="text-sm text-gray-600 mb-2">
            Home / <span className="text-[var(--primary)]">Contact</span>
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-[var(--primary)]">
Contact US          </h1>
        </div>


        <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-500"></div>
      </section>

      {/* ================= MAP ================= */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto rounded-lg overflow-hidden shadow">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=tirupur&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-[350px] border-0"
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* ================= CONTACT FORM + INFO ================= */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* FORM */}
          <div className="lg:col-span-2 bg-blue-900 p-8 rounded-lg text-white">
            <p className="tracking-widest text-sm text-blue-200 mb-2">
              GET IN TOUCH
            </p>
            <h2 className="text-3xl font-serif mb-6">Contact</h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="p-3 rounded bg-blue-800 text-white placeholder-blue-200 outline-none"
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="p-3 rounded bg-blue-800 text-white placeholder-blue-200 outline-none"
                required
              />
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="p-3 rounded bg-blue-800 text-white placeholder-blue-200 outline-none md:col-span-2"
                required
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
                rows="5"
                className="p-3 rounded bg-blue-800 text-white placeholder-blue-200 outline-none md:col-span-2"
                required
              ></textarea>

              <button
                type="submit"
                className="bg-blue-300 text-blue-900 font-semibold py-3 rounded hover:bg-blue-200 transition md:col-span-2"
              >
                SUBMIT
              </button>
            </form>
          </div>

          {/* INFO BOXES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {[
              { title: "EMERGENCY", value: "99524-04890\n96981-25979" },
              { title: "LOCATION", value: "TIRUPUR\nINDIA", dark: true },
              { title: "EMAIL", value: "anbuhospital@gmail.com" },
              { title: "WORKING HOURS", value: "Mon–Sun\n09:00–20:00\nEveryday" },
            ].map((item, i) => (
              <div
                key={i}
                className={`p-6 rounded-lg text-center ${
                  item.dark
                    ? "bg-blue-900 text-white"
                    : "bg-blue-100 text-blue-900"
                }`}
              >
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="whitespace-pre-line text-sm">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

   
      <Footer/>
    </div>
  );
}
