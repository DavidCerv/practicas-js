from flask import Flask, render_template, request, redirect, url_for, session, jsonify
from flask_socketio import SocketIO, send
import sqlite3
import os

app = Flask(__name__)
app.secret_key = "clave_secreta"
socketio = SocketIO(app)

# ==========================
#   Inicializar base de datos
# ==========================
def init_db():
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    # Tabla de usuarios
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            usuario TEXT UNIQUE NOT NULL,
            contrasena TEXT NOT NULL
        )
    """)

    # Tabla de mensajes
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            usuario TEXT NOT NULL,
            mensaje TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()
    print("✅ Base de datos lista.")

init_db()

# ==========================
#       RUTAS WEB
# ==========================

@app.route("/", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        usuario = request.form["usuario"]
        contrasena = request.form["contrasena"]

        conn = sqlite3.connect("database.db")
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM usuarios WHERE usuario=? AND contrasena=?", (usuario, contrasena))
        user = cursor.fetchone()
        conn.close()

        if user:
            session["usuario"] = usuario
            return redirect(url_for("chat"))
        else:
            return render_template("login.html", error="Credenciales incorrectas")

    return render_template("login.html")


@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        usuario = request.form["usuario"]
        contrasena = request.form["contrasena"]

        conn = sqlite3.connect("database.db")
        cursor = conn.cursor()
        try:
            cursor.execute("INSERT INTO usuarios (usuario, contrasena) VALUES (?, ?)", (usuario, contrasena))
            conn.commit()
            conn.close()
            return redirect(url_for("login"))
        except sqlite3.IntegrityError:
            conn.close()
            return render_template("register.html", error="El usuario ya existe")

    return render_template("register.html")


@app.route("/chat")
def chat():
    if "usuario" not in session:
        return redirect(url_for("login"))
    return render_template("chat.html", usuario=session["usuario"])


@app.route("/logout")
def logout():
    session.pop("usuario", None)
    return redirect(url_for("login"))

# ==========================
#   API para mensajes previos
# ==========================
@app.route("/mensajes")
def obtener_mensajes():
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("SELECT usuario, mensaje FROM messages ORDER BY id ASC")
    mensajes = [{"usuario": u, "mensaje": m} for u, m in cursor.fetchall()]
    conn.close()
    return jsonify(mensajes)

# ==========================
#   EVENTOS DE SOCKET.IO
# ==========================
@socketio.on("message")
def handle_message(msg):
    usuario = session.get("usuario", "Anónimo")
    print(f"📩 {usuario}: {msg}")

    # Guardar mensaje
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("INSERT INTO messages (usuario, mensaje) VALUES (?, ?)", (usuario, msg))
    conn.commit()
    conn.close()

    send(f"{usuario}: {msg}", broadcast=True)


if __name__ == "__main__":
    socketio.run(app, host="0.0.0.0", port=5000, debug=True)
