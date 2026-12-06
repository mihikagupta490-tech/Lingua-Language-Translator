# Lingua - Language Translator

Lingua is a responsive language translation web application built with Python and Flask for the CodeAlpha internship. It sends text to a locally running LibreTranslate server and presents the result in a polished browser interface.

## Features

- Translate text between multiple languages
- Swap source and target languages
- Copy translated text with one click
- Clear input and output panels
- Character limit and input validation
- Responsive desktop and mobile layout
- Clear errors when LibreTranslate is unavailable

## Technologies Used

- Python
- Flask
- Requests
- LibreTranslate
- HTML
- CSS
- JavaScript
- GSAP

## Project Structure

```text
Lingua-Language-Translator/
├── app.py
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Installation

### 1. Clone the repository

```powershell
git clone https://github.com/<your-username>/Lingua-Language-Translator.git
cd Lingua-Language-Translator
```

### 2. Create and activate a virtual environment

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

## Run LibreTranslate Locally

LibreTranslate runs on port `5001` for this project.

```powershell
libretranslate --host 127.0.0.1 --port 5001
```

Keep this terminal running. LibreTranslate may download language models on its first run. Translation models and generated local data are not part of this repository.

You can verify the service at:

```text
http://127.0.0.1:5001/
```

## Run the Flask Application

Open a second terminal in the project directory, activate the virtual environment, and run:

```powershell
.\venv\Scripts\Activate.ps1
python app.py
```

Open:

```text
http://127.0.0.1:5000/
```

The Flask application uses `http://127.0.0.1:5001/translate` as its LibreTranslate endpoint. No API key is required for the default local setup.

## Usage

1. Select the source language under **FROM**.
2. Select the destination language under **TO**.
3. Enter text in the input panel.
4. Click **Translate**.
5. Use **Copy** to copy the result or **Clear** to reset both panels.

## Production Deployment

Set `LIBRETRANSLATE_URL` to a publicly accessible LibreTranslate-compatible `/translate` endpoint.
For local development, leave `LIBRETRANSLATE_URL` unset to use `http://127.0.0.1:5001/translate`.
The hosting platform supplies `PORT`; Gunicorn starts the Flask application on that port.

LibreTranslate is model-heavy and may require more memory than Render's free web-service resources provide.
The included `render.yaml` defines a separate `libretranslate/libretranslate:v1.10.0` Docker service with English and Hindi loaded.
Persistent model storage requires a paid Render persistent disk. Configure Lingua with the public LibreTranslate `/translate` URL.

A separately hosted LibreTranslate instance is recommended. Configure its public HTTPS URL, for example:

```text
https://your-libretranslate-service.onrender.com/translate
```

Do not use `127.0.0.1` or `localhost` in a deployed `LIBRETRANSLATE_URL` value.

### Render

1. Import this GitHub repository in Render.
2. Apply the included `render.yaml` Blueprint, or create a Python Web Service.
3. Use `pip install -r requirements.txt` as the build command.
4. Use `gunicorn app:app --bind 0.0.0.0:$PORT --workers 2 --timeout 120` as the start command.
5. Set `LIBRETRANSLATE_URL` to the public translation endpoint.
6. Verify `/health` and make a translation request through the deployed website.

Lingua is deployed at:

```text
https://lingua-language-translator.onrender.com/
```

## CodeAlpha Internship Project

Lingua was created as a Language Translation Tool project for the CodeAlpha internship program.

## License

This project is intended for educational and internship use.
