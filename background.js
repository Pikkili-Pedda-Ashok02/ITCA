
chrome.runtime.onMessage.addListener(
  (message, sender, sendResponse) => {
    if (message.action === "testRuntime") {
      sendResponse({
        message: "Runtime API is working!"
      });
    }
  }
);

// Listen for scheduled alarms
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "practiceAlarm") {
    chrome.notifications.create("alarmNotification", {
      type: "basic",
      iconUrl: "icon.png",
      title: "Alarm Test",
      message: "Your 30-second test alarm has finished!"
    });
  }
});
