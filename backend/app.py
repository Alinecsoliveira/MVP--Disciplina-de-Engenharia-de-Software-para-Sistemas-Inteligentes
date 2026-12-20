from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Carrega modelo treinado
modelo = joblib.load("modelo_knn_final.pkl")

# Carrega scaler treinado
scaler = joblib.load("scaler_knn_final.pkl")


@app.route("/")
def home():
    return {"mensagem": "API Bank Churn funcionando"}


@app.route("/predict", methods=["POST"])
def predict():

    dados = request.json

    entrada = np.array([[
        dados["CreditScore"],
        dados["Age"],
        dados["Tenure"],
        dados["Balance"],
        dados["NumOfProducts"],
        dados["HasCrCard"],
        dados["IsActiveMember"],
        dados["EstimatedSalary"],
        dados["Geography_Germany"],
        dados["Geography_Spain"],
        dados["Gender_Male"]
    ]])

    entrada_padronizada = scaler.transform(entrada)

    resultado = modelo.predict(entrada_padronizada)[0]

    if resultado == 1:
        classe = "Cliente com risco de Churn"
    else:
        classe = "Cliente permanecerá no banco"

    return jsonify({
        "predicao": int(resultado),
        "classe": classe
    })


if __name__ == "__main__":
    app.run(debug=False)