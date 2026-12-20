const form = document.getElementById("predictForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const geography =
        document.getElementById("Geography").value;

    const gender =
        document.getElementById("Gender").value;

    const dados = {

        CreditScore: parseFloat(document.getElementById("CreditScore").value),

        Age: parseFloat(document.getElementById("Age").value),

        Tenure: parseFloat(document.getElementById("Tenure").value),

        Balance: parseFloat(document.getElementById("Balance").value),

        NumOfProducts: parseFloat(document.getElementById("NumOfProducts").value),

        HasCrCard: parseInt(document.getElementById("HasCrCard").value),

        IsActiveMember: parseInt(document.getElementById("IsActiveMember").value),

        EstimatedSalary: parseFloat(document.getElementById("EstimatedSalary").value),

        Geography_Germany:
            geography === "germany" ? 1 : 0,

        Geography_Spain:
            geography === "spain" ? 1 : 0,

        Gender_Male:
            gender === "male" ? 1 : 0
    };


    const response = await fetch(
        "http://localhost:5000/predict",
        {
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(dados)
        }
    );

    const resultado = await response.json();

    document.getElementById("resultado").innerHTML =
        resultado.classe;
});