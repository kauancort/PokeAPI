# Pokédex - Angular

Uma aplicação web estilizada como uma Pokédex clássica, desenvolvida com o framework **Angular**. O projeto consome a [PokeAPI](https://pokeapi.co/) para exibir informações detalhadas, status e descrições dos Pokémon em uma interface nostálgica e interativa.

## 🚀 Funcionalidades

- **Navegação de Pokémon:** Botões para avançar e retroceder na lista de Pokémon.
- **Informações Básicas:** Exibição do Nome, ID (National Dex) e Sprite do Pokémon.
- **Status (Stats):** Visualização dos status base (HP, Attack, Defense, Special Attack, Special Defense e Speed) com barras de progresso dinâmicas.
- **Descrição (Flavor Text):** Exibição da descrição de cada espécie.

## 🛠️ Tecnologias Utilizadas

- **[Angular](https://angular.dev/)** - Framework front-end (Componentes Standalone).
- **TypeScript** - Linguagem principal.
- **RxJS** - Para gerenciamento de chamadas assíncronas concorrentes (`forkJoin`).
- **HTML / CSS** - Estrutura e estilização visual imitando uma Pokédex.
- **[PokeAPI](https://pokeapi.co/)** - API RESTful utilizada para obter os dados dos Pokémon.

## ⚙️ Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:
- [Node.js](https://nodejs.org/)
- [Angular CLI](https://github.com/angular/angular-cli) (Opcional, mas recomendado)

## 🏃 Como rodar o projeto localmente

1. Clone o repositório ou faça o download dos arquivos.
2. Navegue até a pasta do projeto:
   ```bash
   cd "aula angular/pokeAPI"
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run start
   # ou
   ng serve
   ```
5. Abra o navegador e acesse: `http://localhost:4200/`. A aplicação será recarregada automaticamente caso haja alguma alteração nos arquivos fonte.

## 🏗️ Scripts Disponíveis

No diretório do projeto, você pode rodar os seguintes comandos:

- `ng serve` / `npm start`: Roda o app em modo de desenvolvimento.
- `ng build` / `npm run build`: Compila o app para produção na pasta `dist/`.
- `ng test` / `npm test`: Executa os testes unitários via Vitest.
