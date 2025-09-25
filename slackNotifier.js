const axios = require("axios");
require("dotenv").config();

async function sendSlackNotification(site, diffDays) {
  const now = new Date();
  const lastUpdated = now.toLocaleString("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const message = `
> 🚨 *Site Down Notification*
*Site:* ${site.name} (${site.url})
*Status:* Offline
*Reason:* Domain Expired
*Details:* The domain registration has expired & is currently pending renewal. The website will be restored once the renewal process is complete.
*Last Updated:* ${lastUpdated} IST
*Expires in:* ${diffDays} Days
`;

  try {
    await axios.post(process.env.SLACK_WEBHOOK_URL, { text: message });
  } catch (err) {
    console.error("Something Went Wrong!");
  }
}

module.exports = sendSlackNotification;
