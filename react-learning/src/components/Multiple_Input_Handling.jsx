import React, { useState } from "react";

export const Multiple_Input_Handling = () => {
  // Step 1: Create a single state object
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Step 2: Handle all input changes using one function
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Step 3: Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", formData);

    alert("Form submitted successfully!");
  };

  return (
    <>
      <h2>Multiple Input Handling</h2>

      <form onSubmit={handleSubmit}>
        {/* Name Input */}
        <div>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Name"
          />
        </div>

        <br />

        {/* Email Input */}
        <div>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email"
          />
        </div>

        <br />

        {/* Password Input */}
        <div>
          Password:
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter Password"
          />
        </div>

        <br />

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Multiple_Input_Handling;
