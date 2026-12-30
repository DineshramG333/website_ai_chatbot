<div align="center">

# 🤖 Website AI Chatbot

**An AI-powered chatbot designed to be embedded into websites for real-time user interaction and automated support.**

[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Markdown](https://img.shields.io/badge/Knowledge_Base-Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white)](https://www.markdownguide.org/)

[Features](#-features) • [Architecture](#-architecture) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [Customization](#-customization)

</div>

---

## ✨ Features

- **Embeddable Chat Widget** — Clean, responsive `Chatbot` component built in React that drops into any web page.
- **Custom Knowledge Base** — Powered by a simple `knowledge.md` file so you can update what the bot knows without touching the code.
- **Real-Time API** — Dedicated Node.js backend (`routes/chat.js`) handling chat requests securely with environment variables.
- **Easy Configuration** — Includes `.env.example` for quick local setup and deployment.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    U[Website Visitor] -->|Message| F[React Frontend\nChatbot.jsx]
    F -->|POST /api/chat| B[Node.js Backend\nserver.js / chat.js]
    B -->|Reads Context| K[knowledge.md]
    B -->|AI Response| F
    F -->|Displays Reply| U
