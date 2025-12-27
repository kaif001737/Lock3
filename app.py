from flask import Flask, render_template, jsonify, session, redirect, url_for

app = Flask(__name__)
app.secret_key = "fingerprint_auth_secret_key"

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/auth-success", methods=["POST"])
def auth_success():
    session["authenticated"] = True
    return jsonify({"status": "ok"})

@app.route("/success")
def success():
    if not session.get("authenticated"):
        return redirect(url_for("index"))
    return render_template("success.html")

@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("index"))

if __name__ == "__main__":
    app.run(debug=True)
