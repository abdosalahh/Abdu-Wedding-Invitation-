import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAzvky-iIfsH4cuoQCkGHHQYf-X5v_8xEs",
  authDomain: "abdu-wedding-invitation.firebaseapp.com",
  projectId: "abdu-wedding-invitation",
  storageBucket: "abdu-wedding-invitation.firebasestorage.app",
  messagingSenderId: "582845259408",
  appId: "1:582845259408:web:f6c711c622b1767042c215",
};

const app = initializeApp(firebaseConfig);

// Long polling avoids slow streaming connections (antivirus, proxies, mobile networks).
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});
