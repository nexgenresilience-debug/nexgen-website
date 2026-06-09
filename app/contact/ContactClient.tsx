"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Hash, FileText } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactClient() {
  const details = [
    {
      icon: Phone,
      label: "Phone",
      content: (
        <div className="space-y-1">
          <a href="tel:+254725618366" className="block text-gray-700 hover:text-[#0D1B4B] transition-colors">
            +254 725 618 366
          </a>
          <a href="tel:+252615588662" className="block text-gray-700 hover:text-[#0D1B4B] transition-colors">
            +252 61 558 8662
          </a>
        </div>
      ),
    },
    {
      icon: Mail,
      label: "Email",
      content: (
        <a href="mailto:nexgenresilience@gmail.com" className="text-gray-700 hover:text-[#0D1B4B] transition-colors">
          nexgenresilience@gmail.com
        </a>
      ),
    },
    {
      icon: MapPin,
      label: "Location",
      content: <span className="text-gray-700">Hodan, Mogadishu, Somalia</span>,
    },
    {
      icon: Hash,
      label: "Registration No",
      content: <span className="text-gray-700">X21ANZJ</span>,
    },
    {
      icon: FileText,
      label: "UBI / LAG",
      content: <span className="text-gray-700">49240824864</span>,
    },
  ];

  return (
    <>
      <section
        className="relative py-24 text-white overflow-hidden"
        style={{ backgroundColor: "#0D1B4B" }}
      >
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&auto=format&fit=crop"
            alt="Contact and communication"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: "#A8C800" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#A8C800" }}>
              Reach Out
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight">
              Get <span style={{ color: "#A8C800" }}>In Touch</span>
            </h1>
            <p className="mt-4 text-white/70 max-w-2xl text-lg">
              Ready to discuss your project? We&apos;d love to hear from you.
              Expect a response within 2 business days.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            {/* Left: Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="text-2xl font-extrabold mb-1" style={{ color: "#0D1B4B" }}>
                  NexGen Resilience Consulting Company
                </h2>
                <p className="text-sm font-semibold" style={{ color: "#A8C800" }}>
                  Managing Director: Hassan Abdirizack Mohamed
                </p>
              </div>

              <div className="space-y-5">
                {details.map(({ icon: Icon, label, content }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "#0D1B4B" }}
                    >
                      <Icon size={16} color="#A8C800" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide mb-0.5" style={{ color: "#0D1B4B" }}>
                        {label}
                      </p>
                      <div className="text-sm">{content}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div
                className="rounded-xl overflow-hidden h-48 flex items-center justify-center text-sm font-semibold border-2"
                style={{ backgroundColor: "#0D1B4B", borderColor: "#A8C800", color: "#A8C800" }}
              >
                📍 Hodan, Mogadishu, Somalia
              </div>
            </motion.div>

            {/* Right: Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3 bg-white rounded-2xl shadow-md border border-gray-100 p-8"
            >
              <h3 className="text-xl font-extrabold mb-6" style={{ color: "#0D1B4B" }}>
                Send Us an Inquiry
              </h3>
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
