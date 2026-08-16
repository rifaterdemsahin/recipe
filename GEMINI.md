# GEMINI.md - Recipe Application Guidelines

This repository contains recipe guides and a premium web-based interface for managing and searching cooking recipes.

## 🛠️ Project Stack & Rules

- **Core**: Vanilla HTML5, Vanilla JavaScript, and Vanilla CSS. No third-party heavy frameworks (like React/Vue) unless explicitly requested.
- **Styling**: Modern, premium CSS. Use clean variables, a cohesive color palette (dark mode by default or beautiful gradients), glassmorphism, and smooth micro-animations.
- **Design System**:
  - Fonts: Use Google Fonts (e.g., 'Outfit' and 'Inter').
  - Colors: Sleek dark backgrounds (`#0d0e12`), glowing accents (emerald green for fresh recipes, warm amber for stews, ice blue for freezer items), soft border gradients.
  - Hover states: Scale buttons/cards slightly (`scale(1.02)`), transition background/shadows smoothly (`transition: all 0.3s ease`).
- **SEO Best Practices**:
  - Single `<h1>` per page.
  - Descriptive page titles and meta descriptions.
  - Unique ID attributes for all interactive elements.

## 🍳 Recipe & Kitchen Tool Inventory

### Available Tools:
1. **Stove**: Primary heat source for stews and rice.
2. **Freezer**: Crucial for ice cream solidifying.
3. **Fridge**: Chilling dairy products and storing vegetables.
4. **Air Fryer**: For roasting potatoes, carrots, or crispy toppings.
5. **Soup Maker**: Alternative for stews or pureed versions.
6. **Washing Machine**: Listed kitchen appliance (mainly for kitchen towels/aprons, not direct cooking!).

### Ingredients:
- Potatoes, Carrots, Onions, Garlic, Tomato Paste.
- Condensed Milk, Heavy Whipping Cream.
- Rice, Chickpeas, Spinach, Green Peas.
- Spices: Cumin, Paprika, Salt, Pepper, Mint, Chili flakes.

---

## 📁 Repository Structure
- `index.html` - The main web portal with global header, search, and dynamic recipe rendering.
  - `recipes/rice.md`
  - `recipes/ice_cream.md`
  - `recipes/turkish_chickpeas.md`
  - `recipes/turkish_spinach.md`
  - `recipes/turkish_peas.md`
  - `recipes/turkish_mixed_stew.md`
  - `recipes/air_fryer_mushrooms.md`
- `images/` - High resolution food visuals and recipe demonstration photography.
