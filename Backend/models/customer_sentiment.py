from pydantic import BaseModel


class CustomerReviewInput(BaseModel):

    gender: str
    age_group: str
    region: str
    product_category: str
    purchase_channel: str
    platform: str
    issue_resolved: str
    complaint_registered: str

    customer_rating: int

    response_time_hours: int
    
    review_text: str


class CustomerSentiment(BaseModel):

    customer_sentiment : str 
