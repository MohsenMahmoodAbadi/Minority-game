# 🎨 Minority Game | بازی اقلیت

A strategic social experiment and game theory laboratory built with **React**, **Tailwind CSS**, and **Google Gemini AI**.

[English Description](#english) | [توضیحات فارسی](#persian)

---

<a name="english"></a>
## 🚀 Overview

The **Minority Game** is a classic game theory experiment. The goal is simple but psychologically complex: **Choose a color that you believe will be the least popular among all players.**

Instead of trying to guess what people like, you must guess what they *think* others will avoid. This app tracks real user data locally and uses AI to analyze your decision-making patterns.

### ✨ Key Features
- **🤖 AI Commentary:** Powered by `gemini-2.5-flash`, the game provides witty, psychological feedback on your choice based on the current distribution.
- **📊 Real-time Data Viz:** Interactive bar charts using `recharts` to visualize the popularity of each color.
- **🏆 Global Leaderboard:** Tracks the most successful strategists (players with the highest win rates).
- **🌍 Full RTL Support:** Designed specifically for Persian (Farsi) speakers with the beautiful `Vazirmatn` font.
- **💾 Persistent History:** Saves game data locally so you can build a community dataset over time.

### 🛠️ Tech Stack
- **Framework:** React 19
- **Styling:** Tailwind CSS
- **AI:** Google Generative AI (Gemini API)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Typography:** Vazirmatn (Google Fonts)

---

<a name="persian"></a>
## درباره پروژه

**بازی اقلیت** یک آزمایش نظریه بازی است که در آن هوش و توانایی شما در پیش‌بینی رفتار توده به چالش کشیده می‌شود. هدف شما انتخاب رنگی است که **کمترین میزان انتخاب** را در بین بازیکنان داشته باشد.

### ویژگی‌های برجسته:
- **تحلیل هوشمند:** استفاده از هوش مصنوعی **Gemini** برای ارائه بازخوردهای روانشناختی و طنزآمیز.
- **نمودارهای آماری:** نمایش دقیق توزیع آراء با استفاده از Recharts.
- **جدول برترین‌ها:** رتبه‌بندی بازیکنان بر اساس نرخ برد و استراتژی.
- **طراحی مدرن:** رابط کاربری کاملاً راست‌چین (RTL) و بهینه شده برای زبان فارسی.

---

## 🛠️ Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/minority-game.git
   ```

2. **API Key:**
   This project requires a Google Gemini API Key. Ensure it's available in your environment variables as `API_KEY`.

3. **Open `index.html`:**
   Since this is a modern ES module application, you can serve it using any local dev server (like Live Server in VS Code).

## 📄 License
MIT License - feel free to use this project for learning or experimentation!
