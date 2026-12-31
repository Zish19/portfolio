"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { contact, siteMeta, socialLinks } from "@/data/portfolio";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  };

  return (
    <footer className="relative w-full py-12 md:py-16 px-6 border-t border-sec/10 text-center flex flex-col items-center">
      <motion.h2 
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.28 }}
        className="text-[clamp(32px,4.5vw,56px)] font-display font-normal uppercase leading-tight mb-6 text-sec"
      >
        Let&apos;s Build <span className="text-red">Something</span>
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-3">
        <motion.a 
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28, delay: 0.04 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          href={contact.emailHref}
          className="bg-red text-cream px-6 py-3 text-sm font-bold rounded-full uppercase tracking-widest inline-block cursor-pointer hover:bg-opacity-90 transition-all"
        >
          Get in touch
        </motion.a>
        <motion.button
          type="button"
          onClick={handleCopyEmail}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28, delay: 0.06 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          aria-live="polite"
          className="border border-sec/30 text-sec px-6 py-3 text-sm font-bold rounded-full uppercase tracking-widest inline-flex items-center gap-2 cursor-pointer hover:border-red hover:text-red transition-all"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Email
            </>
          )}
        </motion.button>
        <motion.a
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28, delay: 0.08 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          href={contact.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-sec/30 text-sec px-6 py-3 text-sm font-bold rounded-full uppercase tracking-widest inline-block cursor-pointer hover:border-red hover:text-red transition-all"
        >
          Resume
        </motion.a>
      </div>

      <p className="mt-3 text-sec/50 text-xs tracking-wide">{contact.email}</p>

      <div className="mt-10 flex flex-wrap justify-center gap-5 sm:gap-7 text-sec/60 font-semibold tracking-wide text-xs uppercase">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="hover:text-red transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
      
      <div className="mt-6 text-sec/35 text-xs">
        © <span suppressHydrationWarning>{year}</span> {siteMeta.name}. All rights reserved.
      </div>
    </footer>
  );
}
