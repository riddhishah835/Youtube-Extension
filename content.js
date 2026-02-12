const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function openTranscript() {
  
  const moreBtn = document.querySelector('tp-yt-paper-button#expand');
  if (moreBtn) moreBtn.click();

  await sleep(1000);

 
  const transcriptBtn = [...document.querySelectorAll("button")]
    .find(btn => btn.innerText?.toLowerCase().includes("transcript"));

  if (transcriptBtn) transcriptBtn.click();
}


async function waitForTranscript() {
  for (let i = 0; i < 20; i++) {
    const segments = document.querySelectorAll(
      "ytd-transcript-segment-renderer"
    );
    if (segments.length > 0) return segments;
    await sleep(500);
  }
  return [];
}

async function getCaptions() {
  const segments = await waitForTranscript();

  let captions = "";
  segments.forEach(seg => {
    captions += seg.innerText + " ";
  });

  return captions.trim();
}
chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.type === "GET_CAPTIONS") {
    (async () => {
      try {
        console.log("📩 Message received");

        await openTranscript();
        console.log("📖 Transcript opened");

        const captions = await getCaptions();
        console.log("🧾 Captions length:", captions.length);

        sendResponse({ captions });
      } catch (err) {
        console.error("❌ Error in content script:", err);
        sendResponse({ captions: "" });
      }
    })();

    return true;
  }
});

