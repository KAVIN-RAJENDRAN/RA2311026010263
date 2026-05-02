const axios = require("axios");

const register = async () => {
  const url = "http://20.207.122.201/evaluation-service/register";

  const data = {
    email: "kr1252@srmist.edu",
    name: "KAVIN RAJENDRAN",
    mobileNo: "8925450697",
    githubUsername: "KAVIN-RAJENDRAN",
    rollNo: "RA2311026010263",
    accessCode: "QkbpxH",
  };

  try {
    console.log("Sending registration request...");
    const response = await axios.post(url, data);

    console.log("--- SUCCESS! SAVE THESE KEY DETAILS ---");
    console.log(JSON.stringify(response.data, null, 2));
    console.log("---------------------------------------");
  } catch (error) {
    console.error("Error occurred:");
    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Data:", JSON.stringify(error.response.data, null, 2));
    } else {
      console.log("Message:", error.message);
    }
  }
};

register();
