# 📋 Backlog de Issues — Brasa Pura

Este documento contém o planejamento oficial de **GitHub Issues** para o projeto **Brasa Pura**, categorizadas rigorosamente em **Nova Função (Feature)**, **Melhoria (Enhancement)** e **Correção (Bugfix)**.

---

## 🟢 Novas Funções (Features)

### [Feature #01] Rastreamento Interativo do Pedido com Linha do Tempo Animada
- **Categoria:** 🟢 Nova Função
- **Descrição:** Criar um modal de acompanhamento pós-checkout com uma linha do tempo visual em tempo real (ex: `1. Pedido Recebido` ➔ `2. Na Chapa / Pit Smoker` ➔ `3. Embalando` ➔ `4. Saiu para Entrega`).
- **Critérios de Aceite:**
  - O modal é aberto automaticamente após a confirmação do pedido.
  - Exibe etapas com ícones e status visual atualizado.
  - Permite fechar e reabrir a qualquer momento a partir da sacola.

### [Feature #02] Sistema de Favoritos e "Meus Favoritos"
- **Categoria:** 🟢 Nova Função
- **Descrição:** Adicionar um botão de ícone de coração em cada card do cardápio para salvar itens favoritos no `localStorage`. Criar uma aba ou filtro rápido "Meus Favoritos".
- **Critérios de Aceite:**
  - Ícone de coração alterna estado preenchido/vazio ao clicar.
  - Filtro "Favoritos" exibe apenas os itens salvos pelo usuário.
  - Persistência garantida entre sessões via `localStorage`.

### [Feature #03] Seção de Localização com Status da Loja em Tempo Real
- **Categoria:** 🟢 Nova Função
- **Descrição:** Implementar um card de localização refinado para a unidade da Rua dos Pinheiros, indicando automaticamente se a chapa está aberta ou fechada com base no horário de funcionamento oficial (terça a domingo).
- **Critérios de Aceite:**
  - Indicador visual verde (aberto) ou cinza (fechado) baseado no relógio do sistema.
  - Informações de endereço e contato integradas com link direto para mapas.

---

## 🟡 Melhorias (Enhancements)

### [Enhancement #04] Refinamento Visual e Micro-interações nos Cards do Cardápio
- **Categoria:** 🟡 Melhoria
- **Descrição:** Elevar o design dos cards de produtos com bordas em gradiente sutil no hover (`hover:border-brand-amber/60`), efeito de profundidade com sombras âmbar difusas e animações suaves na abertura do modal de customização.
- **Critérios de Aceite:**
  - Transições suaves em 150-200ms com curva de aceleração padrão.
  - Contraste WCAG AA garantido em todos os estados de hover.

### [Enhancement #05] Alternância de Visualização: Grid vs. Lista Compacta
- **Categoria:** 🟡 Melhoria
- **Descrição:** Adicionar um controle flutuante no topo do cardápio permitindo que o usuário alterne entre a visualização padrão em grade de fotos e uma lista compacta otimizada para leitura rápida de preços e ingredientes.
- **Critérios de Aceite:**
  - Botões de alternância responsivos no cabeçalho da seção de cardápio.
  - Layout em lista preserva todas as ações de adicionar e customizar.

### [Enhancement #06] Skeleton Loaders para Transições de Imagens e Conteúdo
- **Categoria:** 🟡 Melhoria
- **Descrição:** Implementar efeitos de esqueleto (`animate-pulse` com gradientes escuros refinados) enquanto as imagens dos burgers carregam.
- **Critérios de Aceite:**
  - Substituição visual elegante do espaço de imagem antes do carregamento completo.

---

## 🔴 Correções (Bugfixes)

### [Bugfix #07] Resiliência Robusta para Falhas de Rede em Imagens de Alta Resolução
- **Categoria:** 🔴 Correção
- **Descrição:** Aprimorar o componente `MenuImage` para exibir um placeholder estilizado com o ícone do produto em caso de lentidão ou falha no carregamento de imagens externas.
- **Critérios de Aceite:**
  - Evento `onError` captura falhas e exibe fallback sem quebrar o layout.

### [Bugfix #08] Ajuste de Overflow e Layout Responsivo para Smartphones Compactos (<360px)
- **Categoria:** 🔴 Correção
- **Descrição:** Otimizar o espaçamento interno do drawer da sacola (`BagDrawer`) e dos botões do topo em telas menores (como iPhone SE antigo ou similares) para evitar qualquer corte horizontal.
- **Critérios de Aceite:**
  - Zero overflow horizontal em viewports de 320px de largura.
