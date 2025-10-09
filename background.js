async function fetchAllActiveCourses(domain, token) {
    let page = 1;
    const courses = [];
    while (true) {
        const response = await fetch(
            `${domain}/api/v1/courses?enrollment_state=active&page=${page}`,
            {headers: {"Authorization": `Bearer ${token}`}}
            );
            if (!response.ok) throw new Error(`Canvas API error: ${response.status}`);
            const data = await response.json();
            if (data.length === 0) break;
            courses.push(...data);
            page++;
        }
    return courses;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "FETCH_COURSES") {
        const { domain, token } = message;
        fetchAllActiveCourses(domain, token)
        .then(courses => {
            console.log("[background] All active courses fetched:", courses);
            sendResponse({ success: true, data: courses });
        })
        .catch(err => {
            console.error("[background] Error fetching courses:", err);
            sendResponse({ success: false, error: err.message });
        });
        return true;
    }
});