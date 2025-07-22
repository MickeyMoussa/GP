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

    // Set canvas size
    canvas.width = 800;
    canvas.height = 400;

    // Create gradient background with NEW colors
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#ec0144'); // NEW primary pink
    gradient.addColorStop(0.3, '#cb01b6'); // NEW secondary purple
    gradient.addColorStop(0.7, '#03e0de'); // NEW accent cyan
    gradient.addColorStop(1, '#161616'); // NEW dark background

    // Fill background
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add subtle overlay pattern with NEW colors
    ctx.globalAlpha = 0.1;
    for (let i = 0; i < canvas.width; i += 20) {
      for (let j = 0; j < canvas.height; j += 20) {
        ctx.fillStyle = '#21d083'; // NEW accent green
        ctx.fillRect(i, j, 2, 2);
      }
    }
    ctx.globalAlpha = 1;

    // Add Gaming Plus logo text (top)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = language === 'ar' ? 'bold 24px "OBJEKTIV ARABIC", "Cairo", Arial' : 'bold 24px "Sinter", Arial';
    ctx.textAlign = 'center';
    ctx.fillText('GAMING PLUS', canvas.width / 2, 60);

    // Add decorative line with NEW primary pink
    ctx.strokeStyle = '#ec0144';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 100, 80);
    ctx.lineTo(canvas.width / 2 + 100, 80);
    ctx.stroke();

    // Add main name text with NEW primary pink shadow
    ctx.fillStyle = '#FFFFFF';
    ctx.font = language === 'ar' ? 'bold 48px "OBJEKTIV ARABIC", "Cairo", Arial' : 'bold 48px "Sinter", Arial';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#ec0144'; // NEW primary pink
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    ctx.fillText(name, canvas.width / 2, 220);

    // Reset shadow
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // Add subtitle with NEW accent green
    ctx.fillStyle = '#21d083';
    ctx.font = language === 'ar' ? 'bold 20px "OBJEKTIV ARABIC", "Cairo", Arial' : 'bold 20px "Sinter", Arial';
    ctx.fillText(t('template.welcomeMessage'), canvas.width / 2, 260);

    // Add bottom text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = language === 'ar' ? '16px "OBJEKTIV ARABIC", "Cairo", Arial' : '16px "Sinter", Arial';
    ctx.fillText(t('template.eventDescription'), canvas.width / 2, 320);

    // Add decorative elements (corners) with NEW accent green
    ctx.strokeStyle = '#21d083';
    ctx.lineWidth = 4;
    
    // Top left corner
    ctx.beginPath();
    ctx.moveTo(20, 60);
    ctx.lineTo(20, 20);
    ctx.lineTo(60, 20);
    ctx.stroke();
    
    // Top right corner
    ctx.beginPath();
    ctx.moveTo(canvas.width - 60, 20);
    ctx.lineTo(canvas.width - 20, 20);
    ctx.lineTo(canvas.width - 20, 60);
    ctx.stroke();
    
    // Bottom left corner
    ctx.beginPath();
    ctx.moveTo(20, canvas.height - 60);
    ctx.lineTo(20, canvas.height - 20);
    ctx.lineTo(60, canvas.height - 20);
    ctx.stroke();
    
    // Bottom right corner
    ctx.beginPath();
    ctx.moveTo(canvas.width - 60, canvas.height - 20);
    ctx.lineTo(canvas.width - 20, canvas.height - 20);
    ctx.lineTo(canvas.width - 20, canvas.height - 60);
    ctx.stroke();

    // Convert canvas to image
    const imageDataUrl = canvas.toDataURL('image/png');
    setGeneratedImage(imageDataUrl);
    setIsGenerating(false);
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
            <h1 className={`text-4xl md:text-6xl font-bold text-white mb-4 ${
              language === 'ar' ? 'font-objektiv-arabic' : 'font-sinter'
            }`}>
              {t('template.title')}
            </h1>
            <div className="title-underline"></div>
          </div>
          <p className={`text-xl text-gray-300 mt-6 ${
            language === 'ar' ? 'font-objektiv-arabic' : 'font-sinter'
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
                language === 'ar' ? 'font-objektiv-arabic' : 'font-sinter'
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
                  language === 'ar' ? 'font-objektiv-arabic' : 'font-sinter'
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
                language === 'ar' ? 'font-objektiv-arabic' : 'font-sinter'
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
                language === 'ar' ? 'font-objektiv-arabic' : 'font-sinter'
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
                  language === 'ar' ? 'font-objektiv-arabic' : 'font-sinter'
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