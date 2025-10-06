import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
// import { getFunctions, httpsCallable, getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firesstore.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDfMjIzJX1C_IxFQrKn24jxI0IcG5y8pRE",
  authDomain: "gdgc-2025.firebaseapp.com",
  projectId: "gdgc-2025",
  appId: "1:893273708743:web:93c0f138067e224264c6e2"
};

const app = initializeApp(firebaseConfig);
const functions = getFirestore(app);

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  formStatus.textContent = "Sending...";

  try {
    // const sendMessage = addDoc(collection(functions, "sendContactMessage"));
    //Directly adding to Firestore collection
    // await sendMessage({ name, email, message });
    await addDoc(collection(functions, "sentMessages"), { name, email, message, timestamp: new Date() });
    // Used timeStamp for record purpose
    formStatus.textContent = "✅ Message sent successfully!";
    contactForm.reset();
  } catch (error) {
    console.error(error);
    formStatus.textContent = "❌ Failed to send message.";
  }
});