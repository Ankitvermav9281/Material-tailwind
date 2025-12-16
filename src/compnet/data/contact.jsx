import { useState } from "react";

export default function contact() {
  // Dropdown state
  const [selected, setSelected] = useState("Design");
  const options = ["Design", "Development", "Support", "Other"];

  // Form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Error state
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

  // Validation regex
  const namePattern = /^[A-Za-z]{2,}$/;
  const emailPattern = /^[a-z0-9]+@gmail\.com$/;
  const messagePattern = /^[\w\s.,!?'"()-]{10,500}$/; // 10-500 characters

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;

    if (!namePattern.test(firstName)) {
      setFirstNameError("Invalid First Name");
      valid = false;
    } else setFirstNameError("");

    if (!namePattern.test(lastName)) {
      setLastNameError("Invalid Last Name");
      valid = false;
    } else setLastNameError("");

    if (!emailPattern.test(email)) {
      setEmailError("Invalid Email (must be @gmail.com)");
      valid = false;
    } else setEmailError("");

    if (!messagePattern.test(message)) {
      setMessageError("Message must be 10-500 characters");
      valid = false;
    } else setMessageError("");

    if (valid) {
      alert("Form submitted successfully!");
      // Reset form
      setFirstName("");
      setLastName("");
      setEmail("");
      setMessage("");
      setSelected("Design");
    }
  };
}