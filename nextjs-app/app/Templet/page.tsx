'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import MinimalNavBar from '../../components/MinimalNavBar';
import { LanguageProvider, useTranslation } from '../../hooks/useLanguage';
import BackgroundParticles from '@/components/BackgroundParticles';
import SearchableDropdown from '../../components/SearchableDropdown';

// Create a separate component that uses the translation hook
function TemplatePageContent() {
  const { t, language } = useTranslation();
  const [name, setName] = useState('');
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [generatedImage, setGeneratedImage] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Handle name and member selection from dropdown
  const handleNameChange = (nameValue: string, memberData?: any) => {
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
      // Load the background image from the PNG file
      const img = new Image();
      img.crossOrigin = "anonymous";
      
      // Create a promise to wait for image to load
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        // Use the PNG file from public folder
        img.src = '/Gaming+ Welcoming arabic-1.png';
      });
      
      // Set canvas size to match the original image dimensions
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      
      // Draw the background image at its original size
      ctx.drawImage(img, 0, 0);
      
      // Calculate text positions based on image dimensions
      const centerX = canvas.width / 2;
      const nameY = canvas.height / 2 - 370; // Position for name
      const roleY = canvas.height / 2 + 100; // Moved down by 100px from center
      
      // Add main name text
      ctx.fillStyle = '#FFFFFF';
      const nameFontSize = 72;
      ctx.font = `bold ${nameFontSize}px "PixelAE", monospace`;
      ctx.textAlign = 'center';
      ctx.shadowColor = '#ec0144';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
      ctx.fillText(name, centerX, nameY);

      // Add role text in the middle of the image
      if (selectedMember?.Role) {
        ctx.fillStyle = '#21d083'; // Green color for role
        const roleFontSize = 64; // Increased from 48
        ctx.font = `bold ${roleFontSize}px "PixelAE", monospace`;
        ctx.shadowColor = '#21d083';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // Display role on first line
        ctx.fillText(selectedMember.Role, centerX, roleY - 40);
        
        // Display committee on second line if available
        if (selectedMember.Committee?.["Name"]) {
          const committeeFontSize = 52; // Increased from 36
          ctx.font = `bold ${committeeFontSize}px "PixelAE", monospace`;
          ctx.fillText(`in the ${selectedMember.Committee["Name"]} Committee`, centerX, roleY + 40);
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
      if (selectedMember?.Role) {
        ctx.fillStyle = '#21d083';
        ctx.font = language === 'ar' ? 'bold 24px "mokhtar", "Cairo", Arial' : 'bold 24px "Sinter", Arial';
        ctx.fillText(selectedMember.Role, canvas.width / 2, 220);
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
      <BackgroundParticles />
      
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

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-primary-pink/20 hover:border-primary-pink/40 transition-all duration-300"
          >
            <div className="mb-6">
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
                  ✓ {language === 'ar' ? 'تم اختيار:' : 'Selected:'} {selectedMember.First_Name} {selectedMember.Last_Name}
                  {selectedMember.Role && (
                    <span className="block text-xs text-green-300 mt-1">
                      {language === 'ar' ? 'الدور:' : 'Role:'} {selectedMember.Role}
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
              className="mt-8 bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-accent-green/20"
            >
              <h3 className={`text-2xl font-bold text-accent-green mb-4 text-center ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('template.imageReady')}
              </h3>
              <div className="flex justify-center mb-6">
                <img
                  src={generatedImage}
                  alt="Generated Gaming Plus Image"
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