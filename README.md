# Bafethu Events & Logistics Website

A complete React + Vite frontend website for Bafethu Events & Logistics, an event equipment hiring company at 1357 Mkoba 3, Gweru, Zimbabwe.

## Installation

```bash
npm install
```

## Run

```bash
npm run dev
```

## Change WhatsApp Number

Update `WHATSAPP_NUMBER` in:

```text
src/data/business.js
```

Use the international format without `+`, for example `263775524121`.

## Change Email

Update `email` in:

```text
src/data/business.js
```

For the contact form EmailJS placeholder, update these values in:

```text
src/pages/Contact.jsx
```

- `YOUR_SERVICE_ID`
- `YOUR_TEMPLATE_ID`
- `YOUR_PUBLIC_KEY`

## Change Images

Replace files in:

```text
src/assets/images
```

Keep the same filenames, or update the imports in `src/data/services.js`, `src/data/projects.js`, and page files.

## Change Business Information

Most shared contact and service coverage details live in:

```text
src/data/business.js
```

Page-specific wording is in:

```text
src/pages
```

## Build

```bash
npm run build
```
