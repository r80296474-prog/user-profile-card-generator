
import os
from flask import Flask, jsonify, render_template, request

app = Flask(
    __name__,
    template_folder="templates",
    static_folder="static"
)

MAX_NAME = 60
MAX_BIO = 280
MAX_URL = 2048


def validate(data):
    profile = {}
    errors = {}

    if not isinstance(data, dict):
        return profile, {"form": "Invalid data."}

    for field in ("name", "bio", "image_url"):
        value = data.get(field)

        if not isinstance(value, str):
            errors[field] = "Must be a string."
            continue

        value = value.strip()

        if not value:
            errors[field] = "This field is required."
            continue

        if field == "name" and len(value) > MAX_NAME:
            errors[field] = f"Maximum {MAX_NAME} characters allowed."
            continue

        if field == "bio" and len(value) > MAX_BIO:
            errors[field] = f"Maximum {MAX_BIO} characters allowed."
            continue

        if field == "image_url":
            if len(value) > MAX_URL:
                errors[field] = f"Maximum {MAX_URL} characters allowed."
                continue

            if not value.startswith("https://"):
                errors[field] = "Image URL must start with https://."
                continue

        profile[field] = value

    return profile, errors


@app.route("/")
def home():
    return render_template("index.html")


@app.post("/profile")
def create_profile():
    profile, errors = validate(request.get_json(silent=True))

    if errors:
        return jsonify({"errors": errors}), 400

    return jsonify(profile), 200


if __name__ == "__main__":
    app.run(
        debug=True,
        port=int(os.environ.get("PORT", "5000"))
    )
