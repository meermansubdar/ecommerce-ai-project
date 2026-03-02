from flask import Flask, request, jsonify
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

# Dummy user-item matrix
data = {
    "User1": [5, 0, 3],
    "User2": [4, 0, 0],
    "User3": [1, 1, 0]
}

df = pd.DataFrame(data)

similarity = cosine_similarity(df)

@app.route("/recommend", methods=["POST"])
def recommend():
    user_index = 0
    similar_users = similarity[user_index]
    return jsonify({"similarity": similar_users.tolist()})

if __name__ == "__main__":
    app.run(port=6000)