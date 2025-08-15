 function adicionarTarefa() {
        
            // Cria um input e armazena os dados
            let inputTarefa = document.getElementById("inputTarefa")
            // cria uma variavel tarefa para receber o valor do input inputTarefa, seleciona o elemento input onde o usuário digita a tarefa
            let tarefa = inputTarefa.value.trim()
             if (tarefa == "") {
              let mensagemErro = "Digite uma tarefa para adicioná-la a sua lista!"
              document.getElementById("mensagem").textContent = mensagemErro;
            } else{
            // Atribui o texto a variavel "mensagem"
            let mensagemSucesso = "Tarefa adicionada com sucesso!";
            //Adiciona ao paragráfo o comando da mensagem, exibe a mensagem de confirmação na tela
            document.getElementById("mensagem").textContent = mensagemSucesso;
            //Seleciona a lista onde as tarefas serão adicionadas
            let listaTarefas = document.getElementById("listaTarefas")
            // Cria um novo elemento <li> para a tarefa
            let novaTarefa = document.createElement("li")
            // Toda li criada tem o texto alterado para o valor de tarefa
            novaTarefa.textContent = tarefa
            //Adiciona o novo <li> à lista de tarefas
            listaTarefas.appendChild(novaTarefa)
            }
            //Limpa os valores
            inputTarefa.value = ""

  }