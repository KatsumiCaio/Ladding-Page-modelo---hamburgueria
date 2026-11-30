# 🛠️ Padrão de Trabalho, Issues e Pull Requests — Brasa Pura

Este documento estabelece o fluxo de desenvolvimento obrigatório para o projeto **Brasa Pura**. Qualquer agente de IA ou desenvolvedor humano deve seguir rigorosamente estas diretrizes antes de implementar, revisar ou subir novas alterações.

---

## 1. Categorização de Tarefas (GitHub Issues)

Todas as demandas devem ser abertas como **GitHub Issues** e categorizadas estritamente em um dos três tipos:

1. 🔴 **Correção (Bugfix)**: Resolução de falhas, erros de compilação, quebras de layout ou comportamentos inesperados.
2. 🟡 **Melhoria (Enhancement / Refactoring)**: Otimização de performance, refinamento de UI/UX, acessibilidade ou refatoração de código existente.
3. 🟢 **Nova Função (Feature)**: Adição de novas capacidades, telas, integrações ou fluxos de usuário não existentes na versão anterior.

---

## 2. Padrão de Pull Requests (PRs)

O versionamento e entrega de código ocorrem exclusivamente através de **Pull Requests** direcionados à branch principal (`main` ou `master`).

Em **todo** Pull Request, a descrição deve conter obrigatoriamente a seguinte estrutura em Markdown:

```markdown
### 🔗 Issue Relacionada
- Closes #[Número da Issue] (ex: Fixes #12)

### 📝 O que mudou?
- Resumo claro e objetivo das alterações de código e componentes afetados.

### ✅ Como foi validado?
- Descrição dos testes executados (compilação TypeScript, testes unitários, validação visual no browser).

### ⚠️ Riscos, Limitações e Próximos Passos
- **Riscos:** Possíveis impactos colaterais.
- **Limitações:** O que ficou fora do escopo desta entrega.
- **Próximos Passos:** Melhorias futuras recomendadas.
```

---

## 3. Lista de Issues Iniciais do Projeto

As seguintes Issues já estão estruturadas para o ciclo de vida atual da aplicação:

- **[Nova Função #01]** Implementar painel de acompanhamento de status de pedidos em tempo real (Cozinha → Saiu para Entrega → Entregue).
- **[Melhoria #02]** Adicionar suporte a múltiplos cupons promocionais e cálculo dinâmico de taxa de entrega por raio de CEP.
- **[Correção #03]** Ajustar contraste de cores e foco em elementos interativos em dispositivos móveis de menor resolução.
- **[Nova Função #04]** Integrar histórico de pedidos anteriores no perfil do cliente via armazenamento local persistente avançado.
