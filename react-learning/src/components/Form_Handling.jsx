import React, { useState } from "react";

export const Form_Handling = () => {
  // Step 1: Declare state variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Step 2: Handle form submission
  const handleSubmit = (e) => {
    // Prevent default page reload
    e.preventDefault();

    // Display form data
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <>
      <h2>React Form Handling</h2>

      <form onSubmit={handleSubmit}>
        {/* Name Input */}
        <div>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter Name"
            required
          />
        </div>

        <br />

        {/* Email Input */}
        <div>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Email"
            required
          />
        </div>

        <br />

        {/* Password Input */}
        <div>
          Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password"
            required
          />
        </div>

        <br />

        {/* Submit Button */}
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Form_Handling;
