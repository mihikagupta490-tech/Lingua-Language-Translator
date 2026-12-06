
from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

# Local LibreTranslate server
API_URL = "http://127.0.0.1:5001/translate"

LANGUAGES = {
    "english": "en", "en": "en",
    "hindi": "hi", "hi": "hi",
    "korean": "ko", "ko": "ko",
    "french": "fr", "fr": "fr",
    "japanese": "ja", "jp": "ja", "ja": "ja",
    "german": "de", "de": "de",
    "spanish": "es", "es": "es",
    "italian": "it", "it": "it",
    "chinese": "zh", "zh": "zh",
    "arabic": "ar", "ar": "ar",
    "portuguese": "pt", "pt": "pt",
    "russian": "ru", "ru": "ru",
    "bengali": "bn", "bn": "bn",
    "tamil": "ta", "ta": "ta",
    "telugu": "te", "te": "te",
    "marathi": "mr", "mr": "mr",
    "urdu": "ur", "ur": "ur"
}


def get_language_code(language):
    language = str(language).strip().lower()
    return LANGUAGES.get(language, language)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/translate", methods=["POST"])
def translate():
    try:
        data = request.get_json(silent=True) or {}

        text = str(data.get("text", "")).strip()
        source = get_language_code(data.get("source", "en"))
        target = get_language_code(data.get("target", "hi"))

        if not text:
            return jsonify({
                "error": "Please enter text to translate."
            }), 400

        if source == target:
            return jsonify({
                "error": "Please select two different languages."
            }), 400

        if len(text.encode("utf-8")) > 500:
            return jsonify({
                "error": "Text is too long. Maximum 500 bytes."
            }), 400

        # Send translation request to LibreTranslate
        payload = {
            "q": text,
            "source": source,
            "target": target,
            "format": "text"
        }

        response = requests.post(
            API_URL,
            json=payload,
            timeout=90
        )

        response.raise_for_status()

        result = response.json()
        translated_text = result.get("translatedText", "").strip()

        print("\n========== TRANSLATION DEBUG ==========")
        print("Original:", text)
        print("Languages:", source, "->", target)
        print("LibreTranslate result:", translated_text)
        print("======================================\n")

        if not translated_text:
            return jsonify({
                "error": "No translation was returned."
            }), 502

        # Keep the response format expected by script.js
        return jsonify({
            "translation": translated_text
        })

    except requests.exceptions.Timeout:
        return jsonify({
            "error": "Translation timed out. Please try again."
        }), 504

    except requests.exceptions.RequestException as error:
        print("LibreTranslate connection error:", error)

        return jsonify({
            "error": "Could not connect to LibreTranslate. Make sure it is running on port 5001."
        }), 502

    except Exception as error:
        print("Unexpected error:", error)

        return jsonify({
            "error": "Something went wrong. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
