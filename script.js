// ============================
// BOTÃO "AGENDAR CONSULTA"
// ============================

function irParaConsulta() {

    document
        .getElementById("consulta")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ============================
// FORMULÁRIO
// ============================

const formulario =
    document.getElementById("formConsulta");


formulario.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const nome =
            document.getElementById("nome").value;

        const especialidade =
            document.getElementById("especialidade").value;

        const data =
            document.getElementById("data").value;

        const horario =
            document.getElementById("horario").value;


        const mensagem =
            document.getElementById("mensagem");


        mensagem.style.display = "block";


        mensagem.innerHTML = `

            ✅ <strong>Consulta agendada!</strong>

            <br><br>

            👤 Paciente:
            <strong>${nome}</strong>

            <br>

            🩺 Especialidade:
            <strong>${especialidade}</strong>

            <br>

            📅 Data:
            <strong>${data}</strong>

            <br>

            ⏰ Horário:
            <strong>${horario}</strong>

        `;


        formulario.reset();

    }
);