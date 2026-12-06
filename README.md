# Sorteador de nomes

[Acesse o sorteador](https://ivo-loop.github.io/sorteador/).

Projeto de uma página estática para sortear um nome de uma lista. A lista será informada pelo usuário e salva no próprio navegador, permanecendo disponível após fechar e abrir a página novamente.

Os requisitos e critérios de aceite estão em [ESPECIFICACAO.md](ESPECIFICACAO.md).

## Funcionalidades

- Informar um nome por linha em um campo de texto.
- Salvar ou atualizar a lista no armazenamento local do navegador.
- Recuperar a última lista salva ao abrir a página.
- Sortear e exibir um nome aleatório da lista salva.
- Informar ao usuário quando a lista estiver vazia ou não puder ser salva.

## Estrutura

```text
/
├── index.html
├── styles.css
├── script.js
├── ESPECIFICACAO.md
└── README.md
```

A aplicação usa apenas HTML, CSS e JavaScript, sem servidor ou etapa obrigatória de compilação.

## Execução local

Abra `index.html` em um navegador moderno. Para reproduzir um ambiente HTTP próximo ao da publicação, também é possível servir a pasta com um servidor estático local, por exemplo, executando `python -m http.server 8000` e acessando `http://localhost:8000`.

Digite um nome por linha e selecione **Salvar/atualizar lista**. Depois, selecione **Sortear nome**. Alterações no campo só participam do sorteio após serem salvas. Nomes repetidos participam uma vez por linha e podem ser sorteados novamente.

## Publicação no GitHub Pages

1. Envie os arquivos da aplicação para um repositório no GitHub, mantendo `index.html` na raiz da pasta publicada.
2. No repositório, acesse **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch** e selecione a branch e a pasta que contêm a aplicação (por exemplo, `main` e `/ (root)`).
4. Salve a configuração e aguarde a publicação. O endereço ficará disponível na própria página de configurações do Pages.

Use caminhos relativos para CSS, JavaScript e outros recursos, pois o site pode ser publicado em um subdiretório, como `https://usuario.github.io/repositorio/`.

## Dados e privacidade

A lista ficará no `localStorage` do navegador, associada à origem do site. Ela não será compartilhada automaticamente entre navegadores ou dispositivos e poderá ser apagada se os dados do site forem limpos. A aplicação não precisa enviar os nomes a um servidor.
