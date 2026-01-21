# PEDDIMED V2 - Telemedicine Platform for Rural India

PEDDIMED is a telemedicine application designed to bridge the healthcare gap in rural India. It connects patients with specialists through AI-powered diagnosis, video consultations, and low-bandwidth friendly tools.

## 🚀 Key Features (Frontend Prototype)

### 1. **Rural-First Design**
- **Low Bandwidth Optimized**: Includes an Async Video Recorder for uploading symptoms when internet is unstable.
- **Visual Interface**: Large icons, clear typography, and simplified navigation.
- **Symptom Demo**: Interactive modal to educate users about their symptoms before consultation.

### 2. **Core Functionalities**
- **Find Doctors**: Browse specialists by category (Cardiology, Orthopedics, etc.).
- **Book Appointments**: Simple booking flow with date/time selection.
- **Video Calls**: Built-in video interface that detects poor connection and adapts (Mock).
- **User Accounts**: Login/Signup system for patients.

## 🛠️ Tech Stack
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS v4 + Framer Motion
- **Icons**: Lucide React
- **Video**: HTML5 MediaRecorder API

## 🏃‍♂️ Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## 🔒 Security Note
This repository is configured with strict `.gitignore` rules to prevent sensitive API keys (Firebase, etc.) from being committed. Ensure you have your own `.env` file for backend integration.
