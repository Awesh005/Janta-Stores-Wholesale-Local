
# Janta Stores | Premium Wholesale Platform

**Established 1995 • Dhanbad, Jharkhand**

A production-ready, full-stack wholesale commerce platform designed specifically for the luxury event decoration industry. This solution bridges the gap between traditional wholesale business and modern digital management.

---

## 🏛️ Project Vision
Janta Stores required a digital presence that matched its 30-year legacy of trust and excellence. The platform is designed to act as both a **Digital Showcase** for premium wholesale collections and a **Centralized Command Center** for business operations.

### Key Design Philosophy: "Wedding Luxury"
The UI/UX is built on a custom-designed palette reflecting the grandeur of Indian weddings:
*   **Imperial Maroon:** Represents tradition, depth, and the premium nature of the products.
*   **Royal Gold:** Used for accents and highlights to denote quality and value.
*   **Antique Ivory:** Provides a clean, sophisticated background that allows product imagery to shine.

---

## 💎 Core Features

### 1. Public Digital Catalog
*   **Artisan Filtering:** Browse collections by category (Tent Material, Furniture, Decoration, etc.).
*   **Intelligent Search:** Real-time search functionality across the entire inventory.
*   **Product Showcases:** High-definition imagery with "Artisan Specifications" and wholesale rate tiers.
*   **Wholesale Lead Generation:** Context-aware inquiry forms that tie specific customer interests to business leads.

### 2. High-Authority Admin Dashboard
*   **Business Intelligence:** Visual analytics using interactive Area Charts to track engagement and lead growth.
*   **Inventory Management:** A full CRUD (Create, Read, Update, Delete) system for managing the product catalog locally.
*   **Lead Tracking:** A sophisticated CRM-style inquiry manager to track customer follow-ups from "New" to "Resolved."
*   **System Audit Logs:** Transparent logging of all administrative actions for security and accountability.
*   **Business Customization:** Direct control over store contact info, working hours, and security settings.

### 3. Reliability & Security
*   **Offline Resilience:** The platform includes an "Offline Fallback" system. If the local server is down, inquiries are cached in the browser and the catalog remains browseable.
*   **JWT Security:** Industry-standard JSON Web Token authentication for the owner's dashboard.
*   **Local-First Architecture:** Designed to run efficiently on local infrastructure in Dhanbad without dependency on expensive cloud subscriptions.

---

## 🛠️ Technical Excellence

### Frontend Stack
*   **React 19:** Utilizing the latest rendering patterns for high performance.
*   **Tailwind CSS:** Custom-themed configuration for high-fidelity branding.
*   **Recharts:** Pro-grade data visualization for business metrics.
*   **Responsive Design:** Fully optimized for Mobile, Tablet, and Desktop.

### Backend Stack (Local Server)
*   **Node.js & Express:** Lightweight yet powerful API layer.
*   **MongoDB & Mongoose:** Scalable NoSQL database for inventory and leads.
*   **Bcrypt.js:** Industrial-grade hashing for secure password storage.
*   **Rate Limiting:** Built-in protection against automated attacks and spam.

---

## 🚀 Deployment & Local Setup

### Prerequisites
*   **Node.js** (v18 or higher)
*   **MongoDB** (Local Community Edition)

### Getting Started
1.  **Initialize Database:** Ensure your local MongoDB instance is running on `127.0.0.1:27017`.
2.  **Server Startup:**
    ```bash
    cd server
    npm install
    npm run start
    ```
3.  **Frontend Startup:**
    ```bash
    # Open index.html in a browser via a local server (e.g., Live Server)
    # Ensure it is running on http://localhost:3000
    ```

### Default Credentials
*   **Admin Email:** `admin@jantastores.com`
*   **Access Key:** `admin123`

---

## 📈 Business Impact
By moving from manual ledger entries to this digital platform, Janta Stores gains:
*   **24/7 Availability:** Clients can browse the catalog and submit requirements even outside business hours.
*   **Data-Driven Growth:** Understanding which product categories attract the most interest.
*   **Reduced Friction:** Direct WhatsApp and Call integration reduces the time from inquiry to sale.

---

*Developed with excellence by the Senior Architect Team.*
