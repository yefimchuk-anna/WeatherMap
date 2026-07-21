import json
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/cities")
def get_cities():
    with open("static/data/cities.json", "r", encoding="utf-8") as file:
        cities = json.load(file)

    return cities


if __name__ == "__main__":
    app.run(debug=True, port=5001)