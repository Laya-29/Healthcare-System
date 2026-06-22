from flask import Blueprint, request, jsonify
from db import cursor, db

prescription = Blueprint('prescription', __name__)
@prescription.route('/add-prescription', methods=['POST'])
def add_prescription():

    data = request.get_json()

    appointment_id = data['appointment_id']
    medicine = data['medicine']
    remarks = data['remarks']

    sql = """
    INSERT INTO prescriptions
    (appointment_id, medicine, remarks)
    VALUES(%s,%s,%s)
    """

    cursor.execute(
        sql,
        (appointment_id, medicine, remarks)
    )

    db.commit()

    return jsonify({
        "message": "Prescription Added Successfully"
    })
@prescription.route('/prescriptions', methods=['GET'])
def get_prescriptions():

    cursor.execute("SELECT * FROM prescriptions")

    prescriptions = cursor.fetchall()

    result = []

    for p in prescriptions:

        result.append({
            "id": p[0],
            "appointment_id": p[1],
            "medicine": p[2],
            "remarks": p[3]
        })

    return jsonify(result)