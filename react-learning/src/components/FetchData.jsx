import React, { useEffect, useState } from "react";
import axios from "axios";

/*
=========================================================
PR-006: FETCH API VS AXIOS IN REACT
=========================================================

Topics Covered:

1. Fetch API
2. Axios
3. GET HTTP Request
4. Async and Await
5. JSON Response Handling
6. useEffect Hook
7. useState Hook
8. Rendering Lists using map()
9. Comparing Fetch API and Axios

=========================================================
*/

export const FetchData = () => {
  // State for Fetch API response.
  const [apiData, setApiData] = useState([]);

  // State for Axios response.
  const [axiosData, setAxiosData] = useState([]);

  // Fetch data when component mounts.
  useEffect(() => {
    const fetchData = async () => {
      try {
        // =====================================
        // 1. Fetch API
        // =====================================

        const fetchResponse = await fetch(
          "https://jsonplaceholder.typicode.com/todos",
        );

        // Check HTTP response status.
        if (!fetchResponse.ok) {
          throw new Error("Fetch API request failed");
        }

        // Convert JSON response into JavaScript data.
        const fetchResult = await fetchResponse.json();

        // Store Fetch API response.
        setApiData(fetchResult);

        // =====================================
        // 2. Axios API
        // =====================================

        const axiosResponse = await axios.get(
          "https://jsonplaceholder.typicode.com/todos",
        );

        // Axios automatically parses JSON.
        const axiosResult = axiosResponse.data;

        // Store Axios response.
        setAxiosData(axiosResult);

        // Print responses in console.
        console.log("Fetch API Response:", fetchResult);
        console.log("Axios Response:", axiosResult);
      } catch (error) {
        console.error("API Error:", error.message);
      }
    };

    fetchData();
  }, []);

  // =====================================
  // 3. Render UI
  // =====================================

  return (
    <div>
      <h1>Fetch API vs Axios</h1>

      {/* Fetch API Data */}
      <section>
        <h2>Fetch API Data</h2>

        {apiData.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
          </div>
        ))}
      </section>

      <hr />

      {/* Axios API Data */}
      <section>
        <h2>Axios API Data</h2>

        {axiosData.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
          </div>
        ))}
      </section>
    </div>
  );
};

export default FetchData;
