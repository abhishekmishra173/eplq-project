# EPLQ: Efficient Privacy-Preserving Location-Based Query Platform

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Cloud-green?style=for-the-badge&logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![Node.js](https://img.shields.io/badge/Node.js-Cryptography-339933?style=for-the-badge&logo=nodedotjs)

## 📌 Abstract

Because of the widespread use of smartphones, location-based services (LBS) have grown in popularity and importance. However, the use of LBS can jeopardize a user's privacy by exposing their exact location.

**EPLQ** is an efficient and privacy-preserving location-based query solution designed for spatial range queries. It allows users to query outsourced encrypted data (Points of Interest) on a cloud server to determine if a position is within a specific circular area, all while maintaining a strict zero-knowledge privacy standard. The cloud server executes the queries but never sees the plaintext geographic coordinates.

## 🚀 Key Features

### 👤 LBS User Module (Mobile Client)

- **Secure POI Upload:** Encrypts Point of Interest (POI) data (Name, Category, Lat, Lng) using AES-256-CBC before it ever leaves the client interface.
- **Privacy-Preserving Spatial Queries:** Generates spatial range queries (averaging ~0.9s generation time) to search for nearby POIs without exposing the user's current exact location to the cloud.
- **Local Decryption:** Retrieves ciphertexts from the cloud and decrypts them locally to display human-readable geographic data.

### ☁️ Admin Module (Cloud Server Node)

- **Zero-Knowledge Architecture:** The server stores and routes encrypted payloads (`IV:Ciphertext`) and Tree Index Tags but cannot read the underlying plaintext data.
- **Performance Monitoring:** Tracks total encrypted POIs and query processing metrics, simulating a commodity workstation.
- **Access Control:** Role-based authentication ensuring LBS users and Cloud Administrators have strictly separated data environments.

---

## 🛠️ Tech Stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS, Lucide React (Icons)
- **Backend:** Next.js API Routes, Node.js `crypto` module
- **Database:** MongoDB Atlas, Mongoose ODM
- **Encryption Algorithm:** AES-256-CBC (Predicate-Only Encryption Simulation)

---

## ⚙️ Installation & Setup

### 1. Prerequisites

- Node.js (v18 or higher)
- A MongoDB Atlas Account / Cluster

### 2. Clone the Repository

\`\`\`bash
git clone https://github.com/yourusername/eplq-web-app.git
cd eplq-web-app
\`\`\`

### 3. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 4. Environment Variables

Create a `.env.local` file in the root directory and add the following configurations.
**Crucial Note:** The `ENCRYPTION_KEY` must be exactly 32 bytes (32 characters) long for the AES-256 algorithm to function.

\`\`\`env

# MongoDB Connection String

MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/eplq?retryWrites=true&w=majority

# 32-Byte Master Encryption Key

ENCRYPTION_KEY=12345678901234567890123456789012
\`\`\`

### 5. Run the Development Server

\`\`\`bash
npm run dev
\`\`\`
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📂 Project Structure

\`\`\`text
eplq-web-app/
├── src/
│ ├── app/
│ │ ├── admin/ # Cloud Server Dashboard UI
│ │ ├── api/ # Backend Routes (Auth, Search, Upload)
│ │ ├── auth/ # Login/Register UI flows
│ │ ├── user/ # LBS Client Dashboard UI
│ │ └── page.js # Landing Page
│ ├── components/ # Reusable UI (Sidebar, Alerts, Navbar)
│ ├── lib/
│ │ ├── dbConnect.js # Mongoose connection logic
│ │ └── eplqCrypto.js # AES-256-CBC Encryption/Decryption Engine
│ └── models/ # MongoDB Schemas (User, Admin, Data)
├── public/ # Static assets
└── tailwind.config.js # Styling configuration
\`\`\`

---

## 💡 Future Enhancements

- **Hardware Integration:** Connect the Next.js API to IoT modules (e.g., GPS sensors or NodeMCU) to feed live, real-world coordinates directly into the encryption pipeline.
- **AI Anomaly Detection:** Implement machine learning algorithms on the cloud server side to detect unusual patterns in encrypted spatial query requests without breaking the zero-knowledge privacy model.
- **Dynamic Key Rotation:** Automated lifecycle management for the 32-byte encryption keys with seamless legacy data migration.

---

## 📝 Author

Abhishek Mishra
