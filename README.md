# Workday Interview Meeting Invite Helper

A lightweight Chromium browser extension that automatically generates and formats interview meeting content in Workday by embedding the meeting link into a standardized, ready-to-use invitation body.

This extension is designed to reduce manual effort and ensure consistency when creating interview meeting invites in Workday.

---

## What This Extension Does

When you are creating or editing an interview meeting in Workday:

- Detects a meeting URL (e.g., Microsoft Teams link) displayed on the page
- Automatically generates formatted HTML content including:
  - A **“Join the meeting”** link
  - Interview reminders and best practices
- Copies the formatted content to your clipboard
- Allows you to paste it directly into the meeting invite body

A confirmation message appears once the content is copied.

---

## Who This Is For

- **Recruiters**
- **HR / HRIS teams**
- **Interview coordinators**
- **Developers or admins** supporting Workday recruiting workflows

No coding knowledge is required to use the extension.

---

## Supported Environment

- **Browser:** Any Chromium-based browser  
  (Chrome, Edge, Brave, etc.)
- **System:** Workday (interview scheduling pages)
- **Manifest Version:** Chrome Extension Manifest V3

---

## How It Works (High Level)

1. The extension runs a content script on the active page
2. It monitors the page for a meeting URL
3. When a new URL is detected:
   - HTML content is dynamically generated
   - The content is copied to the clipboard in rich-text format
4. You paste the content into the Workday meeting invite body 

---

## Installation (Manual / Developer Mode)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   
2. Open your browser and go to:
chrome://extensions or edge://extensions 

3. Enable Developer mode (top-right on Chrome and left-panel on Edge)

4. Click Load unpacked

5. Select the project folder containing:

- manifest.json

- content.js

6. The extension will now be available in your browser

---

## Usage

1. Navigate to an interview meeting page in Workday

2. Ensure the meeting link (e.g., Teams URL) is visible on the page

3. The extension will automatically:

- Detect the link

- Copy formatted interview content to your clipboard

4. Paste the content into the meeting invite body

---

## Permissions Explained

The extension requests the following permissions:

- activeTab – to access the current Workday page

- scripting – to run the content script

- <all_urls> – required to detect meeting links across Workday pages (developers can narrow down your tenant specific Workday URLs)

No data is stored or transmitted externally.

---

## Customization

Developers can modify:

- Interview reminder text

- Styling and formatting

- Detection frequency

- Target elements in Workday DOM

All logic lives in content.js.

---

## Limitations & Notes

- This extension relies on Workday’s DOM structure and data attributes(data-automation-id). Changes by Workday may require updates.

- Clipboard access requires browser permission and user interaction context.

- Designed for internal productivity use; not an official Workday product.

---	

## Disclaimer

This project is not affiliated with or endorsed by Workday, Inc.
Use at your own discretion in accordance with your organization’s policies.	

---

## License

MIT License

---
