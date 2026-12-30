from pathlib import Path
from flask import Flask
from routes.contact_route import create_contact_route
from connection.connection import init_db
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)

CORS(app, origins=["http://127.0.0.1:5500"])


app.config["DATABASE_URL"] = str(Path(__file__).parent / "instance" / "database.db")
init_db(app.config["DATABASE_URL"])

create_contact_route(app)

if __name__ == "__main__":
    app.run(debug=True, host="localhost", port=5152)
