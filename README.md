# Minimal Expo + AWS CDK Full-Stack (TypeScript)

This repo contains:

- `infra/`: AWS CDK (API Gateway → Lambda → DynamoDB)
- `mobile/`: Expo React Native app (TypeScript)

## Deploy backend

```bash
cd infra
npm i
npx cdk bootstrap
npx cdk deploy
```

Copy the `ApiUrl` output (exported as `MinimalFsApiUrl`).

## Run mobile app

```bash
cd ../mobile
export API_BASE_URL=https://xxxx.execute-api.<region>.amazonaws.com/prod
npm i
npm run start
```

## Endpoints

- GET `/todos` → `{ items: Todo[] }`
- POST `/todos` body `{ title }` → `Todo`

Notes: Validation via Zod, DynamoDB PAY_PER_REQUEST, permissive CORS for demo.
