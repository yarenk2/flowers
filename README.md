# 🌸 Flora Studio — Boutique Florist & Plant Care Web Application

**Flora Studio** is a responsive, multi-page boutique florist and indoor plant studio website created as a collaborative university project for the **Web Design** course. The platform combines editorial visual presentation with practical interactive tools to help visitors explore floral arrangements, learn plant care routines, estimate custom event pricing, and locate the studio.

---

## 🎯 Project Purpose & Overview

Modern boutique florists need more than a static gallery—customers want clear guidance on plant maintenance and transparent estimates for special events. **Flora Studio** addresses this by organizing the user journey across four dedicated pages, supported by custom CSS layout architecture and vanilla JavaScript interactivity.

---

## 📄 Pages & Functional Highlights

### 1. Home (`index.html`)
- **Hero Showcase & Brand Identity:** Introduces the Flora Studio aesthetic with curated visual storytelling and clear navigation across all sections.
- **Featured Floral Arrangements:** Highlights signature bouquets and terrariums (`bouquet.jpg`, `velvet.jpg`, `orchid.jpg`, `jewelorchid.jpg`, `desert-terrarium.jpg`, `forest-terrarium.jpg`) with balanced card framing.

### 2. About & Plant Care Guide (`about.html`)
- **Studio Story:** Shares the background, design philosophy, and botanical curation approach of Flora Studio.
- **Interactive Plant Care Cards:** Displays structured care cards equipped with visual difficulty/light/watering badges so users can quickly identify suitable indoor plants.

### 3. Services & Price Calculator (`services.html`)
- **Service Packages & Badges:** Categorizes custom bouquets, wedding/event floral design, and terrarium workshops with clear service badges.
- **Interactive Price Calculator (`assets/main.js`):** Allows visitors to select service options and dynamically calculate estimated costs directly on the page.

### 4. Contact & Location (`contact.html`)
- **Customer Inquiry Form:** Enables visitors to submit custom order requests or general questions.
- **Embedded Map & Directions:** Integrates an interactive location map alongside a direct navigation/directions link and studio contact information.

---

## 🗂️ Project Structure

```text
flowers/
├── index.html          # Main landing page
├── about.html          # Studio story & plant care guide cards
├── services.html       # Floral services & interactive price calculator
├── contact.html        # Contact form, studio info & embedded map
├── brief.md            # Project design brief and specifications
└── assets/
    ├── style.css       # Custom responsive grid, card styling & typography
    ├── main.js         # Price calculator logic & interactive UI behavior
    └── img/            # Curated botanical and floral arrangement photography
