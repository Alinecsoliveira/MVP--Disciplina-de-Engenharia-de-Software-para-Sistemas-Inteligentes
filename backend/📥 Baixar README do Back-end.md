# Back-end | Serviço de Predição com Machine Learning

## Sobre esta parte do projeto

Este diretório contém a parte da aplicação responsável por receber solicitações, preparar os dados enviados pela interface, executar um modelo de classificação previamente treinado e devolver o resultado ao usuário. O back-end funciona como uma API: ele não apresenta uma tela própria, mas fornece os recursos que o front-end utiliza.

O projeto foi desenvolvido para fins de estudo e demonstração de integração entre desenvolvimento web e aprendizado de máquina. O modelo é carregado localmente no servidor, sem necessidade de consultar o ambiente onde foi treinado a cada previsão.

## O que você precisa antes de começar

- Ter o código do repositório disponível no computador, por clonagem ou download.
- Ter Python instalado e acessível pelo terminal.
- Utilizar um editor, como o Visual Studio Code, para abrir a pasta do projeto.
- Ter os arquivos do modelo treinado e do pré-processador no local esperado pelo código.
- Ter acesso à internet na primeira instalação das dependências.

> **Atenção:** baixar apenas o código não é suficiente quando os arquivos do modelo não estão incluídos no repositório. Nesse caso, obtenha os artefatos com quem mantém o projeto. Nunca carregue modelos serializados de fontes desconhecidas.

## 1. Obtenha e abra o projeto

No GitHub, use **Code > Download ZIP** e extraia o conteúdo, ou copie o endereço do repositório e faça uma clonagem com Git. Abra a pasta extraída ou clonada no VS Code. No painel de arquivos, localize a pasta `backend`.

Abra um terminal integrado pelo menu **Terminal > New Terminal**. Confira em qual pasta o terminal está aberto. Se estiver na raiz do projeto, entre na pasta do serviço:

```powershell
cd backend
```

Os comandos seguintes devem ser executados nessa pasta. Se o terminal já estiver em `backend`, não repita o comando.

## 2. Prepare um ambiente Python

É recomendado criar um ambiente virtual para manter as bibliotecas do projeto separadas das demais instalações do computador.

No Windows/PowerShell:

```powershell
py -m venv .venv
```

Para instalar os pacotes usando diretamente o Python desse ambiente, sem precisar ativá-lo:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Se `requirements.txt` não estiver presente ou estiver incompleto, consulte as importações de `app.py` e instale as dependências necessárias. Nesta implementação, são usadas bibliotecas como Flask, Flask-CORS, NumPy, scikit-learn e joblib. O PyTest é utilizado para testes.

Em outros sistemas operacionais, o ambiente costuma disponibilizar o executável em `.venv/bin/python`. Se `py` não funcionar no Windows, verifique a instalação do Python e a configuração do terminal antes de prosseguir.

## 3. Verifique os arquivos necessários

A pasta do back-end deve conter, conforme a organização adotada no projeto:

```text
backend/
├── app.py
├── requirements.txt
├── modelo_knn_final.pkl
├── scaler_knn_final.pkl
├── tests/                 (quando os testes estiverem incluídos)
│   └── test_modelo.py
└── data/                  (quando a base de avaliação estiver incluída)
    └── dados_teste.csv
```

O arquivo da aplicação inicia o servidor e disponibiliza a rota de predição. Os arquivos `.pkl` armazenam o classificador e o transformador utilizado na preparação das entradas. Eles devem ser compatíveis entre si e com as versões das bibliotecas instaladas.

O diretório de testes é separado do código de execução. Seus arquivos são necessários apenas quando se deseja executar a verificação automatizada do modelo.

## 4. Inicie o servidor

Com o terminal posicionado em `backend`, execute:

```powershell
.\.venv\Scripts\python.exe app.py
```

Caso não esteja usando ambiente virtual, o comando poderá ser `py app.py` no Windows.

O terminal deve informar o endereço local em que o servidor está disponível. Na configuração usada neste projeto, a aplicação atende na porta `5000`. Mantenha o terminal aberto durante o uso da interface. Para encerrar, pressione `Ctrl+C`.

É possível abrir o endereço inicial da API no navegador para conferir se o servidor responde. Essa página de verificação não é o formulário da aplicação: a interface fica no diretório `frontend`.

## 5. Como a API participa da aplicação

Quando o usuário solicita uma classificação no formulário, o navegador envia os valores informados ao back-end por uma requisição HTTP. O servidor recebe esses dados, organiza as variáveis na sequência esperada pelo modelo, aplica o pré-processamento salvo e executa a predição.

A resposta retorna ao navegador em formato JSON, contendo a classe numérica e uma descrição legível. Nesta aplicação, a classe `0` representa previsão de permanência e a classe `1` representa previsão de churn. A interpretação é uma previsão estatística, não uma confirmação sobre o comportamento de uma pessoa.

O endereço usado pelo front-end precisa apontar para o servidor que está em execução. Se a porta ou o endereço forem alterados, a configuração de comunicação da interface também deverá ser ajustada.

## 6. Execute os testes automatizados, quando disponíveis

Os testes foram planejados para verificar se uma versão do modelo mantém qualidade mínima antes de ser utilizada. Eles analisam métricas de classificação e compatibilidade das entradas e saídas.

Instale o PyTest no mesmo ambiente, caso necessário:

```powershell
.\.venv\Scripts\python.exe -m pip install pytest
```

Execute a suíte a partir de `backend`:

```powershell
.\.venv\Scripts\python.exe -m pytest tests/test_modelo.py -v -s
```

A execução poderá terminar com testes aprovados ou reprovados. Uma reprovação significa que algum requisito definido não foi atendido ou que houve problema na preparação do ambiente. Leia a mensagem apresentada no terminal antes de substituir ou publicar um modelo.

Para que os indicadores de desempenho sejam confiáveis, a base de avaliação precisa conter registros com resultados conhecidos que não tenham sido utilizados para ajustar o modelo e o transformador. Os limites adotados no exercício devem ser documentados e revisados conforme a finalidade do sistema.

## 7. Dificuldades frequentes

**O comando Python não é reconhecido.** Verifique a instalação, teste `py --version` no Windows e reabra o terminal após eventuais ajustes.

**Uma biblioteca não foi encontrada.** Confirme que as dependências foram instaladas no mesmo ambiente usado para iniciar `app.py`.

**O servidor não encontra os arquivos do modelo.** Confira se os arquivos estão presentes, se os nomes correspondem aos usados no código e se o terminal está na pasta correta.

**A interface não consegue se comunicar com a API.** Verifique se o servidor continua aberto, se o endereço e a porta estão corretos e se a política de CORS permite a origem do front-end.

**O modelo não consegue fazer a predição.** Confira a quantidade e a ordem das variáveis recebidas, os tipos dos valores e a compatibilidade entre o classificador e o pré-processador.

## 8. Segurança, privacidade e limitações

Esta implementação foi concebida para aprendizagem e execução local. O uso com informações reais exigiria cuidados adicionais, como validação rigorosa das entradas no servidor, controle de acesso, comunicação HTTPS, restrição de origens permitidas, tratamento seguro de erros e proteção dos artefatos.

Não utilize o modo de depuração do Flask em uma publicação acessível ao público. Evite armazenar dados pessoais sem necessidade. A retirada de identificadores diretos do conjunto de treinamento reduz exposição, mas não garante anonimização completa.

## Próximo passo

Com o back-end funcionando, consulte o `README.md` da pasta `frontend` para abrir a interface e realizar uma predição de ponta a ponta.
