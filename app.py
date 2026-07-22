import json
import requests
from flask import Flask, render_template, request

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/cities")
def get_cities():
    with open("static/data/cities.json", "r", encoding="utf-8") as file:
        cities = json.load(file)

    return cities

@app.route("/api/weather")
def get_weather():

    lat = request.args.get("lat")
    lon = request.args.get("lon")

    url = (
        f"https://api.open-meteo.com/v1/forecast"
        f"?latitude={lat}"
        f"&longitude={lon}"
        f"&current=temperature_2m,weather_code"
        f"&daily=temperature_2m_max,temperature_2m_min"
        f"&timezone=auto"
    )

    response = requests.get(url)

    return response.json()

import os

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port)