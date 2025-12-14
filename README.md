# Musaro Admin & Trader Dashboard

This is the official admin and trader dashboard for the Musaro application. It is a comprehensive React-based single-page application designed to manage users, content, campaigns, and view analytics. The dashboard provides role-based access for two main user types: **Admins** and **Traders**.

This project is built upon the Light Bootstrap Dashboard React template.

---

## ✨ Key Features

### Core & Authentication
- **Dual Account Types:** Separate login and dashboard experiences for Admins and Traders.
- **JWT-based Authentication:** Secure authentication with token expiration handling.
- **Trader Account Creation:** A dedicated multi-step sign-up flow for traders, including:
  - Mobile number input with country code selection.
  - WhatsApp-based OTP verification.
- **Password Management:** "Forgot Password" and "Reset Password" functionality.

### 👑 Admin Features
- **Analytics Dashboard:** Visual charts and stats for:
  - New User Signups (filterable by time and city).
  - New Subscriptions.
  - Traffic Metrics (Customers vs. Service Providers).
- **User Management:** Full CRUD (Create, Read, Update, Delete) functionality for admin users, including role and permission management.
- **Content Management:** Interface to manage application content like Professions, Trends, and Workshops.
- **Customer & Provider Management:** View and manage customer and service provider accounts.
- **Revenue & Subscriptions:** Monitor subscription statuses and revenue reports.

### 📈 Trader Features
- **Trader Dashboard:** A tailored dashboard displaying key campaign metrics like total campaigns, active campaigns, and budget summaries.
- **Campaign Creation:** A sophisticated, multi-step wizard to create advertising campaigns, covering:
  1.  **Ad Format & Business Info:** Choose ad types (`reel-overlay`, `full-reel`, `product-in-reel`) and define campaign goals.
  2.  **Targeting:** Define audience by keywords, location (city), age, gender, and interests.
  3.  **Budget & Bidding:** Set daily or total budgets, schedule campaign dates, and choose a bidding strategy.
  4.  **Ad Content:** Write headlines and descriptions, upload media files, and define call-to-action behavior.
  5.  **Payment:** A summary of the order and selection of payment methods.
- **Role-Specific UI:** The sidebar and navigation are dynamically adjusted to show only relevant sections for traders.

---

## 🚀 Tech Stack

- **Framework:** React.js
- **Routing:** React Router
- **UI Components:** React-Bootstrap & Bootstrap
- **Styling:** Custom CSS & SCSS, `react-loading-skeleton`
- **API Communication:** Axios with interceptors for token handling.
- **State Management:** React Hooks (`useState`, `useEffect`, `useCallback`).
- **Charts & Visualizations:** Chartist
- **Tables:** React Data Table Component
- **Notifications:** React Toastify & React Notification Alert
- **Icons:** Font Awesome, Lucide React, and custom SVGs.

---

## 🛠️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   Node.js (v14 or later recommended)
-   `npm` or `yarn` package manager
-   A running instance of the Musaro backend API.

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    cd MusaroAdmin
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    # or
    yarn install
    ```

3.  **Configure the API endpoint:**
    Open `src/Apis/Axios.js` and update the `baseURL` to point to your local or staging backend server.
    ```javascript
    const api = axios.create({
      baseURL: 'http://localhost:8000', // <-- Change this to your API URL
      // ...
    });
    ```

4.  **Run the development server:**
    ```sh
    npm start
    # or
    yarn start
    ```
    The application will open automatically in your browser at `http://localhost:3000`.

---

## 📂 Project Structure

```
MusaroAdmin/
├── src/
│   ├── Apis/             # Axios instance and API call modules (Auth, User, etc.)
│   ├── assets/           # Static assets (CSS, SCSS, images, fonts)
│   ├── components/       # Reusable components (Sidebar, Navbar, Campaign steps)
│   ├── layouts/          # Main application layout (Admin.js)
│   ├── views/            # Page-level components (Dashboard, Login, UserProfile)
│   ├── index.js          # Application entry point and main router setup
│   └── routes.js         # Route definitions for the application
└── package.json
```