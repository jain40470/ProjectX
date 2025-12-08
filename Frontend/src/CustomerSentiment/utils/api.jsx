
import axios from "axios";

export const predictCustomerSentiment = async (formData) => {

  const response = await axios.post(
    "https://projectx-9re2.onrender.com/api/predict",
    formData
  );

  return response.data.customer_sentiment;

};
