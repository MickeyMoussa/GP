import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher';
import { AccountMenu } from './Header';

type MinimalNavBarProps = {
  className?: string;
};

const MinimalNavBar = ({ className = '' }: MinimalNavBarProps) => {
  return (
    <header className={`fixed w-full top-0 z-50 bg-dark-bg/90 backdrop-blur-md shadow-md shadow-primary-pink/10 ${className}`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Home Logo/Button */}
        <Link href="/" className="flex items-center group">
          <motion.img 
            src="/gaming-plus-kfupm-logo.png" 
            alt="Gaming Plus KFUPM Logo" 
            className="h-16 w-auto drop-shadow-[0_0_3px_rgba(236,1,68,0.3)] group-hover:drop-shadow-[0_0_8px_rgba(236,1,68,0.5)] transition-all duration-300" 
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          />
        </Link>
        
        {/* Language Switcher */}
        <div className="flex items-center gap-3">
          <AccountMenu />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};

export default MinimalNavBar;
