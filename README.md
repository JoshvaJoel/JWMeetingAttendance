# 📋 JW Meeting Attendance Message Generator

A specialized web application designed to help congregation brothers easily generate formatted WhatsApp attendance messages for Kingdom Hall and Zoom meetings.

**Official URL:** [https://jw-attendance.pages.dev/](https://jw-attendance.pages.dev/)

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

The application supports pre-filling via URL search parameters. This is highly useful for integrating with external reporting tools or creating bookmarks for specific congregations.

### Available Parameters

| Parameter | Alias | Description | Example |
| --- | --- | --- | --- |
| `congregation` | `cong` | The name of the congregation. | `?cong=Chetpet` |
| `date` | - | ISO Date format `YYYY-MM-DD`. | `?date=2025-11-03` |
| `hall` | - | Attendance count at the Kingdom Hall. | `?hall=80` |
| `zoom` | - | Attendance count on Zoom. | `?zoom=8` |
| `mode` | - | Meeting mode: `hall`, `zoom`, or `hall_zoom`. | `?mode=hall_zoom` |
| `type` | - | Meeting type: `Midweek` or `Weekend`. | `?type=Midweek` |

### Handling Spaces and Special Characters
When passing names with spaces, use `%20` or `+`. Most modern browsers will handle this automatically if you paste a link with actual spaces.

**Full Example:**
`https://jw-attendance.pages.dev/?congregation=Chetpet%20Congregation&date=2025-11-03&hall=80&zoom=8&mode=hall_zoom`

## 💻 GitHub Repository

The source code for this application is open source and available on GitHub:
[JoshvaJoel/JWMeetingAttendance](https://github.com/JoshvaJoel/JWMeetingAttendance)

## 📁 Project Structure

```text
├── src/
│   ├── app/             # Next.js App Router (pages and layouts)
│   │   ├── globals.css  # Global Tailwind styles & Theme variables
│   │   ├── layout.tsx   # Root layout with PWA and Analytics
│   │   └── page.tsx     # Home page entry
│   ├── components/      # React components
│   │   ├── ui/          # ShadCN UI components (Button, Input, etc.)
│   │   ├── icons/       # Custom SVG icons (WhatsApp)
│   │   ├── meeting-form.tsx # Main application logic and UI
│   │   └── install-pwa-button.tsx # PWA installation handler
│   ├── hooks/           # Custom React hooks (use-toast)
│   └── lib/             # Utilities and shared types
├── public/              # Static assets (manifest.json, icons)
└── next.config.ts       # Next.js configuration (PWA & Static Export)
```

## ⚙️ Features

- **WhatsApp Message Formatter**: Auto-generates clean messages with appropriate emojis.
- **Smart Layouts**: Supports three modes (Hall, Zoom, Hybrid).
- **URL Pre-filling**: Support for deep links from external reporting tools.
- **Real-time Updates**: The message updates instantly as you type.
- **Privacy First**: All data remains local in the browser.
- **PWA Ready**: Installable on mobile devices for offline-capable access.
- **Theme Support**: Includes both Light and Dark modes.

## 🛠️ Tech Stack

| Component | Description |
| --- | --- |
| **Next.js 15** | React Framework for the web. |
| **React 18** | Core UI library (v18.3.1 for stability). |
| **Tailwind CSS** | Styling engine. |
| **ShadCN UI** | Accessible UI components. |
| **Lucide React** | Icon library. |

## 🧩 Usage Instructions

1. **Enter Details**: Fill in the congregation name and select the meeting date.
2. **Choose Mode**: Select "Kingdom Hall", "Zoom", or "Hall + Zoom".
3. **Input Data**: Enter the attendance counts or names.
4. **Copy & Share**: Click **Copy Message** or **Share to WhatsApp** to distribute the report instantly.

## 🕊️ Spiritual Purpose

This project supports congregation organization and helps brothers focus more on ministry rather than administrative work.
> “Let all things take place decently and by arrangement.” — 1 Corinthians 14:40
