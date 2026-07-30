# Waitlist Application

This project is a simple waitlist application that utilizes Firebase for backend services. Users can join a waitlist by entering their email address, and the application generates a unique referral code for each user.

## Project Structure

```
ADH
├── firebase
│   ├── firebase-config.js
│   └── firebase-functions.js
├── waitlist.html
└── README.md
```

## Files Description

- **firebase/firebase-config.js**: Contains the Firebase configuration object, including the API key, project ID, and other necessary credentials to initialize Firebase.

- **firebase/firebase-functions.js**: Includes the Firebase functions that handle interactions with Firestore, such as adding documents to the waitlist and checking for duplicates.

- **waitlist.html**: The main HTML file for the waitlist application. It includes the Firebase scripts and links to the `firebase-config.js` and `firebase-functions.js` files to utilize the Firebase functionality.

## Setup Instructions

1. **Clone the Repository**: 
   Clone this repository to your local machine using the following command:
   ```
   git clone <repository-url>
   ```

2. **Install Dependencies**: 
   Navigate to the project directory and install any necessary dependencies. If using Firebase, ensure you have the Firebase SDK included in your HTML file.

3. **Configure Firebase**: 
   Open `firebase/firebase-config.js` and replace the placeholder values with your actual Firebase project credentials.

4. **Run the Application**: 
   Open `waitlist.html` in your web browser to access the waitlist application.

## Usage

- Users can enter their email addresses to join the waitlist.
- Each user will receive a unique referral code that they can share.
- The application will notify users if their email is already on the waitlist.

## License

This project is licensed under the MIT License.