/**
 * Service to interact with a local Ollama instance.
 * Default URL is http://localhost:11434 (Standard for Ollama)
 */

const OLLAMA_BASE_URL = 'http://localhost:11434';

export const ollamaService = {
  /**
   * Check if Ollama is running locally
   */
  async checkStatus() {
    try {
      const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`);
      return response.ok;
    } catch (e) {
      return false;
    }
  },

  /**
   * Generate PFP traits based on a theme using Gemma 2
   */
  async generateTraits(theme, referenceImageBase64 = null) {
    const prompt = `You are a creative NFT trait designer. 
    Theme: ${theme}
    Base character details: ${referenceImageBase64 ? 'Analyzing uploaded image...' : 'Using provided theme'}
    
    Task: Generate a JSON list of 5 creative NFT traits categories (e.g. "Headwear", "Background", "Armor") and for each category, provide 3 unique variation examples.
    Format your response strictly as JSON: 
    [{"category": "Category Name", "variations": ["Var 1", "Var 2", "Var 3"]}]`;

    try {
      const response = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gemma2:2b',
          prompt: prompt,
          stream: false,
          format: 'json'
        }),
      });

      if (!response.ok) throw new Error('Ollama generation failed');
      
      const data = await response.json();
      return JSON.parse(data.response);
    } catch (error) {
      console.error('Ollama Error:', error);
      throw error;
    }
  }
};
