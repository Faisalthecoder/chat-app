# Chatbot Application

A full-stack chatbot web application deployed in **Docker Swarm** with **Nginx reverse proxy** and accessible on the custom domain **[aitrack.tech](http://aitrack.tech)**.

---

## 🚀 Features

- **Frontend**: React + Vite
- **Backend**: Python FastAPI (REST API)
- **Nginx Reverse Proxy**: Routes traffic to frontend and backend
- **Docker Swarm Deployment**: Production-ready orchestration
- **Custom Domain Support**: Deployed on `aitrack.tech`
- **Environment Configurable**: Easily switch between development and production

---

## 🛠️ Project Structure

chatbot-app/
├── frontend/ # React + Vite frontend
│ ├── src/
│ ├── vite.config.js
│ └── Dockerfile
├── backend/ # FastAPI backend
│ ├── app/
│ └── Dockerfile
├── nginx/ # Nginx configuration
│ └── nginx.conf
├── stack.yml # Docker Swarm stack file
└── README.md


---

## ⚙️ Local Development

### 1. Clone Repository
```bash
git clone git@github.com:faisalthecoder/chatbot-app.git
cd chatbot-app

