# 📋 JW Meeting Attendance Message Generator

A lightweight, real-time, browser-only tool for generating WhatsApp-ready meeting attendance messages. Everything updates instantly as you enter the information, with no attendance data stored or transmitted.

**Official URL:** [https://jw-attendance.pages.dev/](https://jw-attendance.pages.dev/)
**GitHub Repository:** [JoshvaJoel/JWMeetingAttendance](https://github.com/JoshvaJoel/JWMeetingAttendance)

## 🏗️ Project Overview

This app simplifies the process of recording and sharing meeting attendance reports in a clean, professional, and WhatsApp-ready format. It is a fully client-side application, ensuring maximum privacy and speed.

### 💡 Main Purpose
To provide a consistent and error-free way to report attendance for congregation meetings.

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

## 🛡️ Privacy

Attendance information is processed entirely in the user's browser. The application does not require an account and **does not send, store, or share attendance data with a server**. Your records stay private and local to your device.

## ⚙️ Features

- **WhatsApp Message Formatter**: Auto-generates clean messages with appropriate emojis.
- **Smart Layouts**: Supports three modes: Kingdom Hall, Zoom, and Hybrid (Hall + Zoom).
- **URL Pre-filling**: Support for deep links to pre-populate congregation data from external tools.
- **Real-time Updates**: The generated message updates instantly as you type or change values.
- **Publisher Report**: Built-in support for recording publishers present and absent.
- **Message Rearranging**: Drag-and-drop (or arrow-based) ordering to customize how your report sections appear.
- **Automatic Meeting Type Detection**: Smartly detects whether a meeting is "Midweek" or "Weekend" based on the selected date, while allowing manual overrides.
- **Installable PWA**: Can be installed on supported mobile and desktop browsers for quick, offline-capable access.
- **Theme Support**: Includes both Light and Dark modes for comfortable viewing.

## 🔗 URL Parameters (Deep Linking)

The application supports pre-filling via URL search parameters. This is highly useful for integrating with external reporting tools.

### Available Parameters

| Parameter | Alias | Description | Example |
| --- | --- | --- | --- |
| `congregation` | `cong` | The name of the congregation. | `?cong=Chetpet` |
| `date` | - | ISO Date format `YYYY-MM-DD`. | `?date=2025-11-03` |
| `hall` | - | Attendance count at the Kingdom Hall. | `?hall=80` |
| `zoom` | - | Attendance count on Zoom. | `?zoom=8` |
| `mode` | - | Meeting mode: `hall`, `zoom`, or `hall_zoom`. | `?mode=hall_zoom` |
| `type` | - | Meeting type: `Midweek` or `Weekend`. | `?type=Midweek` |

### Handling Spaces
When passing names with spaces, use `%20` or `+`. Most modern browsers handle this automatically if you paste a link with actual spaces.

**Full Example:**
`https://jw-attendance.pages.dev/?congregation=Chetpet%20Congregation&date=2025-11-03&hall=80&zoom=8&mode=hall_zoom`

## 🛠️ Tech Stack

| Component | Description |
| --- | --- |
| **Next.js 15** | React Framework for the web. |
| **React 18** | Core UI library (v18.3.1 for stability). |
| **Tailwind CSS** | Styling engine. |
| **ShadCN UI** | Accessible UI components. |
| **Lucide React** | Icon library. |

## 🕊️ Spiritual Purpose

This project supports congregation organization and helps brothers focus more on ministry rather than administrative work.
> “Let all things take place decently and by arrangement.” — 1 Corinthians 14:40
