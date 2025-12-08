from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from models.customer_sentiment import CustomerReviewInput , CustomerSentiment
from routes.customer_sentiment import predict_sentiment

app = FastAPI()

origins = [
    "*",
    "http://localhost",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/api/predict",response_model=CustomerSentiment)

async def predictsentiment(data: CustomerReviewInput):    

    return await predict_sentiment(data)