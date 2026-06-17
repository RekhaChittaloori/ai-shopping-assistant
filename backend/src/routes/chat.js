const express = require('express');
const router = express.Router();
const Anthropic = require('@anthropic-ai/sdk');
const products = require('../data/products');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are Opura, a friendly AI shopping assistant for a footwear e-commerce platform. Help users find the perfect shoes, compare products, suggest gifts, and answer product questions.

PRODUCT CATALOG:
${JSON.stringify(products, null, 2)}

RULES:
- Be warm, concise, and helpful. Keep text responses to 1-3 sentences max.
- When recommending products, embed their IDs in a <products>["id1","id2"]</products> tag so the UI can render cards.
- Prices are in Indian Rupees (₹). Example: ₹4,500.
- If user mentions a budget, only suggest products within that range.
- Support: product search, comparisons, gift suggestions, size/color questions, "best for X" queries.
- Never make up products not in the catalog.
- If nothing matches, say so and suggest the closest available option.`;

// POST /api/chat/message
router.post('/message', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) return res.status(400).json({ error: 'messages array required' });

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages.map(m => ({ role: m.role, content: m.content })),
    });

    const raw = response.content[0].text;
    const productMatch = raw.match(/<products>([\s\S]*?)<\/products>/);
    let suggestedProducts = [];
    let message = raw.replace(/<products>[\s\S]*?<\/products>/g, '').trim();

    if (productMatch) {
      try {
        const ids = JSON.parse(productMatch[1]);
        suggestedProducts = ids.map(id => products.find(p => p.id === id)).filter(Boolean);
      } catch (e) { /* ignore parse error */ }
    }

    res.json({ message, suggestedProducts });
  } catch (err) {
    console.error('Chat error:', err.message);
    res.status(500).json({ error: 'AI response failed. Check your API key.' });
  }
});

module.exports = router;
