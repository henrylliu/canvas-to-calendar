const tokenInput = document.getElementById("token-input")
const domainInput = document.getElementById("canvas-domain")
const saveButton = document.getElementById("save-button")
const testButton = document.getElementById("test-button")

// Mock data for testing (replace with real API later)
const mockCourses = [
    { id: 11, name: "CSE 11" },
    { id: 12, name: "CSE 12" },
    { id: 21, name: "CSE 21" }
];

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

if (testButton) {
    testButton.addEventListener("click", () => {
        console.log("Courses (mock):");
        mockCourses.forEach(course => console.log(`- ${course.id}: ${course.name}`));
        alert(`Fetched ${mockCourses.length} courses (mock)!`);
    });
}

