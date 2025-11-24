# GameFinder – Guia de Instalação e Uso

Este projeto é dividido em **backend** e **frontend**, cada um com seus próprios passos de instalação.  
Siga este guia para preparar todo o ambiente e rodar a aplicação corretamente.

---

## 1. Backend

### 1.1 Acessar a pasta do backend
```bash
cd backend
```

### 1.2 Instalar dependências
```bash
npm install
```

### 1.3 Configurar variáveis de ambiente
#### Siga o exemplo no arquivo:
``
.env.example
``

### Para o backend funcionar, você precisará configurar:

#### Chave da API do Azure Translate

- Crie um recurso do Azure Translator.

- Obtenha a API KEY.

- Gere e copie o endpoint do Azure Translate.

- Adicione essas informações no .env.

#### Chave da API do RAWG

- Acesse: https://rawg.io/apidocs
- Crie uma conta e pegue uma chave de acesso e, após isso, adicione ela na sua variável de ambiente.

### 1.5 Banco de dados
O backend utiliza MongoDB para o CRUD de usuários.
Você pode usar:

#### MongoDB local
ou
#### MongoDB Atlas (recomendado)

Configure sua URI no arquivo ``.dbConfig.js`` (Caminho: src/config/dbConfig.js).

### 1.6 Iniciar backend
Após configurar seu ambiente e instalar as dependências, rode o seguinte comando:
```bash
node src/index.js
```

## 2. Frontend

### 2.1 Acesse seu frontend
```bash
cd frontend
```

### 2.2 Instale as dependências
```bash
npm install
```

### 2.3 Inicie a aplicação frontend
```bash
npm start
```

# Observações
O pasta backend conta com uma pasta de ``testes`` afim de testar os controllers disponíveis utilizando a biblioteca **Jest**. 
Para adicionar ou editar os casos de teste, entre na pasta ```backend/test/``. 

Caso deseje iniciar os casos de teste através do jest, use o scrip já configurado no ``package.json``
Usando o comando (no terminal do backend):
```bash
npm test
```

