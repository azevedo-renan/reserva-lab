document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('reservaForm');
            const successMessage = document.getElementById('successMessage');
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Validação básica
                const nome = document.getElementById('nome').value;
                const email = document.getElementById('email').value;
                const data = document.getElementById('data').value;
                const hora = document.getElementById('hora').value;
                const laboratorio = document.getElementById('laboratorio').value;
                const quantidade = document.getElementById('quantidade').value;
                if (!nome || !email || !data || !hora || !laboratorio || !quantidade) {
                    alert('Por favor, preencha todos os campos obrigatórios.');
                    return;
                }
// Mostrar mensagem de sucesso
                successMessage.classList.remove('hidden');
                
                // Limpar formulário após 2 segundos
                setTimeout(() => {
                    form.reset();
                    successMessage.classList.add('hidden');
                }, 2000);
                // Log dos dados (substituir por envio real)
                console.log('Dados da reserva:', {
                    nome,
                    email,
                    data,
                    hora,
                    laboratorio,
                    quantidade,
                    descricao: document.getElementById('descricao').value
                });
            });
        });