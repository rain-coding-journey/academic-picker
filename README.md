# 🚧 AU-JRC Campus Gate Pass & Log System

![Status](https://img.shields.io/badge/status-active-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-Vanilla-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![EmailJS](https://img.shields.io/badge/EmailJS-Browser_SDK_v4-00A8E8)
![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub_Pages-222222?logo=github)

A browser-based campus gate entry/exit terminal, camera QR scanner, printable student QR pass generator, parent/guardian email notification system, and protected admin log dashboard built for **Arellano University — Jose Rizal Campus**.

---

## 📋 Table of Contents
- [1. Project Overview](#1-project-overview)
- [2. Tech Stack & Rationale](#2-tech-stack--rationale)
- [3. Core Functions & Technical Rationale](#3-core-functions--technical-rationale)
- [4. Architecture & Data Flow](#4-architecture--data-flow)
- [5. Setup and Installation](#5-setup-and-installation)
- [6. Testing Strategy](#6-testing-strategy)
- [7. Maintenance & Contributing](#7-maintenance--contributing)
- [8. Frequently Asked Questions (FAQ)](#8-frequently-asked-questions-faq)

---

## 1. Project Overview

### Purpose
The **AU-JRC Campus Gate Pass & Log System** (`au-jrc-gate-app`) digitizes campus entry and exit tracking for **Arellano University — Jose Rizal Campus**. It reduces manual typing at the gate by combining live camera QR scanning, student QR pass printing, automated parent/guardian email alerts via EmailJS, and a filterable admin dashboard with CSV export.

### Key Features
- 📷 **Live Camera QR Scanner:** Uses `html5-qrcode` in the Gate Terminal with `AUTO`, `FORCE TIME IN`, and `FORCE TIME OUT` modes plus duplicate-scan cooldown protection.
- 🎫 **Student QR Pass Generator & Print Layout:** Generates scannable QR passes (`qrcodejs`) containing student ID, full name, strand/section, and parent/guardian email, formatted with `@media print` for clean pass printing.
- ✉️ **Automated Parent / Guardian Email Alerts:** Integrates `@emailjs/browser@4` (`service_8sqan6f`) to notify parents or guardians when a student logs `TIME IN` or `TIME OUT`.
- 🛂 **Manual Gate Entry & Quick Time Out:** Supports `Student`, `Faculty/Staff`, and `Visitor` roles, automatic student directory lookup on ID blur, and instant `Quick Time Out` by ID or name.
- 📊 **Protected Admin Dashboard:** Session-gated dashboard displaying live counters (`Currently Inside`, `Students Today`, `Visitors Today`, `Total Logs`), multi-criteria filters, row actions, and CSV export (`AU-JRC-Gate-Logs-YYYY-MM-DD.csv`).

---

## 2. Tech Stack & Rationale

| Layer | Technology | Role & Selection Rationale |
| :--- | :--- | :--- |
| **Markup** | ![HTML5](https://img.shields.io/badge/-HTML5-E34F26?logo=html5&logoColor=white) **HTML5** | Clean, semantic layout separating the Gate Terminal, QR Pass Generator, and Admin Dashboard views without framework overhead. |
| **Styling** | ![CSS3](https://img.shields.io/badge/-CSS3-1572B6?logo=css3&logoColor=white) **CSS3** | Responsive grid and flex layouts, status badges, scrollable tables, toast notifications, and dedicated `@media print` rules for QR passes. |
| **Client Logic** | ![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?logo=javascript&logoColor=black) **Vanilla JavaScript (ES6+)** | Handles `Asia/Manila` clock updates, gate log state transitions, directory caching, search/date filtering, and CSV generation directly in the browser. |
| **QR Libraries** | **`qrcodejs` & `html5-qrcode`** | Client-side libraries loaded via CDN to render printable student QR passes and decode live camera feeds without a custom backend. |
| **Email Delivery** | ![EmailJS](https://img.shields.io/badge/-EmailJS-00A8E8) **`@emailjs/browser@4`** | Sends student check-in/check-out alerts directly from browser events using configured service and template IDs. |
| **Persistence & Hosting** | **`localStorage` / GitHub Pages** | Stores gate logs and student directory data locally in the browser (`aujrc_gate_logs_v1`, `aujrc_student_directory_v1`) and hosts static assets on GitHub Pages. |

---

## 3. Core Functions & Technical Rationale

### 🔹 `processGateAction(payload)`
- **Purpose:** Validates and records a `TIME IN` or `TIME OUT` movement, updates an active `INSIDE` record when checking out, saves to `localStorage`, refreshes UI views, and triggers parent email alerts.
- **Inputs:** `{ role, actionType, personId, fullName, details, parentEmail, remarks }`
- **Outputs:** Created or updated log entry object (or `null` if required ID/name fields are missing).
- **Rationale:** Centralizes manual entries and QR scans into a single state transition path so timestamps, status badges, and notifications stay consistent.

### 🔹 `handleScannedQr(decodedText)`
- **Purpose:** Parses scanned QR pass payloads (JSON pass data or plain student ID), enforces a 3.5-second duplicate-scan cooldown, resolves student details from the directory, and logs `IN` or `OUT`.
- **Inputs:** `decodedText` (String from `html5-qrcode`)
- **Outputs:** Calls `processGateAction(...)` and updates `#lastScanBox` with the latest scan summary.
- **Rationale:** Prevents accidental double-logging while a student pass remains in front of the camera and speeds up gate throughput.

### 🔹 `handleQrGenerateSubmit(e)`
- **Purpose:** Reads student pass inputs, saves/updates the student record in `studentDirectory`, renders a QR code in `#qrCodeBox`, populates the printable pass preview, and enables **Print QR Pass**.
- **Inputs:** `e` (Form Submit Event), `qrStudentId`, `qrFullName`, `qrStrandSection`, `qrParentEmail`
- **Outputs:** Rendered QR pass preview in `#printablePass` and updated `aujrc_student_directory_v1` storage.
- **Rationale:** Lets students create a standardized pass that includes their parent email for future QR scans without retyping contact details at the gate.

### 🔹 `sendParentNotification({ entry, actionType, timestamp })`
- **Purpose:** Sends a formatted check-in or check-out notification to a student's `parentEmail` via EmailJS when `EMAILJS_CONFIG` is configured.
- **Inputs:** `{ entry, actionType, timestamp }`
- **Outputs:** Async EmailJS `send` request and user toast feedback indicating success or configuration/send status.
- **Rationale:** Keeps parents/guardians informed of campus arrivals and departures while keeping log recording non-blocking if email delivery fails.

---

## 4. Architecture & Data Flow

```text
+-----------------------------------------------------------------------+
|                        CLIENT BROWSER (SPA)                           |
|                                                                       |
|  +--------------------+  +--------------------+  +------------------+ |
|  |   Gate Terminal    |  | QR Pass Generator  |  | Admin Dashboard  | |
|  | (Camera + Manual)  |  | (Form + Print Pass)|  | (Auth + Filters) | |
|  +---------+----------+  +---------+----------+  +--------+---------+ |
|            |                       |                      |           |
|            +-----------+-----------+----------------------+           |
|                        |                                              |
|                        v                                              |
|  +-----------------------------------------------------------------+  |
|  |                  app.js State & Controllers                     |  |
|  |     (logs, studentDirectory, currentRole, scanner state)        |  |
|  +------------+----------------------------------+------------------+  |
|               |                                  |                    |
+---------------|----------------------------------|--------------------+
                | localStorage                     | HTTPS (SDK)
                v                                  v
+-------------------------------+  +------------------------------------+
|     Browser localStorage      |  |     EmailJS API (@emailjs/browser) |
|  - aujrc_gate_logs_v1         |  |  - Service: service_8sqan6f        |
|  - aujrc_student_directory_v1 |  |  - Template Variables ({{...}})    |
+-------------------------------+  +------------------------------------+







5. Setup and Installation
Prerequisites
A modern web browser (Chrome, Edge, Brave, or Opera GX)

Git and Node.js (optional, for local static serving and version control)

An EmailJS account with a configured service (service_8sqan6f), email template, and public key

Installation Steps
Clone or navigate to the project directory:

PowerShell
cd C:\Users\Admin\VSCODE\au-jrc-gate-app
Configure EmailJS in app.js:

JavaScript
const EMAILJS_CONFIG = {
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
  serviceId: 'service_8sqan6f',
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID'
};
Ensure your EmailJS template uses these variables:

{{to_email}}

{{student_name}}

{{student_id}}

{{strand_section}}

{{action_label}}

{{log_date}}

{{log_time}}

{{campus_name}}

Serve the project locally (recommended for camera permissions):

PowerShell
npx serve .
Push to GitHub and enable GitHub Pages (Settings > Pages -> main branch, / (root)):

PowerShell
git add index.html style.css app.js README.md
git commit -m "Update gate app with QR scanner, pass generator, and README"
git push -u origin main
6. Testing Strategy
Layout & Clock Verification: Open the app and confirm the Asia/Manila clock ticks every second, tabs switch cleanly between Gate Terminal, QR Pass Generator, and Admin Dashboard, and initial logs start empty (0 Inside).

QR Generator & Print Verification: Switch to QR Pass Generator, submit a test student record with a parent email, verify the QR code renders in Printable Pass Preview, and test Print QR Pass (window.print()) to confirm non-pass UI hides via .no-print.

Camera Scanner & Manual Entry Verification: Test manual TIME IN and TIME OUT entries, Quick Time Out, and Start Camera over https:// or localhost to confirm QR decoding and automatic status updates.

Admin Dashboard & EmailJS Verification: Sign in to the Admin Dashboard (admin / aujrc2026), test search/role/status/date filters, export CSV, and trigger a student log with a test parent email to verify EmailJS delivery.

7. Maintenance & Contributing
Codebase Hygiene: Keep markup, styles, and scripts separated across index.html, style.css, and app.js without inline comments in source files.

Credentials & Security: Because this is a static client-side application, ADMIN_CREDENTIALS and EmailJS client keys are visible in frontend code. Rotate admin credentials before broader deployment and restrict allowed origins in EmailJS.

Git Workflow: Commit targeted changes to main and verify the GitHub Pages deployment workflow completes after pushing.

8. Frequently Asked Questions (FAQ)
What are the default Admin Dashboard login credentials?
Username: admin

Password: aujrc2026
You can change these in app.js under ADMIN_CREDENTIALS.

Why does the camera QR scanner require https:// or localhost?
Browsers restrict webcam/camera access on insecure http:// non-localhost origins. Host on GitHub Pages (https://rain-coding-journey.github.io/au-jrc-gate-app/) or run a local server such as npx serve ..

How do I clear old saved logs or student directory entries in the browser?
Open DevTools Console (F12 -> Console) on the site and run:

JavaScript
localStorage.removeItem('aujrc_gate_logs_v1');
localStorage.removeItem('aujrc_student_directory_v1');
location.reload();
Why didn't a parent email send when logging a student?
Confirm the role is set to Student, a valid parentEmail is entered, and both publicKey and templateId in EMAILJS_CONFIG inside app.js are replaced with real values from your EmailJS dashboard.
