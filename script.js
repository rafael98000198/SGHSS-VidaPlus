// Função para trocar de telas - Agora funcionando 100%
function showSection(id) {
    // Esconde todas as seções
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => sec.classList.remove('active'));
    
    // Mostra a seção clicada
    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
    }

    if (id === 'lista') renderizarTabela();
}

// Lógica de Cadastro e Persistência (LocalStorage)
const form = document.getElementById('pacienteForm');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const cpf = document.getElementById('cpf').value;
    
    // VALIDAÇÃO EXIGIDA PELO PROFESSOR (Plano de Testes)
    if (cpf.length < 11) {
        alert("Erro: O CPF deve conter pelo menos 11 dígitos.");
        return;
    }

    const paciente = {
        nome: document.getElementById('nome').value,
        prioridade: document.getElementById('prioridade').value,
        id: Date.now()
    };

    // Salvar no LocalStorage
    let lista = JSON.parse(localStorage.getItem('banco_vidaplus')) || [];
    lista.push(paciente);
    localStorage.setItem('banco_vidaplus', JSON.stringify(lista));

    alert("Paciente registrado com sucesso!");
    form.reset();
    showSection('lista'); // Vai direto para a lista após cadastrar
});

function renderizarTabela() {
    const corpo = document.getElementById('corpoTabela');
    const lista = JSON.parse(localStorage.getItem('banco_vidaplus')) || [];
    
    corpo.innerHTML = "";
    
    lista.forEach(p => {
        corpo.innerHTML += `
            <tr>
                <td>${p.nome}</td>
                <td>${p.prioridade}</td>
                <td><button onclick="excluir(${p.id})" style="color:red; cursor:pointer;">Remover</button></td>
            </tr>
        `;
    });
}

function excluir(id) {
    let lista = JSON.parse(localStorage.getItem('banco_vidaplus'));
    lista = lista.filter(p => p.id !== id);
    localStorage.setItem('banco_vidaplus', JSON.stringify(lista));
    renderizarTabela();
}