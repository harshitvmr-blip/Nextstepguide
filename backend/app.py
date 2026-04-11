import os
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables from .env file (for local dev)
load_dotenv()

def create_app():
    # Base directory = project root: "next-step-guide plus updates"
    basedir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

    # Vite build output folder: "dist" in project root
    static_dir = os.path.join(basedir, "dist")

    app = Flask(
        __name__,
        static_folder=static_dir,
        static_url_path="/"
    )
    CORS(app)  # For safety if you ever split frontend/backend later

    # ---- Import and register blueprints ----
    from routes.careers import bp as careers_bp
    from routes.auth import bp as auth_bp
    from routes.aptitude import bp as aptitude_bp
    from routes.resources import bp as resources_bp
    from routes.gemini import bp as gemini_bp
    from routes.chat import bp as chat_bp

    app.register_blueprint(careers_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(aptitude_bp)
    app.register_blueprint(resources_bp)
    app.register_blueprint(gemini_bp)
    app.register_blueprint(chat_bp)

    # Health check route
    @app.route("/health")
    def health():
        return jsonify({"status": "ok"}), 200

    # -------- React frontend routes (SPA) --------
    @app.route("/", defaults={"path": ""})
    @app.route("/<path:path>")
    def serve_frontend(path):
        """
        Serve static files from the Vite build folder.
        If file not found, return index.html (for React Router).
        """
        if app.static_folder and path:
            candidate = os.path.join(app.static_folder, path)
            if os.path.exists(candidate):
                return send_from_directory(app.static_folder, path)

        # Fallback to React index.html
        return send_from_directory(app.static_folder, "index.html")

    return app


# Create the Flask app instance
app = create_app()

# Run the server
if __name__ == "__main__":
    port = int(os.getenv("PORT", 8080))  # IMPORTANT: Cloud Run uses PORT env
    app.run(
        host="0.0.0.0",
        port=port,
        debug=(os.getenv("FLASK_ENV") == "development")
    )
