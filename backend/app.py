"""
Flask Backend — Handles form submission from the Express frontend.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)

# Enable CORS so the Express frontend (port 3000) can talk to Flask (port 5000)
CORS(app)

# In-memory store for demo purposes
submissions = []


@app.route("/", methods=["GET"])
def health():
    """Health-check endpoint."""
    return jsonify({
        "status": "ok",
        "service": "Flask Backend",
        "timestamp": datetime.utcnow().isoformat() + "Z",
    })


@app.route("/submit", methods=["POST"])
def submit():
    """
    Accepts form data as JSON and processes it.
    Expected payload: { "name": str, "email": str, "message": str }
    """
    data = request.get_json(silent=True)

    # --- Validation ---
    if not data:
        return jsonify({"error": "Invalid or missing JSON payload."}), 400

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    errors = []
    if not name:
        errors.append("Name is required.")
    if not email or "@" not in email:
        errors.append("A valid email is required.")
    if not message:
        errors.append("Message is required.")

    if errors:
        return jsonify({"error": " ".join(errors)}), 400

    # --- Process & Store ---
    entry = {
        "name": name,
        "email": email,
        "message": message,
        "received_at": datetime.utcnow().isoformat() + "Z",
    }

    submissions.append(entry)
    print(f"[NEW] Submission from {name} <{email}>")

    return jsonify({
        "success": True,
        "message": f"Thank you, {name}! Your message has been received.",
        "data": entry,
    }), 200


@app.route("/submissions", methods=["GET"])
def list_submissions():
    """Returns all stored submissions (for debugging / demo)."""
    return jsonify({"count": len(submissions), "submissions": submissions})


if __name__ == "__main__":
    print("Flask backend starting on http://localhost:5000")
    app.run(host="0.0.0.0", port=5000, debug=True)
