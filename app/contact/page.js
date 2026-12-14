"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="space-y-10 py-4">
      <h1 className="text-4xl sm:text-5xl font-bold text-center">
        Get in Touch
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start pt-2">
        {/* Left Contact Details */}
        <div className="space-y-5 text-base sm:text-lg">
          <p className="font-medium">Drop a message below! 🌻</p>
          <p>
            <span className="font-bold">Email:</span>{" "}
            <a
              href="mailto:cassandrajoyce.arellano@hcdc.edu.ph"
              className="hover:underline"
            >
              cassandrajoyce.arellano@hcdc.edu.ph
            </a>
          </p>
          <p>
            <span className="font-bold">Location:</span> Holy Cross of Davao
            College, Sta. Ana Street
          </p>
        </div>

        {/* Right Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {submitted && (
            <div className="p-3 rounded-xl border-2 border-[#F5D659] bg-[#FAF7C7] text-sm font-medium">
              🌻 Thank you! Your message has been sent.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              required
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border-[4px] border-[#F5D659] bg-[#EDEEAD]/70 dark:bg-stone-800/80 placeholder-[#483A23]/70 dark:placeholder-[#FAF7C7]/70 focus:outline-none"
            />
            <input
              type="email"
              name="email"
              required
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border-[4px] border-[#F5D659] bg-[#EDEEAD]/70 dark:bg-stone-800/80 placeholder-[#483A23]/70 dark:placeholder-[#FAF7C7]/70 focus:outline-none"
            />
          </div>

          <textarea
            name="message"
            rows={6}
            required
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border-[5px] border-[#F5D659] bg-[#EDEEAD]/70 dark:bg-stone-800/80 placeholder-[#483A23]/70 dark:placeholder-[#FAF7C7]/70 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl btn-sunlight text-[#483A23] font-semibold shadow-sm hover:brightness-95 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}