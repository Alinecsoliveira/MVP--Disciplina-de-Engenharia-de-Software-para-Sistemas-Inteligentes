# Previsão de Churn de Clientes Bancários

**Trabalho de Conclusão de Disciplina (MVP)**  
*Sprint: Qualidade de Software, Segurança e Sistemas Inteligentes — PUC-Rio*

---

## 1. Definição do Problema

Modelagem supervisionada para prever a evasão (*churn*) de clientes de uma instituição financeira. 

### O Dataset e Mapeamento de Classes
A tarefa consiste em uma **classificação binária supervisionada**, onde:
*   **Classe 1 (Exited = 1):** O cliente abandonou o banco (Churn).
*   **Classe 0 (Exited = 0):** O cliente permaneceu ativo no banco.

O modelo utiliza informações cadastrais e financeiras do cliente (como score de crédito, balanço da conta, quantidade de produtos contratados, salário estimado, atividade e localização geográfica) coletadas de forma consolidada.

### Privacidade e Boas Práticas (LGPD)
Em conformidade com a LGPD (*Lei Geral de Proteção de Dados*) e os princípios de *Privacy by Design*, dados pessoais identificáveis (PII) — como o ID do cliente (`CustomerId`) e o sobrenome (`Surname`) — foram removidos logo no início do pré-processamento, garantindo que o modelo aprenda apenas padrões de comportamento financeiro sem expor a identidade dos titulares.

---

## Roteiro Metodológico

Para garantir rigor científico e cumprir todos os requisitos práticos exigidos, este projeto está estruturado nas seguintes etapas:

1.  **Carga dos Dados:** Download do dataset a partir de um repositório público estável do GitHub.
2.  **Pré-processamento dos Dados:** Codificação de variáveis categóricas (*One-Hot Encoding*) e remoção de atributos não preditivos.
3.  **Partição dos Dados (Holdout):** Separação estratificada entre conjuntos de treino (80%) e teste (20%) para garantir a representatividade das classes.
4.  **Criação dos Pipelines de Modelagem:** Avaliação de múltiplos algoritmos de classificação combinados com transformadores de dados:
    *   **Modelos:** KNN, Árvore de Decisão (CART), Naive Bayes (GaussianNB) e SVM.
    *   **Transformações de Escala:** Dados originais, dados padronizados (`StandardScaler`) e dados normalizados (`MinMaxScaler`).
5.  **Validação Cruzada (Cross-Validation):** Avaliação de performance robusta baseada em 10 dobras estratificadas (`StratifiedKFold`).



## Resumo do Fluxo

*   **Dados:** 10.000 registros reais de clientes contendo informações cadastrais, comportamentais e financeiras. O status final do cliente (`Exited`) é a "resposta certa" que o modelo aprende a prever.
*   **Exploração e Pré-processamento:** Remover identificadores sensíveis (PII) para garantir a privacidade (LGPD) e codificar dados categóricos textuais (como gênero e localização geográfica) em formato numérico.
*   **Separação:** Separar estrategicamente 20% das contas de clientes (o conjunto de teste/holdout) sem mostrar aos modelos. Elas simulam novos clientes reais e só são usadas para a entrega.
*   **Comparação de Modelos:** Testar quatro algoritmos clássicos de aprendizado (KNN, Árvore de Decisão, Naive Bayes e SVM) sob diferentes formatos de escala dos dados através de validação cruzada para eleger os concorrentes mais promissores.
*   **Otimização:** Refinar as configurações internas e as métricas de proximidade dos algoritmos pré-selecionados buscando a máxima acurácia preditiva.
*   **Finalização e Exportação:** Treinar a melhor configuração do KNN com todo o conjunto de dados para máxima generalização e salvar os arquivos físicos (.pkl) prontos para a aplicação usar.
*   **Simulação:** Validar a aplicação do modelo final simulando a entrada de dados de novos clientes fictícios em ambiente de produção.

Ao final, o modelo recebe as **11 variáveis tratadas** de um cliente bancário e devolve a previsão de risco de evasão (0 para estabilidade e 1 para propensão a deixar o banco).
6.  **Otimização de Hiperparâmetros:** Ajuste dos parâmetros do modelo selecionado através de busca exaustiva em grade (`GridSearchCV`).
7.  **Finalização e Exportação:** Treinamento do modelo final com 100% dos dados, serialização de artefatos (`joblib`) e geração de dados de holdout para simulações.
8.  **Simulação com Dados Não Vistos:** Teste de inferência em tempo de produção simulando novos registros de clientes.
