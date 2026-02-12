# 🎥 AI YouTube Summarizer Chrome Extension

A Chrome extension that summarizes YouTube video transcripts into clear bullet points using the Google Gemini API.

---

## ✨ Features

- Extracts transcript from YouTube videos
- Generates clear bullet-point summaries
- Fast and lightweight
- Built using Manifest v3

---

## 🛠 Setup Instructions

### 1️⃣ Download the Project

- Click **Code → Download ZIP**
- Extract the folder

OR

git clone https://github.com/YOUR_USERNAME/ai-youtube-extension.git


---

### 2️⃣ Add Your API Key

1. Inside the project folder, rename:

   config.example.js

   to:

   config.js

2. Open `config.js`
3. Replace:

   export const API_KEY = "YOUR_API_KEY_HERE";

   with your own Gemini API key.

---

### 3️⃣ Load the Extension in Chrome

1. Open Chrome
2. Go to:

   chrome://extensions/

3. Enable **Developer Mode**
4. Click **Load Unpacked**
5. Select the project folder

The extension should now be installed.

---

## 🔐 Important

This repository does not include any API keys.

Each user must provide their own API key in `config.js`.

---

## 🧠 Tech Stack

- JavaScript
- Chrome Extension (Manifest v3)
- Google Gemini API
