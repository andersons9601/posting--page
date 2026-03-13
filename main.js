// 1. Selecionando os elementos do DOM
const form = document.querySelector("#post-form");
const inputTitle = document.querySelector("#post-title");
const inputBody = document.querySelector("#post-body");
const submitBtn = document.querySelector("#submit-btn");

const renderArea = document.querySelector("#render-area");
const renderTitle = document.querySelector("#render-title");
const renderContent = document.querySelector("#render-content");

// 2. Adicionando o evento de submit no formulário
form.addEventListener("submit", (event) => {
    // 3. Prevenir o comportamento padrão de recarregar a página
    event.preventDefault();

    // Boa prática: Desativar o botão enquanto a requisição é processada
    submitBtn.textContent = "Publicando...";
    submitBtn.disabled = true;

    // 4. Montar o objeto data conforme a especificação do projeto
    const data = {
        title: inputTitle.value,
        body: inputBody.value,
        userId: 1
    };

    // 5. Configuração e execução do fetch (POST)
    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
    .then(response => response.json())
    .then(json => {
        // 6. A mágica acontece: Renderização do retorno da API
        renderTitle.textContent = json.title;
        renderContent.textContent = json.body;

        // Mostrar a div que estava escondida
        renderArea.classList.remove("hidden");

        // Limpar o formulário e restaurar o botão após o sucesso
        form.reset();
        submitBtn.textContent = "Publicar";
        submitBtn.disabled = false;
    })
    .catch(error => {
        // Tratamento de erro básico
        console.error("Erro na requisição:", error);
        alert("Ocorreu um erro ao publicar seu post.");
        submitBtn.textContent = "Publicar";
        submitBtn.disabled = false;
    });
});