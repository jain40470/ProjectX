
def tokenize(text):

  text = text.lower()
  text = text.replace('?','')
  text = text.replace("'","")
  
  return text.split()

def text_to_indices(text, vocab):

  indexed_text = []

  for token in tokenize(text):

    if token in vocab:
      indexed_text.append(vocab[token])
    else:
      indexed_text.append(vocab['<UNK>']) 

  return indexed_text

def pad_sequence(seq, max_len, pad_value = 0):
    
    if len(seq) < max_len:
        seq = seq + [pad_value] * (max_len - len(seq))
    else:
        seq = seq[:max_len]  # decrease
    return seq


def preprocess_review(text, vocab, max_len=6):

    indexed = text_to_indices(text, vocab)
    padded = pad_sequence(indexed, max_len,vocab['<PAD>'])
    
    return padded