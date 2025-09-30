from flask import Flask, request, jsonify
from flask_cors import cors

app = Flask(__name__)
CORS(app)

@app.route('/process', methods=['POST'])
def process():
    data = request.get_json()
    name = data.get("Name", "Anonymous")
    return jsonify({"message": f"Hello {name}, your form was processed by Flask backend!" })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

