# Sauce Demo - Automação com Playwright

Projeto de automação E2E desenvolvido com Playwright para validação da aplicação Sauce Demo.

## Tecnologias utilizadas

- Playwright
- JavaScript
- Node.js

## Cenários automatizados

- Login com usuário válido
- Login inválido
- Usuário bloqueado
- Adicionar produto ao carrinho
- Remover produto do carrinho
- Validação do contador do carrinho
- Ordenação de produtos por preço
- Ordenação de produtos por nome
- Checkout completo
- Validação do valor total

## Estrutura do projeto

tests/
├── login.spec.js
├── cart.spec.js
├── sorting.spec.js
├── checkout.spec.js
└── helpers.js

## Como executar o projeto

Instalar dependências:

```bash
npm install
