from flask import Blueprint, request, jsonify
from db import cursor, db

appointment = Blueprint('appointment', __name__)
@appointment.route('/book-appointment', methods=['POST'])
def book_appointment():

    data = request.get_json()

    patient_id = data['patient_id']
    doctor_id = data['doctor_id']
    appointment_date = data['appointment_date']

    sql = """
    INSERT INTO appointments
    (patient_id, doctor_id, appointment_date, status)
    VALUES(%s,%s,%s,%s)
    """

    cursor.execute(
        sql,
        (patient_id, doctor_id, appointment_date, "Pending")
    )

    db.commit()

    return jsonify({
        "message": "Appointment Booked Successfully"
    })
@appointment.route('/appointments', methods=['GET'])
def get_appointments():

    cursor.execute("SELECT * FROM appointments")

    appointments = cursor.fetchall()

    result = []

    for app in appointments:

        result.append({
            "id": app[0],
            "patient_id": app[1],
            "doctor_id": app[2],
            "appointment_date": str(app[3]),
            "status": app[4]
        })

    return jsonify(result)

@appointment.route('/update-status/<int:id>', methods=['PUT'])
def update_status(id):

    data = request.get_json()

    status = data['status']

    cursor.execute(
        "UPDATE appointments SET status=%s WHERE id=%s",
        (status, id)
    )

    db.commit()

    return jsonify({
        "message": "Status Updated Successfully"
    })