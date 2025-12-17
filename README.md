# Cloud-Based Incident Tracking System for BuildWave Solutions Ltd

## Project Overview

This project implements a modular, cloud-based incident tracking system for a fictional IT services company, BuildWave Solutions Ltd. The system is designed to demonstrate real-time data synchronization using a serverless architecture, with all interaction mediated solely through a Firebase Firestore cloud database.

The system consists of three independent HTML pages, each tailored to a specific user role:

1.  **`public.html`**: For public users to submit new incidents.
2.  **`staff.html`**: For staff to manage, update, and add internal notes to incidents.
3.  **`insights.html`**: For management to view real-time operational metrics and analytics.

## Technologies Used

*   **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
*   **Database:** Firebase Firestore (Cloud NoSQL Database)
*   **Visualization:** Chart.js (for the Insights page)
*   **Architecture:** Serverless, Real-time Synchronization

## Setup and Deployment

### 1. Firebase Configuration

The system is configured to use the following Firebase project details:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAm6yVws7NPlCrRl-0t7GfjKNuf4i_9ZBI",
  authDomain: "solutions-5fd9c.firebaseapp.com",
  projectId: "solutions-5fd9c",
  storageBucket: "solutions-5fd9c.firebasestorage.app",
  messagingSenderId: "194104754498",
  appId: "1:194104754498:web:ef6fb2adc4e95021e408db"
};
```

**Note:** For the system to function, you must ensure that **Firestore is enabled** in your Firebase project and that the **security rules** allow read and write access to the `incidents` collection for unauthenticated users (for the purpose of this demonstration).

### 2. File Structure

The project is contained within the `buildwave-incident-tracker` directory:

```
buildwave-incident-tracker/
├── index.html        # Main navigation page
├── public.html       # Public Incident Submission Page
├── staff.html        # Staff Incident Management Page
├── insights.html     # Management Insights Page
└── README.md         # This file
```

### 3. Running the Application

Since this is a purely client-side application, it can be hosted on any static file server, such as **GitHub Pages** (as requested) or a local web server.

1.  Upload all `.html` files to your hosting environment.
2.  Ensure the Firebase SDK is correctly loaded via the CDN links in each HTML file.

## Demonstration Requirements (Real-Time Synchronization Test)

To demonstrate the core requirement of real-time cloud interaction, follow these steps:

1.  Open three separate browser tabs/windows:
    *   **Tab 1:** `public.html`
    *   **Tab 2:** `staff.html`
    *   **Tab 3:** `insights.html`

2.  **Test 1: New Incident Submission**
    *   In **Tab 1 (`public.html`)**, submit a new incident (e.g., Title: "Login Button Broken", Severity: "High").
    *   **Observation:** The new incident must appear **instantly** on **Tab 2 (`staff.html`)** at the top of the list. The **Total Incidents** count on **Tab 3 (`insights.html`)** must also update instantly.

3.  **Test 2: Status Update**
    *   In **Tab 2 (`staff.html`)**, find the newly created incident.
    *   Change its status from **Open** to **In Progress** using the dropdown menu.
    *   **Observation:** The status badge on the incident card in **Tab 2** updates. More importantly, the **Open** and **In Progress** counts/charts on **Tab 3 (`insights.html`)** must update **instantly** to reflect the change.

4.  **Test 3: Internal Note Addition**
    *   In **Tab 2 (`staff.html`)**, add an internal note to the incident (e.g., "Assigned to John Doe").
    *   **Observation:** The note appears in the **Internal Notes** section of the incident card in **Tab 2**. This is a staff-only update, but it demonstrates the two-way data binding and update functionality.

5.  **Test 4: Resolution**
    *   In **Tab 2 (`staff.html`)**, change the incident status to **Resolved**.
    *   **Observation:** The **Resolved** count and the charts on **Tab 3 (`insights.html`)** must update **instantly**, and the incident's status badge on **Tab 2** will change color.

This sequence of actions confirms that all three independent pages are successfully connected to the single Firestore database and are utilizing real-time listeners for immediate data synchronization, fulfilling the core objective of the project.
