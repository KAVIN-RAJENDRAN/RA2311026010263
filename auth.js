const axios = require("axios");

const authenticate = async () => {
  const url = "http://20.207.122.201/evaluation-service/auth";

  const data = {
    companyName: "Affordmed",
    clientID: "d6f4ec17-0038-4b6d-97b1-7d5a44a4c59a",
    clientSecret: "PDCKxGkTSRCcKZUW",
    name: "KAVIN RAJENDRAN", // Changed from ownerName
    email: "kr1252@srmist.edu", // Changed from ownerEmail
    rollNo: "RA2311026010263",
    accessCode: "QkbpxH",
  };

  try {
    console.log("Requesting Authorization Token...");
    const response = await axios.post(url, data);

    console.log("--- SUCCESS! ACCESS TOKEN RECEIVED ---");
    console.log("Access Token:", response.data.access_token);
    console.log("---------------------------------------");
  } catch (error) {
    console.error("Auth Failed again:");
    if (error.response) {
      console.log("Data:", JSON.stringify(error.response.data, null, 2));
    } else {
      console.log("Message:", error.message);
    }
  }
};

authenticate();
