# 🛡️ Esteira de Qualidade, Governança e Arquitetura — Brasa Pura

Este documento define o pipeline de qualidade, observabilidade, segurança e diretrizes arquiteturais obrigatórias para o ciclo de vida do projeto **Brasa Pura**.

---

## 1. Observabilidade & Monitoramento
- **Sentry Error Tracking**: Monitoramento de exceções em tempo de execução no frontend e relatórios de falhas de rede.
- **OpenTelemetry & Datadog APM**: Rastreamento de transações de pedidos, latência de requisições e métricas de desempenho de UI.

---

## 2. Qualidade e Lint de Código
- **TypeScript Strict Mode**: Verificação estática de tipos (`tsc --noEmit`).
- **Biome / ESLint**: Padronização de estilo de código, detecção de variáveis não utilizadas e complexidade ciclomática.
- **Commitlint & Conventional Commits**: Padrão obrigatório para mensagens de commit (ex: `feat: add dish customization modal`, `fix: resolve mobile overflow`).
- **Knip**: Varredura contínua de arquivos, dependências e exportações mortas ou não utilizadas.

---

## 3. Testes Automatizados & Cobertura
- **Testes Unitários & Integração**: Vitest / React Testing Library para componentes e fluxos de estado da sacola e carrinho.
- **Testes End-to-End (E2E)**: Playwright para automação de cenários completos (navegação pelo cardápio, customização, checkout e geração de pedido).
- **Codecov**: Relatórios automatizados de cobertura de código em cada Pull Request.

---

## 4. Segurança e Operação
- **Rate Limiting**: Proteção em rotas de API contra ataques de força bruta e spam de pedidos.
- **Performance Budget**: Limites rígidos de tamanho de bundle e carregamento inicial ($\le 2.5\text{s}$ TTI).
- **Termos de Uso e Política de Privacidade**: Documentação jurídica integrada nos modais e rodapé da aplicação.

---

## 5. Diretrizes Arquiteturais
- **Sem Overengineering**: Manter a simplicidade robusta, utilizando ferramentas nativas do React e Tailwind sem camadas de abstração desnecessárias.
- **Componentização Modular**: Divisão clara de responsabilidades em `src/components/` (Navbar, Hero, Menu, Drawer, Modals).
- **Princípio DRY com Critério**: Evitar repetição de código sem cair na armadilha de abstrações prematuras.
- **Reutilização de Componentes**: Aproveitar componentes existentes (como `MenuImage`, botões estilizados, modais) antes de criar novos elementos.
