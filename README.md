# 🍳 Nefis Kitchen - Smart Recipe & Family Meal Planner

> An interactive, visual Turkish culinary portal and weekly meal planner tailored for a family of 4, powered by smart grocery planning (Lidl CB11BB, Saffron Walden) and multi-appliance kitchen workflows.

🌐 **Live Deployment:** [https://rifaterdemsahin.github.io/recipe/](https://rifaterdemsahin.github.io/recipe/)

---

## 🚀 Live GitHub Pages Quick Links

### 🏠 Core Hub & Planning Tools
* **[Main Portal & Interactive Catalogue](https://rifaterdemsahin.github.io/recipe/)** — Filter by active kitchen tools, search ingredients, and explore the 7-day family meal plan.
* **[🛒 Interactive Shopping List](https://rifaterdemsahin.github.io/recipe/shopping_list.html)** — Multi-store grocery checklist organized by supermarket (Lidl, Tesco, Waitrose, Co-op, Sainsbury's).
* **[🔥 Calorie & Macro Counter](https://rifaterdemsahin.github.io/recipe/calories.html)** — Accurate nutritional breakdown calculator with cost per serving analysis.

### 🍲 Signature Recipes (With Visual Demonstrations)
* **[🥘 Turkish Mixed Legume & Veggie Stew](https://rifaterdemsahin.github.io/recipe/turkish_mixed_stew.html)** (*Kıymalı Karışık Bezelye, Fasulye ve Nohut*) — Green peas, green beans & chickpeas in a savory cumin tomato-meat base.
* **[🍄 Air Fryer Garlic & Herb Mushrooms](https://rifaterdemsahin.github.io/recipe/air_fryer_mushrooms.html)** (*Hava Fritözünde Sarımsaklı Mantar*) — Crispy roasted chestnut mushrooms ready in 10 minutes.
* **[🫛 Turkish Green Pea Stew](https://rifaterdemsahin.github.io/recipe/turkish_peas.html)** (*Etli Bezelye Yemeği*) — Tender sweet peas with minced beef and air-fried roasted root vegetables.
* **[🍲 Turkish Chickpea Stew](https://rifaterdemsahin.github.io/recipe/turkish_chickpeas.html)** (*Etli Nohut Yemeği*) — Traditional spiced chickpea and minced meat comfort stew.
* **[🥬 Turkish Minced Spinach](https://rifaterdemsahin.github.io/recipe/turkish_spinach.html)** (*Kıymalı Ispanak Yemeği*) — Braised spinach and rice served with thick garlic yogurt.
* **[🍚 Classic Turkish Rice Pilaf](https://rifaterdemsahin.github.io/recipe/rice.html)** (*Şehriyeli Pirinç Pilavı*) — Fluffy buttery rice with toasted golden orzo.
* **[🍦 Two-Ingredient Ice Cream](https://rifaterdemsahin.github.io/recipe/ice_cream.html)** (*Pratik Dondurma*) — Velvety homemade ice cream requiring no ice cream maker.

### 📅 Weekly Family Meal Days (2 Adults + 2 Kids)
* **[Monday: The Italian Kickoff](https://rifaterdemsahin.github.io/recipe/monday.html)** — Meatball & mushroom linguine.
* **[Tuesday: Chicken & Potato Roast](https://rifaterdemsahin.github.io/recipe/tuesday.html)** — Crispy air-fried chicken thighs and roasted potatoes.
* **[Wednesday: Fresh Mackerel & Stir-Fry](https://rifaterdemsahin.github.io/recipe/wednesday.html)** — Pan-seared fish and roasted carrots.
* **[Thursday: Kebabs & Grain Bowls](https://rifaterdemsahin.github.io/recipe/thursday.html)** — Minted lamb kebabs and salad wraps.
* **[Friday: Friday Fun Foods](https://rifaterdemsahin.github.io/recipe/friday.html)** — Crispy fish fingers and BBQ skewers.
* **[Saturday: Weekend Pizza Night](https://rifaterdemsahin.github.io/recipe/saturday.html)** — Pizza feast and breakfast sautéed mushrooms.
* **[Sunday: Family Roast & Stew](https://rifaterdemsahin.github.io/recipe/sunday.html)** — Scratch pancakes and slow-cooked chicken stew.

---

## 📁 Repository Architecture & Folder Structure

```text
recipe/
├── index.html                  # Main Web Portal & Interactive Catalog
├── shopping_list.html          # Dynamic multi-supermarket checklist
├── calories.html               # Live nutrition & macro tracker
├── food_database.js            # Nutritional database per 100g / unit
├── style.css                   # Unified premium glassmorphic stylesheet
│
├── 📄 Standalone Recipe Webpages:
│   ├── turkish_mixed_stew.html
│   ├── air_fryer_mushrooms.html
│   ├── turkish_peas.html
│   ├── turkish_chickpeas.html
│   ├── turkish_spinach.html
│   ├── rice.html
│   └── ice_cream.html
│
├── 📅 Daily Planner Webpages:
│   ├── monday.html
│   ├── tuesday.html
│   ├── wednesday.html
│   ├── thursday.html
│   ├── friday.html
│   ├── saturday.html
│   └── sunday.html
│
├── 📁 recipes/                 # Raw Markdown guides (offline/developer reference)
│   ├── turkish_mixed_stew.md
│   ├── air_fryer_mushrooms.md
│   ├── turkish_peas.md
│   ├── turkish_chickpeas.md
│   ├── turkish_spinach.md
│   ├── rice.md
│   ├── ice_cream.md
│   ├── weekly_menu.md
│   └── places_to_shop.md
│
├── 📁 images/                  # High-resolution food photography & dish visuals
│   ├── turkish_mixed_stew.jpg
│   ├── air_fryer_mushrooms.jpg
│   ├── turkish_peas.jpg
│   ├── turkish_chickpeas.jpg
│   ├── turkish_spinach.jpg
│   ├── rice.jpg
│   └── ice_cream.jpg
│
├── GEMINI.md                   # Assistant conventions & design system guidelines
└── README.md                   # Documentation, live URLs, and project map
```

---

## 🛠️ Kitchen Inventory & Appliance Matrix

The interactive inventory toolbar on the homepage lets you toggle your available appliances to instantly filter cookable recipes:

| Appliance | Core Function in Nefis Kitchen | Example Recipe |
|---|---|---|
| 🔥 **Stove** | Simmering stews (*sulu yemek*), browning meat, cooking rice pilaf | Turkish Mixed Stew, Rice Pilaf |
| 🌀 **Air Fryer** | Roasting vegetables & quick garlic herb mushrooms | Air Fryer Garlic Mushrooms |
| ❄️ **Freezer** | Solidifying condensed milk / cream mixtures | 2-Ingredient Ice Cream |
| 🥛 **Fridge** | Chilling garlic yogurt, marinating meats, fresh storage | Dairy and produce chilling |
| 🥣 **Soup Maker** | Pureeing smooth or chunky soups | Spinach Soup alternative |
| 🧺 **Washing Machine** | Keeping kitchen towels and aprons pristine | Kitchen utility maintenance |

---

## 💻 Local Development Setup

No build tools or compilers are required. Nefis Kitchen is built using pure Vanilla HTML5, CSS3, and JavaScript.

```bash
# 1. Clone the repository
git clone https://github.com/rifaterdemsahin/recipe.git

# 2. Navigate to project root
cd recipe

# 3. Start a simple local server (Python or Node)
python3 -m http.server 8000
# OR
npx serve .

# 4. Open in browser
open http://localhost:8000
```

---

## 📝 License & Attribution
* Built with pair programming using **Antigravity AI**.
* Supermarket pricing and produce baselines calibrated for **Saffron Walden, UK (CB11BB)**.
