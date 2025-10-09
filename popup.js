const tokenInput = document.getElementById("token-input")
const domainInput = document.getElementById("canvas-domain")
const saveButton = document.getElementById("save-button")
const testButton = document.getElementById("test-button")
const coursesList = document.getElementById("courses-list");

// Get stored token and domain (if there is one)
chrome.storage.local.get(["canvasToken", "canvasDomain"], (result) => {
    if (result.canvasToken) {tokenInput.value = result.canvasToken;}
    if (result.canvasDomain) {domainInput.value = result.canvasDomain;}
});

// Save token and domain when button is clicked
saveButton.addEventListener("click", () => {
    const tokenValue = tokenInput.value.trim();
    const domainValue = domainInput.value.trim();
    
    if (!tokenValue || !domainValue) {
        alert("Please enter both a token and a domain")
        return;
    }
  
    chrome.storage.local.set({ canvasToken: tokenValue, canvasDomain: domainValue}, () => {
        console.log("Canvas token and domain saved");
        alert("Saved successfully!");
    });
});

testButton.addEventListener("click", () => {
  chrome.storage.local.get(["canvasDomain", "canvasToken"], ({ canvasDomain, canvasToken }) => {
    if (!canvasDomain || !canvasToken) {
      alert("Please save your Canvas domain and token first.");
      return;
    }
    console.log("[popup] Sending FETCH_COURSES message to background...")

    chrome.runtime.sendMessage(
        { type: "FETCH_COURSES", domain: canvasDomain, token: canvasToken },
        (response) => {
          if (chrome.runtime.lastError) {
            console.error("[popup] Runtime error:", chrome.runtime.lastError.message);
            alert("Extension error: " + chrome.runtime.lastError.message);
            return;
          }
          if (response.success) {
            console.log("Courses fetched:", response.data);
            alert(`Fetched ${response.data.length} courses! Check console for details.`);

            if (coursesList) {
              coursesList.innerHTML = "";
              response.data.forEach(course => {
                const li = document.createElement("li");
                li.textContent = `${course.id}: ${course.name}`;
                coursesList.appendChild(li);
              });
            }
  
          } else {
            console.error("Failed to fetch courses:", response.error);
            alert("Failed to fetch courses: " + response.error);
          }
        }
      );
    });
  });