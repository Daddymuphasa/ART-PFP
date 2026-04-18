import React, { useState, useRef } from 'react';
import { Upload, Sparkles, Layout, Settings, Download, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [masterImage, setMasterImage] = useState(null);
  const [traits, setTraits] = useState([
    { id: 1, type: 'Background', value: 'Neon City' },
    { id: 2, type: 'Headwear', value: 'Cyber Helmet' },
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [collectionSize, setCollectionSize] = useState(10);
  const [generatedImages, setGeneratedImages] = useState([]);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setMasterImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const addTrait = () => {
    setTraits([...traits, { id: Date.now(), type: 'New Trait', value: '' }]);
  };

  const removeTrait = (id) => {
    setTraits(traits.filter(t => t.id !== id));
  };

  const generateCollection = () => {
    if (!masterImage) return alert('Please upload a master image first!');
    setIsGenerating(true);
    setGeneratedImages([]);
    
    // Simulating AI generation for Phase 1
    setTimeout(() => {
      const mockImages = Array.from({ length: 6 }).map((_, i) => ({
        id: i,
        url: `https://picsum.photos/seed/${Math.random()}/512/512`
      }));
      setGeneratedImages(mockImages);
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="app-container">
      <header>
        <motion.h1 
          className="logo-text"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          AI PFP <span>FACTORY</span>
        </motion.h1>
        <p>Transform one reference image into a complete, consistent NFT collection using advanced neural style transfer and IP-Adapter technology.</p>
      </header>

      <div className="grid-layout">
        {/* Left Column: Configuration */}
        <div className="glass-card">
          <div className="input-group">
            <span className="input-label">1. Upload Master Image</span>
            <div 
              className="upload-zone"
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleImageUpload}
                accept="image/*"
                style={{ display: 'none' }}
              />
              {masterImage ? (
                <img 
                  src={masterImage} 
                  alt="Master" 
                  style={{ width: '100%', borderRadius: '12px', maxHeight: '200px', objectFit: 'cover' }} 
                />
              ) : (
                <>
                  <Upload className="upload-icon" />
                  <p>Drop your reference character here</p>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Supports PNG, JPG (Max 5MB)</span>
                </>
              )}
            </div>
          </div>

          <div className="input-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="input-label">2. Define Trait Matrix</span>
              <button 
                onClick={addTrait}
                style={{ background: 'none', border: 'none', color: 'var(--primary-glow)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Plus size={16} /> Add Trait
              </button>
            </div>
            
            <AnimatePresence>
              {traits.map((trait) => (
                <motion.div 
                  key={trait.id}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 10, opacity: 0 }}
                  style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.8rem' }}
                >
                  <input 
                    className="text-input" 
                    placeholder="Category" 
                    value={trait.type}
                    onChange={(e) => {
                      const newTraits = [...traits];
                      newTraits.find(t => t.id === trait.id).type = e.target.value;
                      setTraits(newTraits);
                    }}
                    style={{ flex: 1 }}
                  />
                  <input 
                    className="text-input" 
                    placeholder="Value Examples" 
                    value={trait.value}
                    onChange={(e) => {
                      const newTraits = [...traits];
                      newTraits.find(t => t.id === trait.id).value = e.target.value;
                      setTraits(newTraits);
                    }}
                    style={{ flex: 2 }}
                  />
                  <button 
                    onClick={() => removeTrait(trait.id)}
                    style={{ background: 'rgba(255,0,0,0.1)', border: 'none', color: '#ff4444', borderRadius: '8px', cursor: 'pointer', padding: '0 10px' }}
                  >
                    <X size={16} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="input-group">
            <span className="input-label">3. Collection Size</span>
            <input 
              type="number" 
              className="text-input" 
              value={collectionSize}
              onChange={(e) => setCollectionSize(e.target.value)}
              min="1"
              max="1000"
            />
          </div>

          <button 
            className="btn-primary" 
            onClick={generateCollection}
            disabled={isGenerating}
          >
            {isGenerating ? 'Synthesizing...' : 'Generate NFT Collection'}
          </button>
        </div>

        {/* Right Column: Preview/Results */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="input-label">Preview & Variations</span>
            {generatedImages.length > 0 && (
              <button style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Download size={16} /> Export ZIP
              </button>
            )}
          </div>

          {!isGenerating && generatedImages.length === 0 && (
            <div style={{ height: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'var(--text-dim)', textAlign: 'center' }}>
              <Sparkles size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
              <p>Generation results will appear here</p>
            </div>
          )}

          {isGenerating && (
            <div style={{ height: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <div className="loading-state">
                <Layout size={64} color="var(--primary-glow)" />
              </div>
              <p style={{ marginTop: '1.5rem', color: 'var(--primary-glow)' }}>Building Identity Matrix...</p>
            </div>
          )}

          <div className="preview-grid">
            {generatedImages.map((img) => (
              <motion.div 
                key={img.id} 
                className="preview-item"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.05 }}
              >
                <img src={img.url} alt={`NFT ${img.id}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
