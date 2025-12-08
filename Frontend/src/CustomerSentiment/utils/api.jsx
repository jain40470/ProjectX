
import axios from "axios";

export const predictCustomerSentiment = async (formData) => {

  const response = await axios.post(
    "http://127.0.0.1:8000/api/predict",
    formData
  );

  return response.data.customer_sentiment;

};
