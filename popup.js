const btn = document.querySelector(".sum-btn");
const output = document.querySelector(".box-content");

btn.addEventListener("click", async () => {
  output.innerText = "Injecting script...";

  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["content.js"]
  });

  output.innerText = "Reading captions...";

  chrome.tabs.sendMessage(tab.id, { type: "GET_CAPTIONS" }, (response) => {
    if (chrome.runtime.lastError) {
      output.innerText = "❌ No response from page";
      return;
    }

    if (!response || !response.captions) {
      output.innerText = "❌ No captions found";
      return;
    }

    output.innerText = "Summarizing with AI...";

    chrome.runtime.sendMessage(
      {
        type: "SUMMARIZE",
        text: response.captions
      },
      (res) => {
        if (!res || res.error) {
          output.innerText = "❌ AI failed";
        } else {
          output.innerText = res.summary;
        }
      }
    );
  });
});
