'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import MinimalNavBar from '../../components/MinimalNavBar';
import { LanguageProvider, useTranslation } from '../../hooks/useLanguage';
import BackgroundParticles from '@/components/BackgroundParticles';

// Create a separate component that uses the translation hook
function TemplatePageContent() {
  const { t, language } = useTranslation();
  const [name, setName] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateImage = async () => {
    if (!name.trim()) return;
    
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
        img.src = '/Gaming+ Welcoming عربي-1.png';
      });
      
      // Set canvas size to match the original image dimensions
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      
      // Draw the background image at its original size
      ctx.drawImage(img, 0, 0);
      
      // Calculate text positions based on image dimensions
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2 - 370; // Move up by 100px
      
      // Add main name text - position it in the center area
      ctx.fillStyle = '#FFFFFF';
      const fontSize = 72; // Fixed font size of 22
      ctx.font = `bold ${fontSize}px "PixelAE", monospace`; // Use PixelAE font with monospace fallback
      ctx.textAlign = 'center';
      ctx.shadowColor = '#ec0144';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
      ctx.fillText(name, centerX, centerY);

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      // Remove the green subtitle text - it's no longer needed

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
      ctx.font = language === 'ar' ? 'bold 48px "mokhtar", "Cairo", Arial' : 'bold 48px "Sinter", Arial';
      ctx.textAlign = 'center';
      ctx.fillText(name, canvas.width / 2, 220);
      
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
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('template.namePlaceholder')}
                className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}
                dir={language === 'ar' ? 'rtl' : 'ltr'}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={generateImage}
              disabled={!name.trim() || isGenerating}
              className={`w-full py-4 gaming-gradient text-white font-bold text-lg rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:shadow-primary-pink/25 font-objektiv-arabic" ${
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