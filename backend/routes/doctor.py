from flask import Blueprint, request, jsonify
from db import cursor, db

doctor = Blueprint('doctor', __name__)

# Add Doctor
@doctor.route('/add-doctor', methods=['POST'])
def add_doctor():

    data = request.get_json()

    name = data['name']
    specialization = data['specialization']
    email = data['email']

    sql = """
    INSERT INTO doctors(name, specialization, email)
    VALUES(%s, %s, %s)
    """

    cursor.execute(sql, (name, specialization, email))
    db.commit()

    return jsonify({
        "message": "Doctor Added Successfully"
    })


# Get All Doctors
@doctor.route('/doctors', methods=['GET'])
def get_doctors():

    cursor.execute("SELECT * FROM doctors")

    doctors = cursor.fetchall()

    result = []

    for doc in doctors:
        result.append({
            "id": doc[0],
            "name": doc[1],
            "specialization": doc[2],
            "email": doc[3]
        })

    return jsonify(result)


# Search Doctor By Specialization
@doctor.route('/search-doctor/<specialization>', methods=['GET'])
def search_doctor(specialization):

    cursor.execute(
        "SELECT * FROM doctors WHERE specialization=%s",
        (specialization,)
    )

    doctors = cursor.fetchall()

    result = []

    for doc in doctors:
        result.append({
            "id": doc[0],
            "name": doc[1],
            "specialization": doc[2],
            "email": doc[3]
        })

    return jsonify(result)


# Delete Doctor
@doctor.route('/delete-doctor/<int:id>', methods=['DELETE'])
def delete_doctor(id):

    cursor.execute(
        "DELETE FROM doctors WHERE id=%s",
        (id,)
    )

    db.commit()

    return jsonify({
        "message": "Doctor Deleted Successfully"
    })
# Get Single Doctor
@doctor.route('/doctor/<int:id>', methods=['GET'])
def get_doctor(id):

    cursor.execute(
        "SELECT * FROM doctors WHERE id=%s",
        (id,)
    )

    doc = cursor.fetchone()

    return jsonify({
        "id": doc[0],
        "name": doc[1],
        "specialization": doc[2],
        "email": doc[3]
    })


# Update Doctor
@doctor.route('/update-doctor/<int:id>', methods=['PUT'])
def update_doctor(id):

    data = request.get_json()

    name = data['name']
    specialization = data['specialization']
    email = data['email']

    cursor.execute(
        """
        UPDATE doctors
        SET name=%s,
            specialization=%s,
            email=%s
        WHERE id=%s
        """,
        (name, specialization, email, id)
    )

    db.commit()

    return jsonify({
        "message": "Doctor Updated Successfully"
    })