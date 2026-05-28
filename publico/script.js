const botaoCarregar = document.getElementById('botao__carregar');
const tabela = document.getElementById('tabela__corpo');
tabela.innerHTML = 'Nenhum produto para mostrar';
botaoCarregar.addEventListener('click', async () => {
    try {
        const resposta = await fetch('/api/produtos');
        const produtos = await resposta.json();
        tabela.innerHTML = '';

        produtos.forEach(produto => {
            const linha = document.createElement('tr');
            linha.innerHTML = `
            <td>${produto.nome}</td>
            <td>${produto.preco.toFixed(2)}</td>
            <td>${produto.estoque}</td>
            `;
            tabela.appendChild(linha);
            
        });
    } catch (erro){
        console.error("Deu muito ruim! ... " + erro);

    }
});