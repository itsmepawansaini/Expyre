require("dotenv").config();
const axios = require("axios");
const cron = require("node-cron");
const csv = require("csvtojson");
const sendSlackNotification = require("./slackNotifier");

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 2000;

async function fetchDomains() {
  try {
    const { data } = await axios.get(process.env.SHEET_CSV_URL);
    const jsonArray = await csv().fromString(data);
    return jsonArray.map((row) => ({
      name: row.Name,
      url: row.URL,
    }));
  } catch (err) {
    return [];
  }
}

async function getDomainExpiry(domain) {
  const cleanDomain = domain.replace(/https?:\/\//, "").replace(/\/$/, "");
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const { data } = await axios.get("https://www.whoisxmlapi.com/whoisserver/WhoisService", {
        params: {
          apiKey: process.env.WHOISXML_API_KEY,
          domainName: cleanDomain,
          outputFormat: "JSON",
        },
        timeout: 5000,
      });

      const registryData = data?.WhoisRecord?.registryData;
      if (!registryData) return null;

      return new Date(registryData.expiresDate || registryData.registryExpiryDate);
    } catch (err) {
      if (attempt < MAX_RETRIES) await new Promise((r) => setTimeout(r, RETRY_DELAY_MS));
    }
  }
  return null;
}

async function checkDomain(site) {
  try {
    const expiryDate = await getDomainExpiry(site.url);
    if (!expiryDate) return;

    const today = new Date();
    const diffDays = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));

    if (diffDays <= 10) {
      await sendSlackNotification(site, diffDays);
    }
  } catch {
    // ignore
  }
}

async function runCheck() {
  const domains = await fetchDomains();
  if (!domains.length) return;

  for (const site of domains) {
    await checkDomain(site);
  }
}

(async () => {
  await runCheck();
})();

cron.schedule("0 9 */5 * *", async () => {
  await runCheck();
});
