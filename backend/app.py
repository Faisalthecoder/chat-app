from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data.get("message", "").lower()

    # Simple rule-based bot
    if "hello" in user_message:
        response = "Hi there! 👋 How can I help you?"
    elif "bye" in user_message:
        response = "Goodbye! Have a nice day 🌸"
    else:
        response = "I'm just a simple bot 🤖. Try saying 'hello' or 'bye'."

    return jsonify({"reply": response})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

