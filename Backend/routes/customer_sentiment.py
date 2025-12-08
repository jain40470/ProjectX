from models.customer_sentiment import CustomerReviewInput
from utils.customer_setiment import preprocess_review
import pickle
import torch
from DLModel.customer_sentiment import SimpleRNNModel

with open('weights/vocab.pkl', 'rb') as f:
    vocab = pickle.load(f)

with open('weights/scaler.pkl', 'rb') as f:
    scaler = pickle.load(f)

with open('weights/label_encoders.pkl', 'rb') as f:
    labelencoders = pickle.load(f)

categorical_cols = ['gender', 'age_group', 'region', 'product_category', 
                    'purchase_channel', 'platform', 'issue_resolved', 'complaint_registered']

numerical_cols = ['customer_rating', 'response_time_hours']

sentiment = {2: 'positive', 1: 'neutral', 0: 'negative'}

def encode_categorical(row):

    for col in categorical_cols:

        le = labelencoders[col]
        
        if row[col] in le.classes_:
            row[col] = le.transform([row[col]])[0]
        else:
            row[col] = -1  # Unknown category

    return row

def scale_numerical(row, numerical_cols, scaler):

    scaled = scaler.transform([[row[col] for col in numerical_cols]])
    
    for i, col in enumerate(numerical_cols):

        row[col] = float(scaled[0][i])
    
    return row


# row = {'customer_rating': 4, 'response_time_hours': 10}
# [row[col] for col in numerical_cols]  => [4, 10]
# [[row[col] for col in numerical_cols]]  => [[4, 10]] , as scaler expects 2d

vocab_size = len(vocab)
feature_dim = 10
num_classes = 3

text_emb_dim = 16
rnn_hidden = 64
dropout_rate = 0.35541525567992005

model = SimpleRNNModel(vocab_size, text_emb_dim, rnn_hidden, feature_dim, num_classes , dropout_rate)
model.load_state_dict(torch.load("weights/model_weights.pth", map_location="cpu"))

model.eval() 

async def predict_sentiment(data: CustomerReviewInput):

    row = data.dict()
    print(row)

    row['review_text'] = preprocess_review(row['review_text'] , vocab )
    row = encode_categorical(row)
    row = scale_numerical(row, numerical_cols, scaler)

    print(row)

    feature_cols = categorical_cols + numerical_cols
    feature_values = [row[col] for col in feature_cols]   

    seq = torch.tensor(row['review_text'],dtype=torch.long).unsqueeze(0)
    feature =  torch.tensor(feature_values, dtype=torch.float).unsqueeze(0)

    with torch.no_grad():
    
        outputs = model(seq , feature)
        _ , predicted = torch.max(outputs, 1)
        
        print(predicted.item())
        print(sentiment[predicted.item()]) 

        return {"customer_sentiment": sentiment[predicted.item()] }   
    
    return {"customer_sentiment": "positive" }