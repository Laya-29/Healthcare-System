# import mysql.connector

# db = mysql.connector.connect(
#     host="localhost",
#     user="root",
#     password="Jonna_Laya@2004",
#     database="healthcare_db"
# )

# cursor = db.cursor()

import os
from dotenv import load_dotenv
import mysql.connector

load_dotenv()

db = mysql.connector.connect(
    host=os.getenv("DB_HOST", "localhost"),
    user=os.getenv("DB_USER", "root"),
    password=os.getenv("DB_PASSWORD", ""),
    database=os.getenv("DB_NAME", "healthcare_db")
)

cursor = db.cursor()