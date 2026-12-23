# 📚 Guia de Leitura: Os Bridgertons

Este projeto é um guia visual sobre a aclamada série de livros "Os Bridgertons", de Julia Quinn. O objetivo é apresentar, para novos fãs da saga, o resumo de cada obra, os livros na ordem da série e orientações de compra.

---

## 🚀 Tecnologias Utilizadas

Para o desenvolvimento deste projeto, foquei em práticas modernas de desenvolvimento web front-end:

* **HTML5:** Estruturação semântica de conteúdo.
* **CSS3:** Estilização avançada utilizando Variáveis CSS (Custom Properties) para manter a consistência visual.
* **Design Responsivo:** Adaptabilidade para diferentes tamanhos de tela (Desktop e Mobile), com uma única estrutura HTML para o menu, que muda de formato a partir de `1024px`.
* **JavaScript:** Marcação, no menu, do livro que está na tela, com `IntersectionObserver`.
* **Google Fonts:** Implementação de tipografia específica para remeter à estética da Regência Britânica.

---

## 🎨 Diferenciais do Projeto

* **Menu de Navegação:** Links internos levam direto a cada livro, com rolagem suave feita em CSS (`scroll-behavior` e `scroll-margin-top`). Em telas maiores, o menu é uma coluna lateral com os títulos; em telas menores, uma barra no topo com os números. Nos dois casos, `position: sticky` o mantém visível durante a leitura, com o livro atual em destaque.
* **Estética Temática:** Paleta de cores inspirada no Azul Wedgwood e tons de pergaminho.
* **Organização por Componentes:** Cada livro é uma classe `.livro` independente.
* **Interatividade:** Efeitos de flutuação (*hover*) e transições suaves.

---

## 📖 Como visualizar o projeto?

O site está hospedado via **GitHub Pages** e pode ser acessado através do link abaixo:

👉 [Clique aqui para acessar o Guia de Leitura](https://valdirneto34.github.io/Projeto-Bridgerton/)

---

## 🛠️ Como rodar localmente?

1. Clone este repositório:
   ```bash
   git clone https://github.com/valdirneto34/Projeto-Bridgerton
   ```

---

## 📖 Screenshots do Projeto
   <p align="center">
        <img src="imagens/screenshot.png" width="700" alt="Screenshot Do Site">
    </p>
   <p align="center">
        <img src="imagens/screenshot2.png" width="700" alt="Screenshot Do Site">
    </p>
