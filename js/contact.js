// JavaScript para o formulário de contato - Simulação de backend com localStorage

document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simulação de envio para backend (usando localStorage como "banco de dados" simples)
    const contactData = {
        name: name,
        email: email,
        message: message,
        timestamp: new Date().toISOString()
    };

    // Salvar no localStorage (simulando backend)
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    contacts.push(contactData);
    localStorage.setItem('contacts', JSON.stringify(contacts));

    // Exibir resposta de sucesso
    document.getElementById('response').innerHTML = '<p style="color: #FF00FF;">Mensagem enviada com sucesso! Entrarei em contato em breve.</p>';

    // Limpar formulário
    document.getElementById('contactForm').reset();

    // Log no console (simulando backend log)
    console.log('Nova mensagem recebida:', contactData);
});

// Função para recuperar mensagens (pode ser usada em um painel admin simulado)
function getContacts() {
    return JSON.parse(localStorage.getItem('contacts')) || [];
}

// Exemplo de uso: console.log(getContacts());
