// This file contains the Firebase functions that handle interactions with Firestore, such as adding documents to the waitlist and checking for duplicates.

import app from "./firebase-config.js"; // Import the initialized Firebase app
import { getFirestore, collection, addDoc, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const db = getFirestore(app); // Initialize Firestore using the Firebase app instance

// Function to add a user to the waitlist
export const addToWaitlist = async (email, referralCode, referredByCode) => {
    try {
        console.log("Attempting to add email to waitlist:", email);

        // Check if the email already exists in the waitlist
        const q = query(collection(db, "waitlist"), where("email", "==", email));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            console.warn("Duplicate email detected:", email);
            throw new Error("This email is already on the waitlist.");
        }

        // Add the email to the waitlist
        await addDoc(collection(db, "waitlist"), {
            email: email,
            referralCode: referralCode,
            referredBy: referredByCode,
            referralCount: 0,
            timestamp: new Date() // Ensure this matches Firestore rules
        });

        console.log("Email successfully added to waitlist:", email);
    } catch (error) {
        console.error("Error adding email to waitlist:", error);
        throw error;
    }
};

// Function to get the referrer by referral code
export const getReferrerByCode = async (referralCode) => {
    try {
        console.log("Fetching referrer by referral code:", referralCode);

        const referrerQuery = query(collection(db, "waitlist"), where("referralCode", "==", referralCode));
        const referrerSnapshot = await getDocs(referrerQuery);

        if (!referrerSnapshot.empty) {
            console.log("Referrer found for code:", referralCode);
            return referrerSnapshot.docs[0].data();
        }

        console.warn("No referrer found for code:", referralCode);
        return null;
    } catch (error) {
        console.error("Error fetching referrer by code:", error);
        throw error;
    }
};

