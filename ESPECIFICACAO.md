# Especificação — Sorteador de nomes

## Objetivo

Criar uma página estática, em português, que permita cadastrar uma lista de nomes, mantê-la no navegador e sortear um nome dessa lista. A aplicação será hospedada no GitHub Pages.

## Fluxo de uso

1. O usuário digita ou cola nomes em uma área de texto, com um nome por linha.
2. Ao selecionar **Salvar/atualizar**, a aplicação valida e salva a lista no navegador e informa o resultado da operação.
3. Ao abrir a página novamente, a última lista salva é carregada no campo.
4. Ao selecionar **Sortear**, a aplicação escolhe aleatoriamente um nome da lista salva e o exibe em destaque.

## Requisitos funcionais

- A interface deve conter um título, uma área de texto identificada, o botão **Salvar/atualizar**, o botão **Sortear**, uma área para o resultado e mensagens de retorno.
- Cada linha não vazia representa uma entrada. Remover espaços no início e no fim de cada linha e ignorar linhas vazias ao salvar.
- Preservar a ordem e as entradas repetidas: cada linha salva participa do sorteio, inclusive se o mesmo nome aparecer mais de uma vez.
- Salvar a lista tratada em `localStorage`, em formato JSON, sob uma chave específica da aplicação. Uma nova gravação substitui a lista salva anteriormente.
- Preencher o campo com a lista salva durante a inicialização. Se não houver dados válidos, iniciar com o campo vazio e permitir uma nova gravação.
- O sorteio deve usar a última lista salva. Alterações feitas no campo só entram no sorteio após **Salvar/atualizar**; a interface deve deixar essa regra clara.
- Cada entrada da lista salva deve ter a mesma chance de ser escolhida. Sorteios sucessivos podem repetir o mesmo nome; sortear não remove entradas.
- Se não houver nomes válidos, não salvar uma lista vazia nem executar o sorteio; mostrar uma mensagem clara. Uma tentativa de salvar uma lista vazia não deve apagar a lista salva anteriormente.
- Ao salvar uma lista válida, limpar o resultado do sorteio anterior para evitar confusão.
- Tratar falhas de leitura e gravação do armazenamento e informar o usuário quando a persistência não estiver disponível. Não afirmar que os dados foram salvos se a gravação falhar.
- Exibir nomes como texto, sem interpretar conteúdo digitado como HTML.

## Requisitos de interface e técnicos

- Usar HTML, CSS e JavaScript executados no navegador, sem backend ou dependência de serviços externos.
- Manter `index.html` como ponto de entrada e usar caminhos relativos para os recursos, permitindo publicação em um subdiretório do GitHub Pages.
- Criar uma interface responsiva e utilizável em computadores e celulares.
- Associar rótulo à área de texto, usar botões acessíveis por teclado e tornar mensagens e resultado perceptíveis a tecnologias assistivas.
- Não enviar a lista pela rede. Os dados ficam restritos ao armazenamento local da origem no navegador utilizado.

## Critérios de aceite

1. Ao salvar `Ana`, `Bruno` e `Carla`, cada um em sua linha, fechar e reabrir a página na mesma origem e no mesmo navegador, os três nomes aparecem novamente.
2. Linhas vazias e espaços nas extremidades são removidos ao salvar; nomes repetidos permanecem como entradas separadas.
3. Ao sortear uma lista salva, o resultado corresponde a uma de suas entradas. O mesmo nome pode aparecer em sorteios consecutivos.
4. Alterar o campo sem salvar não altera a lista usada no sorteio; após salvar, a nova lista passa a ser utilizada.
5. Tentar salvar uma lista vazia apresenta uma mensagem e preserva a lista salva; tentar sortear sem uma lista salva apresenta uma mensagem e não gera resultado.
6. Uma falha no armazenamento produz uma mensagem de erro, sem confirmação falsa de salvamento.
7. A página e seus recursos carregam corretamente quando publicados na raiz ou em um subdiretório do GitHub Pages.

## Limites

Os dados podem ser perdidos ao limpar os dados do navegador e não são sincronizados entre dispositivos. Autenticação, banco de dados, compartilhamento de listas e histórico de sorteios estão fora do escopo inicial.
