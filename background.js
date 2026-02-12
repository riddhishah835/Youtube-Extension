import { API_KEY } from "./config.js";

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "SUMMARIZE") {

    fetch(
      "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Summarize the following YouTube transcript into clear bullet points:\n\n${msg.text.slice(0, 10000)}`
                }
              ]
            }
          ]
        })
      }
    )
      .then(res => res.json())
      .then(data => {
        console.log("Gemini raw response:", data);

        
        if (!data.candidates || !data.candidates.length) {
          sendResponse({ error: true });
          return;
        }

        const summary =
          data.candidates[0].content.parts[0].text;

        sendResponse({ summary });
      })
      .catch(err => {
        console.error("Gemini error:", err);
        sendResponse({ error: true });
      });

    return true; 
  }
});
