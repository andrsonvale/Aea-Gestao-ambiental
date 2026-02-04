# **App Name**: Offline Form

## Core Features:

- Form Creation: Allow users to create custom forms with various field types (text, number, date, etc.).
- Offline Storage: Store form data locally on the device for offline access.
- Data Synchronization: Automatically synchronize collected data with a remote server (e.g., a database) when the device is online. Since Firestore does not provide offline capabilities other than through caching we will use local storage to persist the information when there is no internet connection. It is automatically pushed to a regular SQL database server when the app detects the internet is available.
- Form Submission: Enable users to fill out and submit forms even when offline.
- Data Validation: Validate form data on the client-side to ensure data quality and integrity.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) for a sense of trust and reliability, reflecting the importance of data collection.
- Background color: Light gray (#F5F5F5), providing a clean and neutral backdrop to enhance readability.
- Accent color: Teal (#009688) for highlighting important actions and form elements, ensuring visual prominence.
- Font pairing: 'Inter' sans-serif for both headlines and body text to maintain a modern and readable interface.
- Use clear, intuitive icons to represent different form field types and actions, enhancing usability.
- Design a responsive layout that adapts to various screen sizes, ensuring a seamless experience on different devices.