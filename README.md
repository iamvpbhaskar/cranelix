# Cranelix Engineers Website

This is the official website codebase for Cranelix Engineers. It is built as a high-performance **Static Website** using HTML, JavaScript, and Tailwind CSS.

## 📁 Project Structure

*   `*.html`: The pages of the website (Home, About, Services, etc.).
*   `assets/js/main.js`: Handles the Mobile Menu and Contact Form logic.
*   `assets/css/style.css`: The "Product-Ready" style sheet.
*   `src/input.css`: (For Developers) The source CSS file.
*   `tailwind.config.js`: (For Developers) Design system configuration.

## 🛠️ How to Customize (For the Client)

### 1. Changing the Logo
Currently, the logo is a placeholder text ("CE"). To add a real logo image:
1.  Place your logo file (e.g., `logo.png`) in the `assets/` folder.
2.  Open `index.html`.
3.  Find the `<!-- Logo -->` section (around line 50).
4.  Replace the `<div class="w-10 h-10...">CE</div>` with:
    ```html
    <img src="assets/logo.png" alt="Cranelix Logo" class="h-10 w-auto">
    ```
5.  Repeat this for all HTML files (or ask a developer to do a "Find & Replace").

### 2. Updating Text & Content
*   **Phone Numbers/Email:** Open `index.html` (or any file) and search for `+91`. Update it in the Header and Footer sections.
*   **Services Text:** Edit `services.html` to change descriptions of your offerings.

### 3. Adding Images
The site currently uses placeholder gray boxes.
*   **To fix:** Save your actual photos (cranes, workshop, team) into the `assets/` folder.
*   **Update Code:** Search for `<div class="bg-slate-200` in the HTML files and replace those `<div>` blocks with real `<img>` tags.

## 🚀 Web3 & Future Scaling
This site is built on a **"Headless" / Static Architecture**. This is the industry standard for modern Web3 applications.
*   **Ready for Wallets:** You can easily add "Connect Wallet" buttons later using JavaScript (Ethers.js / Wagmi).
*   **No Backend Lock-in:** Since there is no traditional server database, this frontend can connect directly to Blockchain nodes or Smart Contracts in the future.

## 📧 Contact Forms
The forms use **Web3Forms** (Serverless).
*   **Action Required:** You MUST open `index.html` and `contact.html` and replace `YOUR_ACCESS_KEY_HERE` with your actual Access Key from [Web3Forms.com](https://web3forms.com/).

## 📦 Deployment
This site is ready for **Netlify**, **Vercel**, or **GitHub Pages**.
**To Deploy:** Simply drag and drop this entire folder into the Netlify Dashboard.
