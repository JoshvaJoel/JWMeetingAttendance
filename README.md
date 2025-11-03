# 📋 JW Territory Attendance Message Generator
🏗️ Project Overview

This web app helps congregation brothers easily generate formatted WhatsApp attendance messages for Kingdom Hall and Zoom meetings.
It’s fully static and securely hosted on Cloudflare Pages.

💡 Main Purpose

To simplify the process of recording and sharing meeting attendance reports in a clean, WhatsApp-ready message format.

Example output:

Chetpet Congregation
📖 Midweek Meeting - Monday, 3 Nov 2025
💻+⛪️ Zoom + Kingdom Hall Attendance

📊 Total Attendance: 88

Attendance List:
Zoom: 0
Kingdom Hall: 88

⚙️ Features
💬 WhatsApp Message Formatter

Auto-generates clean messages with appropriate emojis.

Smart layout for different attendance types:

Zoom only

Kingdom Hall only

Combined Zoom + Kingdom Hall

Output matches official congregation format (including date and meeting type).

☁️ Cloudflare Pages Ready

Fully static deployment (no backend hosting needed).

Uses Next.js static export for fast global delivery.

Works securely and privately in any browser.

🛠️ Tech Stack
| Component | Description |
| --- | --- |
| Next.js | Core frontend framework (React-based, static build) |
| TypeScript / JavaScript | Logic and interactivity |
| Tailwind CSS | Styling for responsive and clean UI |
| Cloudflare Pages | Free and secure global static hosting |

Ensure your next.config.js includes:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
};

module.exports = nextConfig;
```


🧩 Usage Instructions

1.  Open the hosted page (e.g., https://jw.attendance.joshva.in )
2.  Enter congregation name, meeting type, and attendance counts.
3.  Choose “Zoom”, “Kingdom Hall”, or both.
4.  Click Submit — WhatsApp message appears instantly.
5.  Click Copy Message and share in the group.

🪄 Future Enhancements

*   Auto WhatsApp integration (via official WhatsApp Cloud API).
*   CSV export for monthly summaries.
*   Multi-language support (Tamil, English).
*   Role-based access for congregation coordinators


👨‍💻 Developer Notes

*   All data remains local in the browser — no personal data is transmitted.
*   Static build ensures zero-cost deployment and fast global performance.
*   Can be integrated later with n8n for automation workflows (Telegram or Twitter posting).

🕊️ Spiritual Purpose

This project supports congregation organization and helps brothers focus more on ministry rather than administrative work —
“Let all things take place decently and by arrangement.” — 1 Corinthians 14:40, NWT.
