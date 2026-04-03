# DevOps Demo (Spring Boot + Vite React)

## Project structure
- backend/ (Spring Boot)
- frontend/ (Vite React)

## Local development

### Backend
1. Open a terminal at backend/
2. Run:
   - .\mvnw spring-boot:run

Backend runs at http://localhost:8080

### Frontend
1. Open a terminal at frontend/
2. Run:
   - npm install
   - npm run dev

Frontend runs at http://localhost:5173 and proxies /api to backend.

## CI (GitHub Actions)
- Backend: Maven test
- Frontend: Vite build

## CD (GitHub Pages)
- Frontend deploys on push to main
- Published at: https://sxlin0.github.io/DevOps_project/

## Suggested Git flow
- main: stable release
- dev: integration branch
- feature/*: short-lived feature branches

Deployed via GitHub Pages.


**DevOps：**
不同的分支：
    main 代表可发布的稳定版本
    dev 代表日常集成环境，功能先合到这里跑 CI
    只有稳定后才合并到 main，减少把不稳定代码直接发到生产
    feature：从 dev 新建 feature 分支，从 dev 拉的原因是：让所有新功能都基于“最新集成版本”，避免直接在 dev 上多人改互相干扰，也避免把不稳定代码直接放进 dev。