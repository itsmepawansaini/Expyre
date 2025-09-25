# Expyre – Domain Expiry Checker & Notifier

**Expyre** is an automated Node.js tool that helps you **monitor domain expirations**. It fetches your domain list from a **Google Sheet**, checks the expiry dates via **WhoisXML API**, and sends **Slack notifications** if a domain is expiring within the next 10 days. This ensures you never miss a domain renewal and keeps your websites online.

---

## Features

- Monitor multiple domains using a **Google Sheet**.  
- Fetch domain expiry dates using **WhoisXML API**.  
- Sends **Slack notifications** for domains expiring soon.  
- Scheduled automatic checks using **Node-Cron** (runs every 5 days by default).  
- Retry mechanism for API failures to ensure reliability.  
- Modular and clean code structure.  

---

## Workflow

1. **Google Sheet**: Store all domains you want to monitor in a Google Sheet (columns: `Name` and `URL`).  
2. **Expyre**: Fetches the domain list from the Google Sheet.  
3. **WhoisXML API**: Retrieves expiry dates for each domain.  
4. **Slack Notifications**: Sends a formatted block quote message if a domain is expiring within 10 days.  
5. **Cron**: Automatically repeats the check every 5 days.  

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/itsmepawansaini/Expyre-Domain-Expiry-Checker-Notifier.git
cd expyre
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file

```env
WHOISXML_API_KEY=your_whoisxml_api_key
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/XXXXXXXXX/XXXXXXXXX/XXXXXXXXXXXXXXXXXX
SHEET_CSV_URL=https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv
```

**Explanation:**

- `WHOISXML_API_KEY` → Get it from [WhoisXML API](https://whoisxmlapi.com/).  
- `SLACK_WEBHOOK_URL` → Get it from [Slack Incoming Webhooks](https://api.slack.com/messaging/webhooks).  
- `SHEET_CSV_URL` → Publish your Google Sheet to the web as CSV.  

### 4. Google Sheet Format

| Name             | URL                   |
|-----------------|----------------------|
| Google          | https://google.com/ |
| Microsoft       | https://microsoft.com/ |

- Column names must be exactly `Name` and `URL`.  
- Add as many domains as needed.  

### 5. Run the app

To run **once immediately**:

```bash
node index.js
```

Cron job is already included to run **every 5 days at 9 AM**.

### 6. Slack Notification Format

```
> :siren: *Site Down Notification*
> *Site:* Google (https://google.com/)
> *Status:* Offline
> *Reason:* Domain Expired
> *Details:* The domain registration has expired & is pending renewal.
> *Last Updated:* September 25, 2025
> *Expires in:* 10 Days
```

---

## Folder Structure

```
.
├── index.js   # Main domain checking script
├── slackNotifier.js    # Slack notification module
├── package.json
├── .env
└── README.md
```

---

## Dependencies

- [axios](https://www.npmjs.com/package/axios) – HTTP requests  
- [node-cron](https://www.npmjs.com/package/node-cron) – Cron scheduling  
- [csvtojson](https://www.npmjs.com/package/csvtojson) – Convert Google Sheet CSV to JSON  
- [dotenv](https://www.npmjs.com/package/dotenv) – Environment variables  

---

## License

MIT License © 2025
