'use client';

import { useState, useRef } from 'react';
import NextImage from 'next/image';
import { motion } from '@/components/CssMotion';
import MinimalNavBar from '../../components/MinimalNavBar';
import { LanguageProvider, useTranslation } from '../../hooks/useLanguage';
import BackgroundParticlesClient from '@/components/BackgroundParticlesClient';
import SearchableDropdown from '../../components/SearchableDropdown';
import type { Member } from '@/lib/supabase';

// Create a separate component that uses the translation hook
function TemplatePageContent() {
  const { t, language } = useTranslation();
  const [name, setName] = useState('');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [templateLanguage, setTemplateLanguage] = useState<'ar' | 'en'>('ar'); // New state for template language
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const selectedDisplayName = selectedMember
    ? language === 'ar'
      ? `${selectedMember.Ar_First_Name || selectedMember.En_First_Name} ${selectedMember.Ar_Last_Name || selectedMember.En_Last_Name || ''}`.trim()
      : `${selectedMember.En_First_Name} ${selectedMember.En_Last_Name || ''}`.trim()
    : '';
  const selectedRole = selectedMember
    ? language === 'ar'
      ? selectedMember.Ar_Role || selectedMember.En_Role || ''
      : selectedMember.En_Role || selectedMember.Ar_Role || ''
    : '';

  // Handle name and member selection from dropdown
  const handleNameChange = (nameValue: string, memberData?: Member | null) => {
    setName(nameValue);
    setSelectedMember(memberData || null);
  };

  const generateImage = async () => {
    if (!name.trim()) return;
    
    // Check if selected member exists in database
    if (!selectedMember) {
      alert(language === 'ar' ? 
        'يجب اختيار اسم من القائمة المنسدلة' : 
        'Please select a name from the dropdown list'
      );
      return;
    }
    
    setIsGenerating(true);
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    try {
      // Ensure fonts are loaded before proceeding
      await document.fonts.ready;
      
      // Load and check if PixelAE fonts are available
      const pixelAEBold = new FontFace('PixelAE-Bold', 'url(/fonts/PixelAE-Bold.ttf)');
      const pixelAERegular = new FontFace('PixelAE', 'url(/fonts/PixelAE-Regular.ttf)');
      
      try {
        await pixelAEBold.load();
        await pixelAERegular.load();
        document.fonts.add(pixelAEBold);
        document.fonts.add(pixelAERegular);
      } catch (fontError) {
        console.warn('Font loading failed, using fallback fonts:', fontError);
      }
      
      // Load the background image based on selected template language
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      
      // Create a promise to wait for image to load
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        // Use the appropriate PNG file based on template language selection
        img.src = templateLanguage === 'ar' ? '/WelcomingArabic.png' : '/WelcomingEnglish.png';
      });
      
      // Set canvas size to match the original image dimensions
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      
      // Draw the background image at its original size
      ctx.drawImage(img, 0, 0);
      
      // Calculate text positions based on image dimensions
      const centerX = canvas.width / 2;
      const nameY = canvas.height / 2 - 450; // Position for name
      const roleY = canvas.height / 2 + 300; // Moved down by 300px from center
      
      // Get the appropriate name and role based on template language
      const displayName = templateLanguage === 'ar' 
        ? `${selectedMember.Ar_First_Name || selectedMember.En_First_Name} ${selectedMember.Ar_Last_Name || selectedMember.En_Last_Name}`
        : `${selectedMember.En_First_Name} ${selectedMember.En_Last_Name}`;
      
      // Show both Arabic and English roles in both versions
      const arRole = selectedMember.Ar_Role;
      const enRole = selectedMember.En_Role;
      
      // Set text rendering properties
      ctx.textBaseline = 'middle';
      
      // Wait a bit more to ensure fonts are fully ready
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Add main name text with PixelAE-Bold font, brand red color, and maximum size
      ctx.fillStyle = '#ec0144'; // Brand red color from identity
      const nameFontSize = 150; // Maximum size for bold appearance
      ctx.font = `900 ${nameFontSize}px "PixelAE-Bold", "PixelAE", Arial, monospace`; // Use PixelAE-Bold font first
      ctx.textAlign = 'center';
      ctx.shadowColor = '#000000'; // Black shadow for contrast
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 3;
      ctx.shadowOffsetY = 3;
      
      // Remove stroke - just fill text
      ctx.fillText(displayName, centerX, nameY);

      // Add role text with PixelAE font and brand red color
      if (arRole || enRole) {
        ctx.fillStyle = '#ec0144'; // Same brand red color for consistency
        const roleFontSize = 130; // Large size for roles
        ctx.font = `400 ${roleFontSize}px "PixelAE", Arial, monospace`; // PixelAE font
        ctx.shadowColor = '#000000'; // Black shadow for role text
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 3;
        
        // Remove stroke - just fill text for roles
        
        // Display Arabic role if available
        if (arRole) {
          ctx.fillText(arRole, centerX, roleY - 60);
        }
        
        // Display English role if available  
        if (enRole) {
          const enRoleY = arRole ? roleY + 130 : roleY;
          ctx.fillText(enRole, centerX, enRoleY);
        }
      }

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      // Convert canvas to image
      const imageDataUrl = canvas.toDataURL('image/png');
      setGeneratedImage(imageDataUrl);
    } catch (error) {
      console.error("Error loading PNG image:", error);
      
      // Fallback to gradient background if image fails to load
      // Set default canvas size for fallback
      canvas.width = 800;
      canvas.height = 400;
      
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#ec0144');
      gradient.addColorStop(0.3, '#cb01b6');
      gradient.addColorStop(0.7, '#03e0de');
      gradient.addColorStop(1, '#161616');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add name text as before
      ctx.fillStyle = '#FFFFFF';
      ctx.font = language === 'ar' ? 'bold 36px "mokhtar", "Cairo", Arial' : 'bold 36px "Sinter", Arial';
      ctx.textAlign = 'center';
      ctx.fillText(name, canvas.width / 2, 180);
      
      // Add role text
      if (selectedRole) {
        ctx.fillStyle = '#21d083';
        ctx.font = language === 'ar' ? 'bold 24px "mokhtar", "Cairo", Arial' : 'bold 24px "Sinter", Arial';
        ctx.fillText(selectedRole, canvas.width / 2, 220);
      }
      
      const imageDataUrl = canvas.toDataURL('image/png');
      setGeneratedImage(imageDataUrl);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    
    const link = document.createElement('a');
    link.download = `gaming-plus-${name.replace(/\s+/g, '-')}.png`;
    link.href = generatedImage;
    link.click();
  };

  return (
    <div className="min-h-screen bg-main-gradient bg-subtle-glow relative">
      {/* Use MinimalNavBar instead of full Header */}
      <MinimalNavBar />
      <BackgroundParticlesClient />
      
      {/* Main content with top padding to account for fixed header */}
      <div className="container mx-auto px-4 py-16 pt-20 relative z-10">
        {/* Remove DatabaseTest component */}
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="title-underline-container">
            <h1 className={`text-4xl md:text-6xl font-bold text-white mb-4 mt-6 p-4 leading-[1.4]${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {t('template.title')}
            </h1>
            <div className="title-underline"></div>
          </div>
          <p className={`text-xl text-gray-300 mt-6 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('template.subtitle')}
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-primary-pink/20 hover:border-primary-pink/40 transition-all duration-300 relative z-50"
          >
            <div className="mb-6">
              {/* Template Language Selection */}
              <div className="mb-6">
                <label className={`block text-white text-lg font-semibold mb-3 ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}>
                  {language === 'ar' ? 'اختر لغة القالب:' : 'Choose Template Language:'}
                </label>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => setTemplateLanguage('ar')}
                    className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 ${
                      templateLanguage === 'ar'
                        ? 'bg-primary-pink text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    } ${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}
                  >
                    العربية
                  </button>
                  <button
                    onClick={() => setTemplateLanguage('en')}
                    className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 ${
                      templateLanguage === 'en'
                        ? 'bg-primary-pink text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    } ${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}
                  >
                    English
                  </button>
                </div>
              </div>

              <label htmlFor="name" className={`block text-white text-lg font-semibold mb-3 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('template.nameLabel')}
              </label>
              <SearchableDropdown
                value={name}
                onChange={handleNameChange}
                placeholder={t('template.namePlaceholder')}
              />
              
              {/* Show selected member info */}
              {selectedMember && (
                <div className={`mt-3 p-3 bg-green-900/20 border border-green-500/30 rounded text-green-400 text-sm ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}>
                  ✓ {language === 'ar' ? 'تم اختيار:' : 'Selected:'} {selectedDisplayName}
                  {selectedRole && (
                    <span className="block text-xs text-green-300 mt-1">
                      {language === 'ar' ? 'الدور:' : 'Role:'} {selectedRole}
                    </span>
                  )}
                </div>
              )}
              
              {/* Show warning if name is typed but not selected from dropdown */}
              {name && !selectedMember && (
                <div className={`mt-3 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded text-yellow-400 text-sm ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}>
                  ⚠️ {language === 'ar' ? 
                    'يجب اختيار اسم من القائمة لإنشاء الصورة' : 
                    'Please select a name from the list to generate image'
                  }
                </div>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={generateImage}
              disabled={!selectedMember || isGenerating}
              className={`w-full py-4 gaming-gradient text-white font-bold text-lg rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:shadow-primary-pink/25 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
            >
              {isGenerating ? t('template.generating') : t('template.generateButton')}
            </motion.button>
          </motion.div>

          {/* Canvas (hidden) */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Generated Image Display */}
          {generatedImage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-8 bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-accent-green/20 relative z-0"
            >
              <h3 className={`text-2xl font-bold text-accent-green mb-4 text-center ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('template.imageReady')}
              </h3>
              <div className="flex justify-center mb-6">
                <NextImage
                  src={generatedImage}
                  alt="Generated Gaming Plus Image"
                  width={1200}
                  height={630}
                  unoptimized
                  className="max-w-full h-auto rounded-lg shadow-xl border-2 border-accent-green/30"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={downloadImage}
                className={`w-full bg-accent-green text-white py-3 px-6 rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-xl ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}
              >
                {t('template.downloadButton')}
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

// Main component that provides the LanguageProvider
export default function NameGeneratorPage() {
  return (
    <LanguageProvider>
      <TemplatePageContent />
    </LanguageProvider>
  );
}
