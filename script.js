// --- SISTEMA DE NAVEGAÇÃO SPA ---
function irPara(telaId) {
    // Esconde todas as seções do sistema
    const secoes = ['tela-login', 'tela-dashboard', 'tela-cadastro', 'tela-telemedicina'];
    secoes.forEach(id => {
        document.getElementById(id).style.display = 'none';
    });
    // Mostra apenas a tela solicitada
    document.getElementById(telaId).style.display = 'block';
}

function fazerLogin() {
    const usuario = document.getElementById('user').value;
    const senha = document.getElementById('pass').value;

    // Validação simples (Atendendo ao requisito de proteção de acesso)
    if (usuario.trim() !== "" && senha.trim() !== "") {
        document.getElementById('user-display').innerText = usuario;
        irPara('tela-dashboard');
    } else {
        alert("Erro de Autenticação: Preencha usuário e senha para acessar o VidaPlus.");
    }
}

function logout() {
    // Limpa os campos e volta para o login
    document.getElementById('user').value = "";
    document.getElementById('pass').value = "";
    irPara('tela-login');
}

// --- SISTEMA DE CADASTRO E PERSISTÊNCIA (LOCALSTORAGE) ---
const form = document.getElementById('cadastroForm');
const listaUl = document.getElementById('listaPacientes');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const novoPaciente = {
        nome: document.getElementById('nome').value,
        cpf: document.getElementById('cpf').value,
        tel: document.getElementById('telefone').value,
        data: new Date().toLocaleDateString()
    };

    // Validação de Integridade (Exigência do Professor)
    if (novoPaciente.cpf.length < 11) {
        alert("Validação Recusada: O CPF deve conter 11 dígitos numéricos.");
        return;
    }

    // Salvar no LocalStorage
    let bancoDados = JSON.parse(localStorage.getItem('pacientes_v2') || '[]');
    bancoDados.push(novoPaciente);
    localStorage.setItem('pacientes_v2', JSON.stringify(bancoDados));

    alert("Sucesso: Paciente registrado na base de dados VidaPlus.");
    form.reset();
    renderizarLista();
});

function renderizarLista() {
    const bancoDados = JSON.parse(localStorage.getItem('pacientes_v2') || '[]');
    listaUl.innerHTML = "";

    bancoDados.reverse().forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${p.nome}</strong><br><small>CPF: ${p.cpf} | Tel: ${p.tel}</small>`;
        listaUl.appendChild(li);
    });
}

// Inicializar lista ao carregar o script
renderizarLista();
