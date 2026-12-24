# 📚 Guia de Leitura: Os Bridgertons

Este projeto é um guia da série de livros "Os Bridgertons", de Julia Quinn, para quem quer conhecer a saga. A página apresenta os nove livros na ordem da série, mais um extra, cada um com capa e resumo, além de orientações de compra.

Foi desenvolvido por conta própria, como prática de **HTML e CSS**. Depois ganhou um menu de navegação que acompanha a leitura, com um pouco de **JavaScript**.

---

## 📖 Como visualizar o projeto?

👉 [Clique aqui para acessar o Guia de Leitura](https://valdirneto34.github.io/Projeto-Bridgerton/)

<p align="center">
    <img src="imagens/screenshots/menu-em-uso.gif" width="700" alt="Animação do guia Os Bridgertons: ao clicar em um livro do menu, a página rola até ele, e o livro que está na tela fica destacado">
</p>

---

## 🚀 Tecnologias e Conceitos Aplicados

O projeto foi construído com **HTML5, CSS3 e JavaScript puros**, sem frameworks ou bibliotecas externas. Os principais destaques são:

* **Destaque do livro atual:** O `IntersectionObserver` observa uma linha imaginária a 40% da altura da tela. Quando um livro cruza essa linha, a função `marcarLivroAtual()` destaca o link dele no menu.
* **Um menu, dois formatos:** O HTML é o mesmo. A partir de `1024px`, o CSS Grid coloca o menu em uma coluna lateral, com os títulos; em telas menores, ele vira uma barra no topo, só com os números.
* **Menu sempre visível:** O `position: sticky` mantém o menu na tela durante a leitura, nos dois formatos.
* **Rolagem até o livro:** O `scroll-behavior` suaviza o movimento, e o `scroll-margin-top` reserva espaço para a barra não cobrir o título.
* **Acessibilidade:** Cada link tem um `aria-label` com o nome completo, como "Livro 1: O Duque e Eu", porque na barra aparecem só os números.
* **Visual de época:** O azul Wedgwood e os tons de pergaminho, inspirados na Regência Britânica, ficam em variáveis CSS no `:root`.
* **Tipografia com Google Fonts:** *Bebas Neue* nos títulos e *Work Sans* nos textos.

---

## 📂 Estrutura de Arquivos

* `index.html`: Estrutura da página, com o menu, os livros e as orientações de compra.
* `estilos/style.css`: Variáveis de cor, layout, formatos do menu e efeitos.
* `scripts/script.js`: Destaque, no menu, do livro que está na tela.
* `imagens/`: Capas dos livros, ícone do site e screenshots.

---

## 🛠️ Como rodar localmente?

1. Clone este repositório em sua máquina:
   ```bash
   git clone https://github.com/valdirneto34/Projeto-Bridgerton
   ```
2. Abra o arquivo `index.html` no navegador. Não é necessário instalar nada.

---

## 📸 Screenshots do Projeto

<p align="center">
    <strong>🏠 Início do guia</strong><br>
    <img src="imagens/screenshots/inicio-do-guia.png" width="700" alt="Início do guia Os Bridgertons, com o menu lateral e o primeiro livro, O Duque e Eu">
</p>

<p align="center">
    <strong>🛒 Orientações de compra</strong><br>
    <img src="imagens/screenshots/orientacoes-de-compra.png" width="700" alt="Fim do guia Os Bridgertons, com o livro extra destacado no menu e as orientações de compra">
</p>

---

## 👨‍💻 Autor

**Valdir Neto**  
Estudante de Sistemas de Informação no IFMG-SJE.
