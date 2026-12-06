from flask import Flask, render_template, request, jsonify
import os
import requests

app = Flask(__name__)

# Local development default; Render sets LIBRETRANSLATE_URL in the environment.
LIBRETRANSLATE_URL = os.getenv(
    "LIBRETRANSLATE_URL",
    "http://127.0.0.1:5001/translate"
)

IS_PRODUCTION = bool(os.getenv("RENDER") or os.getenv("PORT"))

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


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


@app.route("/translate", methods=["POST"])
def translate():
    try:
        data = request.get_json(silent=True) or {}

        if IS_PRODUCTION and (
            "127.0.0.1" in LIBRETRANSLATE_URL
            or "localhost" in LIBRETRANSLATE_URL.lower()
        ):
            return jsonify({
                "error": "The deployed translation service is not configured. Set LIBRETRANSLATE_URL to a public HTTPS endpoint."
            }), 503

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

        payload = {
            "q": text,
            "source": source,
            "target": target,
            "format": "text"
        }

        response = requests.post(
            LIBRETRANSLATE_URL,
            json=payload,
            timeout=90
        )

        response.raise_for_status()

        result = response.json()
        translated_text = result.get("translatedText", "").strip()

        if not translated_text:
            return jsonify({
                "error": "The translation service returned no result."
            }), 502

        return jsonify({
            "translation": translated_text
        })

    except requests.exceptions.Timeout:
        return jsonify({
            "error": "Translation timed out. Please try again."
        }), 504

    except requests.exceptions.RequestException:
        app.logger.exception("LibreTranslate connection error")
        return jsonify({
            "error": "The translation service is unavailable. Please try again later."
        }), 502

    except Exception:
        app.logger.exception("Unexpected translation error")
        return jsonify({
            "error": "Something went wrong. Please try again."
        }), 500


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="0.0.0.0", port=port)
