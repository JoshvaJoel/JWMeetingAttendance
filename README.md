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
| **ShadCN UI** | Professionally designed accessible components. |
| **Lucide React** | Beautiful and consistent iconography. |

## 📁 Project Structure

```text
├── public/              # Static assets (icons, manifest)
├── src/
│   ├── ai/              # Genkit AI configuration (if applicable)
│   ├── app/             # Next.js App Router (pages and layouts)
│   │   ├── globals.css  # Global styles and Tailwind configuration
│   │   ├── layout.tsx   # Root layout with fonts and metadata
│   │   └── page.tsx     # Main application entry point
│   ├── components/      # React components
│   │   ├── ui/          # Reusable ShadCN UI components
│   │   ├── icons/       # Custom SVG icons (e.g., WhatsApp)
│   │   ├── meeting-form.tsx # Core logic for the attendance generator
│   │   └── install-pwa-button.tsx # PWA installation handler
│   ├── hooks/           # Custom React hooks (e.g., use-toast)
│   └── lib/             # Utility functions and shared constants
├── next.config.ts       # Next.js configuration
├── package.json         # Project dependencies and scripts
└── tailwind.config.ts   # Tailwind CSS theme customization
```

## 🧩 Usage Instructions

1. **Enter Details**: Fill in the congregation name and select the meeting date.
2. **Choose Mode**: Select "Kingdom Hall", "Zoom", or "Hall + Zoom".
3. **Input Data**: Enter the attendance counts or names.
4. **Copy & Share**: Click **Copy Message** or **Share to WhatsApp** to distribute the report instantly.

## 👨‍💻 Developer Notes

- The project uses `output: 'export'` in `next.config.ts` for static hosting compatibility.
- The `MeetingForm` component is the heart of the application, handling all state and formatting logic.

## 🕊️ Spiritual Purpose

This project supports congregation organization and helps brothers focus more on ministry rather than administrative work.
> “Let all things take place decently and by arrangement.” — 1 Corinthians 14:40
