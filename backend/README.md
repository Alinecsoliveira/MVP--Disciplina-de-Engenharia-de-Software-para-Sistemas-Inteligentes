# Back-end 

API REST em Python e Flask para classificar a possibilidade de saída de um cliente do banco (churn), utilizando um modelo KNN embarcado.

##Tecnologias
Python, Flask e Flask-CORS
NumPy, scikit-learn e joblib
PyTest para testes automatizados

##Estrutura esperada
```text
backend/
├── app.py
├── modelo_knn_final.pkl
├── scaler_knn_final.pkl
├── requirements.txt
├── data/
│   └── dados_teste.csv
└── tests/
    └── test_modelo.py
```

##Preparação no VS Code (PowerShell)
Abra um terminal na pasta `backend` e execute:
```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m pip install pytest
```

##Executar a API
```powershell
.\.venv\Scripts\python.exe app.py
```


O serviço local deve ficar disponível em `http://127.0.0.1:5000`.

