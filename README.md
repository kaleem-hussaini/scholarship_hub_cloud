# ScholarHub — Scholarship Management System

A responsive scholarship management website built with HTML, CSS, JavaScript, and Flask, with an automated GitHub Actions workflow that publishes a Docker image to Docker Hub.

## Features

- Dashboard with opportunity and application metrics
- Scholarship directory with search and category/study-level filters
- Scholarship detail views and application creation
- Add custom scholarship opportunities
- Application tracker with Draft, In review, Approved, and Rejected statuses
- Update or remove applications
- Responsive desktop and mobile layout
- Reset demo data

## No persistent storage

This is intentionally a session-only demo. Scholarship records and application changes live in JavaScript memory only. The site does **not** use a database, cookies, localStorage, sessionStorage, or a backend API for user data. Refreshing or closing the page restores the built-in sample data. Flask only serves the page and health endpoint.

## Run locally without Docker

Python 3.10+ recommended.

```bash
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000

## Run with Docker

Build the image:

```bash
docker build -t scholarhub:latest .
```

Run the container:

```bash
docker run --rm -p 8000:8000 scholarhub:latest
```

Open http://localhost:8000

## Automatically publish to Docker Hub from GitHub

This repository includes `.github/workflows/docker-publish.yml`. It builds and pushes the Docker image whenever code is pushed to the `main` branch. You can also start it manually from GitHub Actions using **Run workflow**.

### One-time setup

1. Create a GitHub repository, for example `scholarhub`.
2. Create a Docker Hub account at https://hub.docker.com/.
3. In Docker Hub, create a repository named **scholarhub** (choose Public or Private).
4. In Docker Hub account settings, create a personal access token with **Read & Write** permissions. Copy it now; do not put it in your source code.
5. Push this project to the GitHub repository's `main` branch.
6. In GitHub, open **Settings → Secrets and variables → Actions → New repository secret**.
7. Add these two repository secrets exactly:
   - `DOCKERHUB_USERNAME` — your Docker Hub username
   - `DOCKERHUB_TOKEN` — the Docker Hub personal access token
8. Open the GitHub repository's **Actions** tab. The workflow runs automatically after a push to `main`. You can also select **Build and publish ScholarHub to Docker Hub** and click **Run workflow**.

### Git commands to upload the project

Run these commands from the extracted project directory after creating an empty GitHub repository. Replace the URL with your own repository URL.

```bash
git init
git add .
git commit -m "Add ScholarHub scholarship management system"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/scholarhub.git
git push -u origin main
```

### Image tags

After a successful workflow run, Docker Hub will contain:

- `YOUR_DOCKERHUB_USERNAME/scholarhub:latest`
- `YOUR_DOCKERHUB_USERNAME/scholarhub:sha-<commit>`

Pull and run the published image:

```bash
docker pull YOUR_DOCKERHUB_USERNAME/scholarhub:latest
docker run --rm -p 8000:8000 YOUR_DOCKERHUB_USERNAME/scholarhub:latest
```

Then open http://localhost:8000.

### Troubleshooting

- **Login failed:** check that both GitHub secrets are named exactly as shown and that the token has Read & Write permission.
- **Denied / repository not found:** confirm the Docker Hub repository named `scholarhub` exists under the account in `DOCKERHUB_USERNAME`.
- **Workflow did not run:** confirm the default branch is `main`, the workflow file is under `.github/workflows/`, and GitHub Actions are enabled.
- **Image not updated:** open the Actions tab and inspect the latest workflow run logs.

Never commit Docker Hub access tokens or passwords to GitHub.

## Project structure

```text
scholarship_management_system/
├── .github/
│   └── workflows/
│       ├── azure-deploy.yml
│       └── docker-publish.yml
├── static/
│   ├── css/style.css
│   └── js/app.js
├── templates/index.html
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── app.py
├── requirements.txt
└── README.md
```

## Demo content

The sample scholarships, providers, deadlines, and application records are illustrative demo content, not live funding offers. Verify real eligibility and deadlines with the scholarship provider.
