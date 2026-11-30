# 🚀 Backlog de Issues: Novas Funções (New Features)

Este documento detalha o conjunto de novas funcionalidades planejadas para o ecossistema **Brasa Pura**, estruturadas no formato padrão do GitHub Issues para planejamento de sprints e pull requests.

---

## Issue #101: Rastreamento Interativo de Pedidos em Tempo Real (Live Order Tracker)

- **Rótulo:** `enhancement`, `feature`, `frontend`
- **Prioridade:** Alta
- **Estimativa:** 5 story points

### 📝 Descrição
Implementar um painel interativo de rastreamento de pedidos que permita ao cliente acompanhar o status em tempo real após a finalização do checkout.

### 🎯 Critérios de Aceite
1. Após a confirmação do pedido, o modal de recibo exibe uma linha do tempo com 4 etapas:
   - `1. Pedido Recebido na Cozinha`
   - `2. Na Chapa / Pit Smoker (Preparando)`
   - `3. Embalando & Conferência`
   - `4. Saiu para Entrega / Pronto para Retirada`
2. Simulação de avanço de status em intervalos de tempo configuráveis ou interativos para demonstração.
3. Botão para reabrir o rastreador a partir da sacola ou cabeçalho enquanto o pedido estiver ativo.

---

## Issue #102: Sistema de Favoritos e Lista de Desejos (Wishlist)

- **Rótulo:** `feature`, `state-management`, `ux`
- **Prioridade:** Média
- **Estimativa:** 3 story points

### 📝 Descrição
Permitir que os usuários marquem hambúrgueres e acompanhamentos favoritos através de um ícone de coração nos cards do cardápio, com persistência no navegador.

### 🎯 Critérios de Aceite
1. Ícone de favorito em cada card de produto que alterna estado visual com animação fluida (Framer Motion).
2. Seção ou filtro rápido no cardápio ("Favoritos") para exibir apenas os itens salvos.
3. Persistência automática no `localStorage` para manter os favoritos mesmo após atualizar a página.

---

## Issue #103: Seção de Localização com Status de Abertura em Tempo Real

- **Rótulo:** `feature`, `ui`
- **Prioridade:** Média
- **Estimativa:** 2 story points

### 📝 Descrição
Criar um componente de localização interativo destacando a unidade física na Rua dos Pinheiros, indicando automaticamente se a chapa está aberta ou fechada com base no horário de funcionamento.

### 🎯 Critérios de Aceite
1. Indicador visual dinâmico (ponto verde pulsante para "Chapa Acesa Agora" ou cinza para "Cozinha Fechada").
2. Exibição detalhada dos horários por dia da semana (terça a domingo).
3. Link de integração direta com aplicativos de mapa (Google Maps / Waze).

---

## Issue #104: Sistema de Avaliações Interativas com Envio de Depoimento

- **Rótulo:** `feature`, `interactive`
- **Prioridade:** Baixa
- **Estimativa:** 3 story points

### 📝 Descrição
Permitir que novos clientes enviem suas próprias avaliações e notas com estrelas diretamente na seção de depoimentos da landing page.

### 🎯 Critérios de Aceite
1. Botão "Deixar sua Avaliação" que abre um modal com formulário (Nome, Nota de 1 a 5 estrelas e Comentário).
2. Validação de campos obrigatórios e exibição imediata do novo depoimento na lista de avaliações da sessão.
