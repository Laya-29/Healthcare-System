from flask import Blueprint, request, jsonify
from db import cursor, db

auth = Blueprint('auth', __name__)

@auth.route('/register', methods=['POST'])
def register():

    data = request.get_json()

    name = data['name']
    email = data['email']
    password = data['password']
    phone = data['phone']

    sql = """
    INSERT INTO patients(name,email,password,phone)
    VALUES(%s,%s,%s,%s)
    """

    values = (name, email, password, phone)

    cursor.execute(sql, values)
    db.commit()

    return jsonify({
        "message": "Patient Registered Successfully"
    })
@auth.route('/login', methods=['POST'])
def login():

    data = request.get_json()

    email = data['email']
    password = data['password']

    sql = """
    SELECT * FROM patients
    WHERE email=%s AND password=%s
    """

    cursor.execute(sql, (email, password))

    patient = cursor.fetchone()

    if patient:
        return jsonify({
            "message": "Login Successful"
        })

    return jsonify({
        "message": "Invalid Email or Password"
    })