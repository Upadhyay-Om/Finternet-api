require('dotenv').config();
const axios = require('axios');

async function createPaymentIntent() {
  // Using production API with /api/v1 path (as shown in Postman)
  const url = 'https://api.fmm.finternetlab.io/api/v1/payment-intents';
  
  // Using the hackathon API key from .env
  const apiKey = process.env.FINTERNET_API_KEY;
  
  console.log("Using API Key:", apiKey ? apiKey.substring(0, 20) + "..." : "NOT SET");

  const payload = {
    amount: "0.01",
    currency: "USD",
    type: "DELIVERY_VS_PAYMENT",
    settlementMethod: "OFF_RAMP_MOCK",
    settlementDestination: "bank_account_123",
    description: "Test Order #123"
  };

  try {
    const response = await axios.post(url, payload, {
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': apiKey
      }
    });

    console.log("✅ Payment Intent Created!");
    console.log("Payment ID:", response.data.data?.id);
    console.log("Status:", response.data.data?.status);
    console.log("Payment URL:", response.data.data?.paymentUrl);
    console.log("\nFull Response:", JSON.stringify(response.data, null, 2));

  } catch (error) {
    console.error("❌ Error:", error.response ? error.response.data : error.message);
  }
}

createPaymentIntent();