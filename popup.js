const tokenInput = document.getElementById("token-input")
const saveButton = document.getElementById("save-token")


// Get stored token (if there is one)
chrome.storage.local.get(["canvasToken"], (result) => {
    if (result.canvasToken) {
      tokenInput.value = result.canvasToken;
    }
  });

// Save token when button is clicked
saveButton.addEventListener("click", () => {
    const tokenValue = tokenInput.value.trim();
    if (!tokenValue) return;
  
    chrome.storage.local.set({ canvasToken: tokenValue }, () => {
      console.log("Canvas token saved");
      alert("Token saved successfully!");
    });
  });