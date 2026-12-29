
const result = document.getElementById("result");

// 1. STORAGE API
document.getElementById("save").addEventListener("click", async () => {
  await chrome.storage.local.set({
    studentName: "Student",
    studyMode: true
  });

  const data = await chrome.storage.local.get([
    "studentName",
    "studyMode"
  ]);

  result.textContent = JSON.stringify(data);
});

// 2. TABS API
document.getElementById("tabs").addEventListener("click", async () => {
  const tabs = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  result.textContent = "Current tab: " + tabs[0].url;
});

// 3. ALARMS API
document.getElementById("alarm").addEventListener("click", async () => {
  await chrome.alarms.create("practiceAlarm", {
    delayInMinutes: 0.5
  });

  result.textContent = "Alarm scheduled for 30 seconds!";
});

// 4. NOTIFICATIONS API
document.getElementById("notify").addEventListener("click", async () => {
  await chrome.notifications.create("testNotification", {
    type: "basic",
    iconUrl: "icon.png",
    title: "Chrome API Playground",
    message: "Your notification API is working!"
  });

  result.textContent = "Notification requested!";
});

// 5. RUNTIME API
document.getElementById("runtime").addEventListener("click", async () => {
  const response = await chrome.runtime.sendMessage({
    action: "testRuntime"
  });

  result.textContent = response.message;
});
