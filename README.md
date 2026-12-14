# IoC in Practice

![Node.js](https://img.shields.io/badge/Node.js-24-5FA04E?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-5-000000?logo=fastify&logoColor=white)
![DynamoDB](https://img.shields.io/badge/DynamoDB-4053D6?logo=amazondynamodb&logoColor=white)
![SQS](https://img.shields.io/badge/Amazon-SQS-FF4F00?logo=amazonsqs&logoColor=white)
![SES](https://img.shields.io/badge/Amazon-SES-DD344C?logo=amazonsimpleemailservice&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1?logo=zod&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-11-F69220?logo=pnpm&logoColor=white)

API de pedidos para estudar **Inversion of Control**, **Dependency Injection** e **Dependency Inversion**. Começa propositalmente acoplada e é refatorada até um container de injeção de dependência feito à mão, com decorators.

## Stack

| Camada    | Tecnologia                                |
| --------- | ----------------------------------------- |
| Runtime   | Node.js 24, TypeScript 7 e `oxnode`       |
| API       | Fastify 5 e Zod 4                         |
| AWS       | DynamoDB, SQS e SES (SDK v3)              |
| Injeção   | Container próprio com `reflect-metadata`  |
| Qualidade | Biome, Husky, lint-staged e commitlint    |

## Arquitetura

```mermaid
flowchart TB
    Client([Cliente]) -->|POST /orders| UseCase(PlaceOrderUseCase)

    subgraph domain["Domain · contratos"]
        IRepo(IOrdersRepository)
        IQueue(IQueueGateway)
        IEmail(IEmailGateway)
    end

    subgraph infra["Infra · implementações"]
        Repo(DynamoOrdersRepository)
        Queue(SQSGateway)
        Email(SESGateway)
    end

    UseCase --> IRepo & IQueue & IEmail

    IRepo -.- Repo
    IQueue -.- Queue
    IEmail -.- Email

    Repo --> DynamoDB[(DynamoDB)]
    Queue --> SQS([SQS])
    Email --> SES([SES])

    style domain fill:none,stroke:#888,stroke-width:3px,stroke-dasharray:8 4,color:#3b82f6
    style infra fill:none,stroke:#888,stroke-width:3px,stroke-dasharray:8 4,color:#3b82f6
```

O caso de uso conhece apenas os contratos, e o container injeta as implementações.

## Evolução

Cada etapa é um commit, identificado pelo escopo:

| Escopo                 | O que muda                                             |
| ---------------------- | ------------------------------------------------------ |
| `init`                 | Um único caso de uso faz tudo                          |
| `srp`                  | Cada responsabilidade ganha seu módulo                 |
| `dependency-injection` | As dependências chegam pelo construtor                 |
| `dip`                  | O caso de uso depende apenas de contratos do `domain`  |
| `factory`              | A montagem das dependências vai para factories         |
| `decorators`           | As factories dão lugar a um container                  |

## Como rodar

Você precisa de Node.js 24+, pnpm 11.5+ e credenciais AWS. Na mesma região: uma tabela DynamoDB (partition key `id`, String), uma fila SQS e um remetente verificado no SES (em sandbox, o destinatário também).

Crie o `.env`:

```env
REGION=us-east-1
ORDERS_TABLE=orders_table
QUEUE_URL=https://sqs.us-east-1.amazonaws.com/<account-id>/<nome-da-fila>
```

Troque o remetente em `src/application/use-cases/place-order.ts` e o destinatário em `src/infra/http/routes/place-order.ts`. Depois:

```bash
pnpm install
pnpm dev
curl -X POST http://localhost:3000/orders   # no PowerShell, use curl.exe
```

---

Projeto do curso do JStack. Referência: [jstack-edu/live059](https://github.com/jstack-edu/live059).
