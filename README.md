# 📋 JW Meeting Attendance Message Generator

A specialized web application designed to help congregation brothers easily generate formatted WhatsApp attendance messages for Kingdom Hall and Zoom meetings.

## 🏗️ Project Overview

This app simplifies the process of recording and sharing meeting attendance reports in a clean, professional, and WhatsApp-ready format. It is a fully client-side application, ensuring privacy and speed.

### 💡 Main Purpose
To provide a consistent and error-free way to report attendance.

**Example output:**
```text
Chetpet Congregation
📖 Midweek Meeting - Monday, 3 Nov 2025
🏠+💻 Kingdom Hall + Zoom Attendance

📊 Total Attendance: 88

📋 Attendance List:
🏠 Kingdom Hall: 80
💻 Zoom: 8
```

## 🔗 URL Parameters (Deep Linking)

You can pre-fill the application by passing parameters in the URL. This is useful for connecting with other reporting tools.

**Available Parameters:**
- `cong` or `congregation`: Congregation Name (e.g., `?cong=Greenfield`)
- `date`: ISO Date format `YYYY-MM-DD` (e.g., `?date=2025-11-03`)
- `hall`: Number present at the Hall
- `zoom`: Number present on Zoom
- `mode`: Meeting mode (`hall`, `zoom`, or `hall_zoom`)
- `type`: Meeting type (`Midweek` or `Weekend`)

**Example:**
`https://attendance-app.web.app/?congregation=Chetpet&date=2025-11-03&hall=80&zoom=8&mode=hall_zoom`

## ⚙️ Features

- **WhatsApp Message Formatter**: Auto-generates clean messages with appropriate emojis.
- **Smart Layouts**: Supports three modes:
  - 🏠 **Kingdom Hall only**
  - 💻 **Zoom only** (with detailed attendee list)
  - 🏠+💻 **Combined Zoom + Kingdom Hall**
- **Real-time Updates**: The message updates instantly as you type.
- **Publisher Reporting**: Optional section for congregation publisher statistics.
- **Privacy First**: All data remains local in the browser; no personal data is transmitted or stored.
- **PWA Ready**: Can be installed on mobile devices for offline-like access.

## 🛠️ Tech Stack

| Component | Description |
| --- | --- |
| **Next.js 15** | Core framework for performance and structure. |
| **React 19** | Modern UI component library. |
| **TypeScript** | Type-safe development. |
| **Tailwind CSS** | Utility-first styling for a clean, responsive UI. |
| **ShadCN UI** | Reusable accessible components. |
| **Lucide React** | Consistent iconography. |

## 📁 Project Structure

```text
├── src/
│   ├── app/             # Next.js App Router
│   │   ├── globals.css  # Global styles
│   │   ├── layout.tsx   # Root layout
│   │   └── page.tsx     # Home page entry
│   ├── components/      # React components
│   │   ├── ui/          # ShadCN UI components
│   │   ├── meeting-form.tsx # Main logic
│   │   └── ...
│   ├── hooks/           # Custom hooks
│   └── lib/             # Utilities & types
```

## 🧩 Usage Instructions

1. **Enter Details**: Fill in the congregation name and select the meeting date.
2. **Choose Mode**: Select "Kingdom Hall", "Zoom", or "Hall + Zoom".
3. **Input Data**: Enter the attendance counts or names.
4. **Copy & Share**: Click **Copy Message** or **Share to WhatsApp** to distribute the report instantly.

## 🕊️ Spiritual Purpose

This project supports congregation organization and helps brothers focus more on ministry rather than administrative work.
> “Let all things take place decently and by arrangement.” — 1 Corinthians 14:40
