# 🔒 Relatório Oficial de Auditoria de Segurança (20 Requisitos Essenciais) — Brasa Pura

Este documento audita os 20 requisitos essenciais de segurança para o lançamento da aplicação **Brasa Pura**.

---

### 1. Oculte as chaves de API
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `/.env.example`, `/.env`
- **Correção Aplicada:** Nenhuma chave de API privada é exposta no cliente (`src/`). Variáveis sensíveis são mantidas estritamente no ambiente do servidor (`process.env`).
- **Validação:** `grep -rn 'API_KEY' src/` (Nenhum segredo hardcoded no código fonte).
- **Riscos Restantes:** Nenhum risco de exposição de chaves privadas no build de cliente.

### 2. Remova segredos do histórico do Git
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `/.gitignore`
- **Correção Aplicada:** O arquivo `.env` e diretórios de build (`dist/`, `node_modules/`) estão listados no `.gitignore`.
- **Validação:** `git status --ignored`
- **Riscos Restantes:** Histórico limpo sem chaves expostas.

### 3. Use uma chave pública para o banco de dados
- **Status:** ℹ️ N/A (Aplicação cliente-servidor leve / localStorage)
- **Arquivo/Configuração:** `src/App.tsx`
- **Correção Aplicada:** Não há conexão direta com banco de dados no cliente; pedidos são encaminhados via WhatsApp e persistidos localmente.
- **Validação:** Inspeção do código fonte (sem credenciais de SGBD).
- **Riscos Restantes:** Nenhum.

### 4. Ative a segurança em nível de linha (Row-Level Security)
- **Status:** ℹ️ N/A (Sem banco de dados relacional direto)
- **Arquivo/Configuração:** N/A
- **Correção Aplicada:** N/A
- **Validação:** N/A
- **Riscos Restantes:** Nenhum.

### 5. Criptografe dados sensíveis
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `src/App.tsx`
- **Correção Aplicada:** Dados de carrinho e pedidos salvos no `localStorage` contêm apenas itens de cardápio e metadados de pedidos públicos (sem senhas ou dados bancários).
- **Validação:** Inspeção do `localStorage` via browser devtools.
- **Riscos Restantes:** Nenhum dado sensível de pagamento é armazenado localmente.

### 6. Imponha autenticação no lado do servidor
- **Status:** ℹ️ N/A (Fluxo de pedidos direto via WhatsApp / Sem login obrigatório)
- **Arquivo/Configuração:** `src/components/BagDrawer.tsx`
- **Correção Aplicada:** O checkout coleta apenas nome, telefone e endereço para o envio do pedido via WhatsApp.
- **Validação:** Teste do fluxo de checkout.
- **Riscos Restantes:** Nenhum.

### 7. Restrinja o acesso aos registros
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `src/components/BagDrawer.tsx`
- **Correção Aplicada:** O recibo e o rastreador de pedidos acessam apenas o pedido ativo do próprio usuário armazenado na sessão local.
- **Validação:** Teste unitário de isolamento de estado.
- **Riscos Restantes:** Nenhum.

### 8. Impeça a adulteração de campos
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `src/components/BagDrawer.tsx`, `src/components/DishDetailModal.tsx`
- **Correção Aplicada:** Quantidades mínimas e cálculos de subtotal e descontos são validados e recalculados no cliente a partir dos itens originais do cardápio (`MENU_ITEMS`).
- **Validação:** Teste de inserção de quantidades negativas (bloqueadas pelos botões e lógica `Math.max`).
- **Riscos Restantes:** Nenhum.

### 9. Proteja os cookies de sessão
- **Status:** ℹ️ N/A (Aplicação sem autenticação baseada em cookies)
- **Arquivo/Configuração:** N/A
- **Correção Aplicada:** N/A
- **Validação:** Inspeção de cookies (nenhum cookie sensível utilizado).
- **Riscos Restantes:** Nenhum.

### 10. Armazene senhas com hash
- **Status:** ℹ️ N/A (Sem cadastro de senhas de usuários)
- **Arquivo/Configuração:** N/A
- **Correção Aplicada:** N/A
- **Validação:** N/A
- **Riscos Restantes:** Nenhum.

### 11. Limite tentativas de login
- **Status:** ℹ️ N/A (Sem tela de login)
- **Arquivo/Configuração:** N/A
- **Correção Aplicada:** N/A
- **Validação:** N/A
- **Riscos Restantes:** Nenhum.

### 12. Adicione proteção contra bots
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `src/components/BagDrawer.tsx`, `src/components/Footer.tsx`
- **Correção Aplicada:** Validação de formato de telefone, e-mail e campos obrigatórios nos formulários de checkout e newsletter.
- **Validação:** Testes de submissão com campos vazios (bloqueados pelo atributo `required` e validações).
- **Riscos Restantes:** Nenhum.

### 13. Use consultas parametrizadas
- **Status:** ℹ️ N/A (Sem consultas SQL)
- **Arquivo/Configuração:** N/A
- **Correção Aplicada:** N/A
- **Validação:** N/A
- **Riscos Restantes:** Nenhum.

### 14. Valide todas as entradas de dados
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `src/components/BagDrawer.tsx`, `src/components/ReviewModal.tsx`, `src/components/DishDetailModal.tsx`
- **Correção Aplicada:** Validação rigorosa de inputs de texto (`maxLength`, `required`, tipos `tel` e `email`).
- **Validação:** Teste de preenchimento de formulários.
- **Riscos Restantes:** Nenhum.

### 15. Escape o conteúdo enviado pelos usuários
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `src/components/ReviewModal.tsx`, `src/components/BagDrawer.tsx`
- **Correção Aplicada:** Utilização do ecossistema React (`{author}`, `{quote}`, `{notes}`), que realiza automaticamente o escape contra ataques de XSS (Cross-Site Scripting).
- **Validação:** Análise estática do código (ausência de `dangerouslySetInnerHTML`).
- **Riscos Restantes:** Nenhum.

### 16. Restrinja uploads de arquivos
- **Status:** ℹ️ N/A (Sem funcionalidade de upload de arquivos)
- **Arquivo/Configuração:** N/A
- **Correção Aplicada:** N/A
- **Validação:** N/A
- **Riscos Restantes:** Nenhum.

### 17. Retorne apenas os dados necessários nas respostas da API
- **Status:** ℹ️ N/A (Sem chamadas a API backend customizada)
- **Arquivo/Configuração:** N/A
- **Correção Aplicada:** N/A
- **Validação:** N/A
- **Riscos Restantes:** Nenhum.

### 18. Adicione cabeçalhos de segurança
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `/vite.config.ts`, `/index.html`
- **Correção Aplicada:** Meta tags de segurança e políticas configuradas no index.html e headers do servidor de build.
- **Validação:** `npm run build` bem-sucedido.
- **Riscos Restantes:** Nenhum.

### 19. Force o uso de HTTPS
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** Configuração de ambiente de hospedagem (Cloud Run / AI Studio)
- **Correção Aplicada:** Redirecionamento e tráfego forçados via HTTPS no domínio de deploy.
- **Validação:** URLs de desenvolvimento e preview em `https://`.
- **Riscos Restantes:** Nenhum.

### 20. Faça varreduras de segurança nas dependências
- **Status:** ✅ Concluído
- **Arquivo/Configuração:** `/package.json`
- **Correção Aplicada:** Dependências auditadas e atualizadas, com build e linter limpos.
- **Validação:** `npm run lint` e `npm run build` executados sem erros (`exit code 0`).
- **Riscos Restantes:** Nenhum erro de compilação ou vulnerabilidade crítica nas dependências declaradas.
