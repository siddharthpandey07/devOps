# DevSecOps Awareness via CI/CD + Static Code Analysis (Node.js)

### Build Status

![CI](https://github.com/siddharthpandey07/devOps/actions/workflows/ci.yml/badge.svg)
![CodeQL](https://github.com/siddharthpandey07/devOps/actions/workflows/codeql.yml/badge.svg)
![Secret Scan](https://github.com/siddharthpandey07/devOps/actions/workflows/secret-scan.yml/badge.svg)
![Deploy](https://github.com/siddharthpandey07/devOps_project/actions/workflows/deploy.yml/badge.svg)


This repository demonstrates a minimal Node.js API with CI/CD, linting, tests, static code analysis (CodeQL), and secret scanning (Gitleaks + Secretlint pre-commit).

### 🌐 Live Demo

**Application URL:** https://devops-siddharth.onrender.com

**Try it out:**
- Health Check: https://devops-siddharth.onrender.com/health
- API Greeting: https://devops-siddharth.onrender.com/api/hello?name=Siddharth

*(Replace `your-app-url.onrender.com` with your actual Render URL after deployment)*

### Tech
- **Runtime**: Node.js 18+
- **Web**: Express
- **Test**: Jest + Supertest
- **Lint**: ESLint (standard config)
- **Static Analysis**: GitHub CodeQL
- **Secret Scanning**: Gitleaks (CI) and Secretlint (pre-commit)
- **Deployment**: Render

### Getting Started
```bash
npm ci
npm run dev
# open http://localhost:3000/health
```

API:
- `GET /health` → `{ "status": "ok" }`
- `GET /api/hello?name=Alice` → `{ "message": "Hello, Alice!" }`

### Tests
```bash
npm test
```

### Lint
```bash
npm run lint
npm run lint:fix
```

### Secret Scanning
- Pre-commit hook uses **Secretlint** to block commits with exposed secrets:
  - Installed via Husky on `npm install` (`npm run prepare`)
  - Manually run: `npm run secretlint`
- CI runs **Gitleaks** on push/PR and uploads SARIF results to the Security tab.

### CI/CD
- `.github/workflows/ci.yml`: Installs deps, lints, tests, uploads coverage artifact.
- `.github/workflows/codeql.yml`: Runs CodeQL analysis on push/PR and weekly.
- `.github/workflows/secret-scan.yml`: Runs Gitleaks for secret scanning.

### Deployment
The application is automatically deployed to Render on every push to the `main` branch. Render connects to this GitHub repository and redeploys whenever changes are detected.

### Local Pre-commit Setup (Husky)
```bash
npm install
npx husky install
```
If the pre-commit hook doesn't execute, ensure executable permissions:
```bash
git config core.hooksPath .husky
```

### Notes
- CodeQL and SARIF upload features require a GitHub repository. Push this repo to GitHub to see Security findings and badges.
- For secret scanning push protection, consider enabling GitHub Advanced Security features on your repo/org if available.

### License
MIT
