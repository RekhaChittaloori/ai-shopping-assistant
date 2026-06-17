# Opura AI – Shopping Assistant 🛍️

> Full-Stack AI Shopping Assistant built for the **BotMakers Pvt Ltd Full Stack Developer Intern** assignment.

---

## 📸 Features

| Feature | Description |
|---|---|
| 🤖 AI Chat Widget | Floating Opura AI popup with welcome screen ("Hello Opura") and conversation mode |
| 🛒 Product Cards | Image, name, category, price, discount %, rating, wishlist, size & color selector |
| 📊 Compare Products | Select up to 3 products, side-by-side feature comparison table |
| 🔎 Smart Search | Natural language queries — "find sneakers under ₹5000", "best for running" |
| ⚡ Quick Prompts | One-click starter queries on the welcome screen |
| 🎨 Pixel-faithful UI | Matches Figma design: Opura branding, blue #4B6EF5, card styles, input bar |

---

## 🏗️ Tech Stack

**Frontend**
- React 18 + Vite
- Tailwind CSS
- Lucide React (icons)
- Axios

**Backend**
- Node.js + Express
- Anthropic Claude SDK (`claude-sonnet-4-6`)
- express-rate-limit

---

## 📁 Project Structure

```
ai-shopping-assistant/
├── backend/
│   ├── src/
│   │   ├── index.js            # Express server
│   │   ├── routes/
│   │   │   ├── chat.js         # AI chat endpoint (Anthropic)
│   │   │   └── products.js     # Products CRUD API
│   │   └── data/
│   │       └── products.js     # Mock product catalog
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWidget.jsx      # Main floating chat popup
│   │   │   ├── ChatMessage.jsx     # Individual message + product row
│   │   │   ├── ProductCard.jsx     # Sneaker product card (compact + full)
│   │   │   └── CompareProducts.jsx # Compare page (Frame 2 from Figma)
│   │   ├── hooks/
│   │   │   └── useChat.js          # Chat state management
│   │   ├── utils/
│   │   │   └── api.js              # Axios API utility
│   │   ├── App.jsx                 # Mock e-commerce store + widget
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/ai-shopping-assistant.git
cd ai-shopping-assistant
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
npm run dev
# ✅ Runs on http://localhost:5000
```

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
# ✅ Runs on http://localhost:3000
```

### 4. Open the app
Visit [http://localhost:3000](http://localhost:3000) and click the **blue Opura AI button** in the bottom-right corner.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/products` | List all products (supports `?search=`, `?minPrice=`, `?sort=`) |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/chat/message` | Send message to AI, get response + product suggestions |

### Chat request body
```json
{
  "messages": [
    { "role": "user", "content": "Show me sneakers under ₹5000" }
  ]
}
```

### Chat response
```json
{
  "message": "Here are some great options within your budget!",
  "suggestedProducts": [ { "id": "1", "name": "Air Spain", ... } ]
}
```

---

## 🎨 Design Reference

This project faithfully implements the Figma design provided:
- **Desktop-1**: Welcome screen ("Hello Opura / How can I help you today?")
- **Desktop-2**: Conversation view with AI messages and product card rows
- **Product Card**: Sneaker image, name, subcategory, price/discount, colors, sizes, Add to cart / Add to compare
- **Frame 2**: Compare Products page with 3-slot selector, category filter, detailed comparison table

---

## 👩‍💻 Built By

**Rekha Chittaloori**  
Full Stack Developer Intern Candidate  
Assignment for BotMakers Pvt Ltd
