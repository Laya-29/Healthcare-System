from flask import Flask
from flask_cors import CORS

from routes.auth import auth
from routes.doctor import doctor
from routes.appointment import appointment
from routes.prescription import prescription
from db import cursor

app = Flask(__name__)

CORS(app)

app.register_blueprint(auth)
app.register_blueprint(doctor)
app.register_blueprint(appointment)
app.register_blueprint(prescription)

@app.route("/")
def home():
    return "Healthcare Management System"


@app.route('/dashboard')
def dashboard():

    cursor.execute("SELECT COUNT(*) FROM patients")
    patients = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM doctors")
    doctors = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM appointments")
    appointments = cursor.fetchone()[0]

    return {
        "patients": patients,
        "doctors": doctors,
        "appointments": appointments
    }


if __name__ == "__main__":
    app.run(debug=True)