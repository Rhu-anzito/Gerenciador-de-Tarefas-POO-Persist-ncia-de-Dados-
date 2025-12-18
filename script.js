class Tarefa {
    constructor(descricao, concluida = false, id = Date.now()) {
        this.id = id;
        this.descricao = descricao;
        this.concluida = concluida;
    }
}

class GerenciadorDeTarefas {
    constructor() {
        this.tarefas = [];
        this.carregarTarefas();
    }

    carregarTarefas() {
        const tarefasSalvas = localStorage.getItem('MinhasTarefas');
        if (tarefasSalvas) {
            const dados = JSON.parse(tarefasSalvas);
            this.tarefas = dados.map(item =>
                new Tarefa(item.descricao, item.concluida, item.id)
            );
        }
    }

    salvarTarefas() {
        localStorage.setItem('MinhasTarefas', JSON.stringify(this.tarefas));
    }

    adicionarTarefa(descricao) {
        if (!descricao.trim()) {
            alert("A descrição da tarefa não pode estar vazia.");
            return;
        }

        const novaTarefa = new Tarefa(descricao);
        this.tarefas.push(novaTarefa);
        this.salvarTarefas();
        this.renderizarTarefas();
    }

    removerTarefa(id) {
        this.tarefas = this.tarefas.filter(t => t.id != id);
        this.salvarTarefas();
        this.renderizarTarefas();
    }

    alternarConclusao(id) {
        const tarefa = this.tarefas.find(t => t.id == id);
        if (tarefa) {
            tarefa.concluida = !tarefa.concluida;
            this.salvarTarefas();
            this.renderizarTarefas();
        }
    }

    renderizarTarefas() {
        const listaElemento = document.getElementById('task-list');
        listaElemento.innerHTML = '';

        this.tarefas.forEach(tarefa => {
            const li = document.createElement('li');
            li.className = 'task-item';
            li.dataset.id = tarefa.id;

            if (tarefa.concluida) {
                li.classList.add('completed');
            }

            li.innerHTML = `
                <span class="task-description">${tarefa.descricao}</span>
                <div class="actions">
                    <button class="complete-btn" data-action="complete">
                        ${tarefa.concluida ? 'Desfazer' : 'Concluir'}
                    </button>
                    <button class="delete-btn" data-action="delete">Excluir</button>
                </div>
            `;

            listaElemento.appendChild(li);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const gerenciador = new GerenciadorDeTarefas();

    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    gerenciador.renderizarTarefas();

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        gerenciador.adicionarTarefa(taskInput.value);
        taskInput.value = '';
    });

    taskList.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const action = e.target.dataset.action;
            const listItem = e.target.closest('.task-item');
            const taskId = listItem.dataset.id;

            if (action === 'delete') {
                gerenciador.removerTarefa(taskId);
            } else if (action === 'complete') {
                gerenciador.alternarConclusao(taskId);
            }
        }
    });
});
