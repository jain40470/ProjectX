import './App.css'
import CustomerSentiment from './CustomerSentiment/CustomerSentiment'

function App() {
  
  return (

    <div className="flex flex-col justify-center items-center mx-20 ">

      <h1 className="text-2xl text-blue-800 font-bold">Customer Review Sentiment</h1>
  
      <CustomerSentiment />

        
    </div>
 
)
}

export default App
