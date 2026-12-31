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
    <footer className="relative w-full py-20 px-6 border-t border-sec/10 text-center flex flex-col items-center">
      <motion.h2 
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.28 }}
        className="text-[clamp(40px,8vw,100px)] font-display font-normal uppercase leading-none mb-10 text-sec"
      >
        Let&apos;s Build <br/> <span className="text-red">Something</span>
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-4">
        <motion.a 
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28, delay: 0.05 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={contact.emailHref}
          className="bg-red text-cream px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl font-bold rounded-full uppercase tracking-widest inline-block cursor-pointer hover:bg-opacity-90 transition-all"
        >
          Get in touch
        </motion.a>
        <motion.button
          type="button"
          onClick={handleCopyEmail}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28, delay: 0.07 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-live="polite"
          className="border border-sec/30 text-sec px-6 sm:px-8 py-4 sm:py-5 text-lg sm:text-xl font-bold rounded-full uppercase tracking-widest inline-flex items-center gap-2 cursor-pointer hover:border-red hover:text-red transition-all"
        >
          {copied ? (
            <>
              <Check className="w-5 h-5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-5 h-5" />
              Copy Email
            </>
          )}
        </motion.button>
        <motion.a
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28, delay: 0.09 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={contact.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-sec/30 text-sec px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl font-bold rounded-full uppercase tracking-widest inline-block cursor-pointer hover:border-red hover:text-red transition-all"
        >
          Resume
        </motion.a>
      </div>

      <p className="mt-4 text-sec/50 text-xs tracking-wide">{contact.email}</p>

      <div className="mt-16 flex flex-wrap justify-center gap-6 sm:gap-8 text-sec/60 font-semibold tracking-wide text-sm uppercase">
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
      
      <div className="mt-10 text-sec/30 text-xs">
        © <span suppressHydrationWarning>{year}</span> {siteMeta.name}. All rights reserved.
      </div>
    </footer>
  );
}
