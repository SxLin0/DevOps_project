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

## Suggested Git flow
- main: stable release
- dev: integration branch
- feature/*: short-lived feature branches
