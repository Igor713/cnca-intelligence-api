# 📝 Correção Inteligente de Provas - API

Uma aplicação de inteligência para correção automática e análise de competências em provas escritas, desenvolvida com arquitetura modular, integração com LLMs para extração de dados e infraestrutura containerizada.

---

## 🚀 Sobre o Projeto

A **Correção Inteligente de Provas API** resolve o desafio de processar avaliações textuais complexas. Utilizando o poder do NestJS e integração com Inteligência Artificial (OpenAI), o sistema processa imagens de provas e redações, extraindo dados estruturados pertinentes à situação de correção, avaliação de competências do aluno (como registro formal, coerência, tipologia textual, coesão), identificando dificuldades e sugerindo intervenções pedagógicas.

### 🛠 Tecnologias e Ferramentas

- **Framework:** [NestJS](https://nestjs.com/) (Arquitetura modular)
- **Banco de Dados:** [PostgreSQL](https://www.postgresql.org/) (Persistência e agregações performáticas)
- **ORM:** [TypeORM](https://typeorm.io/) (QueryBuilder para métricas e persistência dos dados)
- **IA/LLM:** [OpenAI API](https://openai.com/) (Extração e análise de provas via Visão/LLM)
- **Containerização:** [Docker](https://www.docker.com/) & Docker Compose
- **Testes:** [Jest](https://jestjs.io/) (Unitários e Integração)

---

## 🏗️ Arquitetura e Decisões Técnicas

O projeto foi estruturado focando em **escalabilidade** e **baixo acoplamento**:

- **Camada de Abstração de LLM:** Criamos uma interface para o provedor de IA. Isso permite alternar entre o `mock` (para testes e economia de tokens) e a implementação oficial (ex: OpenAI) sem alterar a regra de negócio central.
- **Processamento de Imagens:** Validação na entrada para garantir que apenas imagens pertinentes (PNG, JPEG) sejam processadas utilizando o `FileInterceptor`.
- **Modularidade:** Divisão clara entre `Controller` (Entrada), `Service` (Regra de Negócio) e `Entity` (Persistência).
- **PostgreSQL:** O banco relacional agora abriga os dados de competências e análises de provas de forma performática.

---

## 📦 Como Executar

### 1. Configuração de Ambiente

O projeto utiliza variáveis de ambiente para gerenciar configurações e provedores.

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/cnca-intelligence-api.git
cd cnca-intelligence-api

# Crie o arquivo .env a partir do exemplo
cp .env.example .env

# Configure suas credenciais no arquivo .env (Verifique se o banco aponta para a porta 5432)
# Exemplo: OPENAI_API_KEY=sua_chave_da_api

# Iniciar ambiente
docker compose up --build -d

# Após subir o ambiente, a API estará disponível em:
http://localhost:3000

# Parar containers ou derrubar os dados do banco
docker compose down -v
```

### 2. Exemplos de Requisições

#### Enviar prova para avaliação (Upload de imagem)
Endpoint responsável por processar a imagem por meio da IA e extrair os dados.

```bash
curl -X POST http://localhost:3000/exam/upload \
  -F "file=@/caminho/para/imagem_prova.png"
```

**Resposta de Sucesso (201)**
```json
{
  "id": 1,
  "situacao_correcao": "CORRIGIDA",
  "descricao_situacao": "Os critérios foram atendidos na maior parte do texto...",
  "competencias": {
    "registro_formal": {
      "nivel": "Bom",
      "justificativa": "Apresentou bom vocabulário..."
    },
    // Demais competências...
  },
  "dificuldades_identificadas": ["Uso da vírgula", "Conectivos lógicos"],
  "intervencoes_pedagogicas": ["Revisão de concordância verbal", "Exercícios de gramática básica"],
  "createdAt": "2026-04-05T12:00:00Z"
}
```

**Erros Comuns:**
- `400 Bad Request`: "Apenas imagens PNG ou JPEG são permitidas" (caso envie PDF ou outro formato de imagem não validado).
- `500 Internal Server Error`: Falha de comunicação com a IA/LLM ou se a extração falhar.

#### Listar Provas Avaliadas
```bash
curl http://localhost:3000/exam?page=1&limit=5
```
Retorna a listagem padrão ou paginada das análises já processadas e mantidas no repositório do TypeORM.

#### Dashboard (Visão Agregada)
```bash
curl http://localhost:3000/exam/dashboard
```
Retorna a sumarização e as métricas para compor painéis focados nas respostas dos alunos e performance das correções.

---

## 💻 Testes

```bash
# Executar as suítes de testes
npm run test

# Executar com validação de cobertura (Coverage)
npm run test:cov
```
