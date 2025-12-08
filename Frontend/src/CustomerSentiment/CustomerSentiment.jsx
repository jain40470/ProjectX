import { useState } from "react";
import { genders, ageGroups, regions, categories, platforms, yesNo, ratings } from "./utils/constants";
import { predictCustomerSentiment } from "./utils/api";

function CustomerSentiment() {

  const [formData, setFormData] = useState({
    gender: "male",
    age_group: "18-25",
    region: "north",
    product_category: "automobile",
    purchase_channel: "online",
    platform: "flipkart",
    issue_resolved: "yes",
    complaint_registered: "yes",
    customer_rating: 1,
    response_time_hours: 0,
    review_text: "",
  });


  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };


  const handleSubmit = async (e) => {
    
    e.preventDefault();
    setLoading(true);
    setResult(null);  

    try {
      const sentiment = await predictCustomerSentiment(formData);
      setResult(sentiment);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false); 
    }

  };

  


  return (

    <>

      <div>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div>
          <label className="text-2xl text-blue-800 font-bold" >Gender : </label>
          <select name="gender" className="bg-blue-200" value={formData.gender} onChange={handleChange}>
            {genders.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label className="text-2xl text-blue-800 font-bold" >Age Group : </label>
          <select name="age_group" className="bg-blue-200" value={formData.age_group} onChange={handleChange}>
            {ageGroups.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label className="text-2xl text-blue-800 font-bold" >Region : </label>
          <select name="region" className="bg-blue-200" value={formData.region} onChange={handleChange}>
            {regions.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>

        <div>
          <label className="text-2xl text-blue-800 font-bold" >Product Category : </label>
          <select name="product_category" className="bg-blue-200" value={formData.product_category} onChange={handleChange}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="text-2xl text-blue-800 font-bold" >Platform : </label>
          <select name="platform" className="bg-blue-200" value={formData.platform} onChange={handleChange}>
            {platforms.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>

        <div>
          <label className="text-2xl text-blue-800 font-bold" >Issue Resolved : </label>
          <select name="issue_resolved" className="bg-blue-200" value={formData.issue_resolved} onChange={handleChange}>
            {yesNo.map((y) => <option key={y}>{y}</option>)}
          </select>
        </div>

        <div>
          <label className="text-2xl text-blue-800 font-bold" >Complaint Registered : </label>
          <select name="complaint_registered" className="bg-blue-200" value={formData.complaint_registered} onChange={handleChange}>
            {yesNo.map((y) => <option key={y}>{y}</option>)}
          </select>
        </div>

        <div>
          <label className="text-2xl text-blue-800 font-bold" >Customer Rating : </label>
          <select name="customer_rating"  className="bg-blue-200" value={formData.customer_rating} onChange={handleChange}>
            {ratings.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        <div>
          <label className="text-2xl text-blue-800 font-bold" >Response Time (hours) : </label>
          <input type="number" name="response_time_hours" className="bg-blue-200"  value={formData.response_time_hours} onChange={handleChange} />
        </div>

        <div>
          <label className="text-2xl text-blue-800 font-bold" >Review Text : </label>
          <textarea name="review_text"  className="bg-blue-200" value={formData.review_text} onChange={handleChange} />
        </div>

        <button type="submit" className="bg-blue-500 text-blue-800 px-4 py-2 rounded">
          Predict Sentiment
        </button>

      </form>

      {loading && <p>Loading prediction...</p>}

      {result && <h2 className="mt-4 text-2xl text-blue-800 font-bold" >Predicted Sentiment: {result}</h2>} 

    </div>

    </>

  );
}

export default CustomerSentiment;
