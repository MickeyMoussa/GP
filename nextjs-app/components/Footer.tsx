import Link from 'next/link';
import { FaInstagram, FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    {
      href: "https://x.com/KFUPMGaming",
      label: "X (Twitter)",
      icon: (
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    {
      href: "https://www.instagram.com/kfupmgaming/",
      label: "Instagram",
      icon: <FaInstagram size={20} />
    },
    {
      href: "https://www.linkedin.com/company/kfupmgamingplus/",
      label: "LinkedIn",
      icon: <FaLinkedin size={20} />
    },
    {
      href: "https://www.tiktok.com/@kfupmgaming",
      label: "TikTok",
      icon: (
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.5 3a1 1 0 0 0-1 1v9.5a3.5 3.5 0 1 1-3.5-3.5 1 1 0 1 0 0-2 5.5 5.5 0 1 0 5.5 5.5V8.3a5.7 5.7 0 0 0 3 0V6.8a3.7 3.7 0 0 1-3-3.7V4a1 1 0 0 0-1-1z"/>
        </svg>
      )
    }
  ];
  
  return (
    <footer id="contact" className="bg-dark-bg py-16 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-paradise/30 to-transparent"></div>
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-paradise/5 blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-paradise/5 blur-[100px]"></div>
      
      <div className="pt-16 mt-[-4rem] invisible"></div> {/* Spacing for navbar */}
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main content */}
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div 
            className="text-center md:text-right"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="inline-block mb-6 group">
              <motion.img 
                src="/gaming-plus-kfupm-logo.png" 
                alt="Gaming Plus KFUPM Logo" 
                className="h-20 w-auto drop-shadow-[0_0_8px_rgba(239,58,93,0.3)] group-hover:drop-shadow-[0_0_12px_rgba(239,58,93,0.5)] transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </Link>
            <motion.div 
              className="bg-gray-800/40 backdrop-blur-sm p-4 rounded-lg border border-white/5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <p className="text-gray-300 font-cairo leading-relaxed">
                الحدث الاحترافي الأول من نوعه في المملكة لتطوير مهارات صناعة وتطوير الألعاب
              </p>
            </motion.div>
          </motion.div>
            {/* Quick Links */}
          <motion.div 
            className="text-center md:text-right"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="relative mb-8">
              <h3 className="text-white font-cairo text-xl font-bold relative inline-block">
                روابط سريعة
              </h3>
              <motion.span 
                className="absolute -bottom-2 right-0 h-1 bg-paradise rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 40 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.3 }}
              ></motion.span>
            </div>
            
            <ul className="space-y-4">
              <motion.li 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <Link 
                  href="/" 
                  className="text-gray-300 hover:text-paradise transition-all duration-300 font-cairo flex items-center justify-start gap-2 group"
                >
                  <span className="inline-block w-0 h-0.5 bg-paradise group-hover:w-4 transition-all duration-300"></span>
                  الرئيسية
                </Link>
              </motion.li>
              <motion.li 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                <Link 
                  href="#game-dev" 
                  className="text-gray-300 hover:text-paradise transition-all duration-300 font-cairo flex items-center justify-start gap-2 group"
                >
                  <span className="inline-block w-0 h-0.5 bg-paradise group-hover:w-4 transition-all duration-300"></span>
                  تطوير الألعاب
                </Link>
              </motion.li>
              <motion.li 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                <Link 
                  href="#content" 
                  className="text-gray-300 hover:text-paradise transition-all duration-300 font-cairo flex items-center justify-start gap-2 group"
                >
                  <span className="inline-block w-0 h-0.5 bg-paradise group-hover:w-4 transition-all duration-300"></span>
                  صناعة المحتوى
                </Link>
              </motion.li>
              <motion.li 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.3, delay: 0.6 }}
              >
                <Link 
                  href="#about" 
                  className="text-gray-300 hover:text-paradise transition-all duration-300 font-cairo flex items-center justify-start gap-2 group"
                >
                  <span className="inline-block w-0 h-0.5 bg-paradise group-hover:w-4 transition-all duration-300"></span>
                  من نحن
                </Link>
              </motion.li>
            </ul>
          </motion.div>
            {/* Social Media & Contact */}
          <motion.div 
            className="text-center md:text-right"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative mb-8">
              <h3 className="text-white font-cairo text-xl font-bold relative inline-block">
                تواصل معنا
              </h3>
              <motion.span 
                className="absolute -bottom-2 right-0 h-1 bg-paradise rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 40 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.3 }}
              ></motion.span>
            </div>
            
            {/* Social Media */}
            <motion.div 
              className="flex gap-4 justify-center md:justify-end mt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="group flex items-center justify-center w-10 h-10 rounded-full bg-gray-800/80 hover:bg-paradise/20 transition-all duration-300"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <div className="text-gray-400 group-hover:text-paradise group-hover:scale-110 transition-all duration-300">
                    {social.icon}
                  </div>
                </motion.a>
              ))}
            </motion.div>
            
            {/* Email */}
            <motion.div 
              className="mt-8 py-3 px-4 rounded-lg bg-gray-800/50 backdrop-blur-sm border border-white/5 shadow-inner flex items-center justify-center md:justify-end gap-3"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ boxShadow: "0 0 8px rgba(239,58,93,0.2)" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-paradise">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:kfupmgamingplus@gmail.com" className="text-gray-300 hover:text-paradise transition-all duration-300 font-cairo">
                kfupmgamingplus@gmail.com
              </a>
            </motion.div>
          </motion.div>
        </div>
          {/* Decorative divider */}
        <div className="relative mt-16 mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-paradise/20 to-transparent"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-dark-bg text-paradise">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="opacity-30">
                <path d="M12 2L1 21h22L12 2zm0 4.6l7.1 12.4H4.9L12 6.6z"/>
              </svg>
            </span>
          </div>
        </div>
        
        {/* Copyright */}
        <motion.div 
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <p className="text-gray-500 font-cairo py-2">
            <span className="text-paradise mr-1">©</span> {currentYear} قيمنق وأكثر{" "}
            <span className="mx-1">|</span>{" "}
            <span className="text-gray-400">Gaming Plus</span>{" "}
            <span className="text-gray-600">جميع الحقوق محفوظة</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
