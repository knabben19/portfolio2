const username = 'knabben19';
const reposContainer = document.getElementById('repos-container');

async function getGitHubRepos() {
    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated`);
        
        if (!response.ok) {
            throw new Error('Erro ao buscar repositórios.');
        }

        const repos = await response.json();
        reposContainer.innerHTML = ''; // Limpa o "Carregando"

        repos.forEach(repo => {
            const card = document.createElement('div');
            card.className = 'repo-card';

            // Define a linguagem principal ou "Desconhecida"
            const language = repo.language ? repo.language : '???';
            
            // Define a descrição. Se não tiver, coloca um texto no tema Pokémon
            const description = repo.description 
                ? repo.description 
                : 'Um projeto misterioso, ainda não catalogado pela Pokédex. Precisa ser explorado!';

            // TRUQUE POKÉMON: Usa o ID do repositório para gerar um número fixo de 1 a 151
            // Isso garante que cada repositório sempre terá o mesmo Pokémon como "mascote"
            const pokeId = (repo.id % 151) + 1;
            
            // URL da imagem do Pokémon (Sprite oficial)
            const pokeImageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokeId}.png`;

            // Monta o Card
            card.innerHTML = `
                <div class="repo-image">
                    <img src="${pokeImageUrl}" alt="Pokémon Guardião do Projeto">
                </div>
                <h3><a href="${repo.html_url}" target="_blank">${repo.name}</a></h3>
                <p>${description}</p>
                <div class="repo-stats">
                    <span>💻${language}</span>
                    <span>⭐${repo.stargazers_count}</span>
                </div>
            `;

            reposContainer.appendChild(card);
        });

    } catch (error) {
        console.error('Erro:', error);
        reposContainer.innerHTML = '<p class="error">Falha ao acessar o PC do Bill. Tente novamente mais tarde.</p>';
    }
}

// Inicia a captura de repositórios
getGitHubRepos();