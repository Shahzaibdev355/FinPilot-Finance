 <div align="center">

# Finzurio
### Financial Intelligence Beyond the Dashboard.

An AI-powered financial intelligence platform that transforms complex financial data into accessible insights through an intuitive dashboard and an intelligent multi-agent assistant.

<br/>

<img src="https://img.shields.io/badge/React-2026-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
<img src="https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white" />

<br/><br/>

**Modern Financial Dashboard · AI Analyst · Market Intelligence · Portfolio Insights**

</div>

---

## 📌 Overview

**Finzurio Frontend** is the user-facing interface of Finzurio, an AI-powered financial intelligence platform designed to simplify how users interact with financial information.

The application provides a centralized workspace where users can explore their financial picture, interact with an AI financial analyst, monitor market information, review portfolio holdings, and access financial news.

Rather than switching between multiple financial platforms, Finzurio brings these experiences together in a unified dashboard.

The frontend communicates with a FastAPI backend, which passes chat requests to the Supervisor Agent and returns AI-generated financial insights.

---

## ✨ Application Pages

Finzurio provides five primary pages, each serving a different part of the financial intelligence experience.

### 1. Overview – Personal Financial Command Center

The Overview page provides a centralized snapshot of the user's financial picture.

**Features:**
- Portfolio value overview.
- Total portfolio return and profit/loss.
- Invested value and cost basis.
- Holdings at a glance.
- Portfolio allocation visualization.
- Quick access to portfolio information.
- Direct access to the AI analyst.

**Dashboard Preview**

<img width="1277" height="848" alt="image" src="https://github.com/user-attachments/assets/67486b17-4950-45b6-92c8-eb6271828cf7" />

---

### 2. AI Analyst – Intelligent Financial Assistant

The AI Analyst provides a conversational interface for interacting with Finzurio's multi-agent financial intelligence system.

Users can ask financial questions in natural language and receive responses from specialized financial agents coordinated by a Supervisor Agent.

**Capabilities:**
- Natural-language financial queries.
- Supervisor-based agent routing.
- Market-related questions.
- Financial news queries.
- Currency-related questions.
- Portfolio-related questions.
- Company financial analysis.
- Context-aware follow-up conversations.

**AI Analyst Preview**

<img width="997" height="702" alt="image" src="https://github.com/user-attachments/assets/8594776a-a789-4a82-b0b7-3b3653084d44" />

---

### 3. Markets – Market Intelligence

The Markets page provides access to market-related information and stock research.

It is connected to the Market Agent, which retrieves relevant market data and interprets stock-related information.

**Capabilities:**
- Stock market information.
- Stock price movement research.
- Market trend interpretation.
- Financial market queries.

**Markets Preview**

<img width="1267" height="728" alt="image" src="https://github.com/user-attachments/assets/730966ca-d168-4a1f-873b-17e4efb84a93" />

---

### 4. Portfolio – Portfolio Insights

The Portfolio page provides access to portfolio-related information and analysis through Finzurio's Portfolio Agent.

**Capabilities:**
- Portfolio holdings information.
- Portfolio value analysis.
- Holding comparisons.
- Portfolio-related financial queries.

**Portfolio Preview**

<img width="1255" height="655" alt="image" src="https://github.com/user-attachments/assets/60e40cc4-8732-442c-8e40-892aec436e02" />

---

### 5. News – Financial News Intelligence

The News page provides access to financial news information through Finzurio's News Agent.

**Capabilities:**
- Financial news retrieval.
- Financial developments and updates.
- News-related financial queries.
- Contextual financial information.

**News Preview**

<img width="1014" height="810" alt="image" src="https://github.com/user-attachments/assets/def27d56-2130-4d47-8ba5-e7d3cced92d9" />

---

## 🧠 AI-Powered Financial Intelligence

The frontend connects to a backend powered by a supervisor-based multi-agent architecture.

Five specialized agents handle different financial domains:

| Agent | Responsibility |
|---|---|
| Market Agent | Market information and stock research |
| News Agent | Financial news retrieval and analysis |
| Currency Agent | Currency information and conversion |
| Portfolio Agent | Portfolio information and analysis |
| Financial Analysis Agent | Company financial information and analysis |

A central **Supervisor Agent**, built with LangGraph, determines which specialist agents are required to handle an incoming request.

The frontend provides the conversational interface, while the backend manages orchestration, financial data retrieval, and response generation.

---

## 🏗️ Frontend Integration Architecture

The frontend communicates with the FastAPI backend, which forwards chat requests to the Supervisor Agent.

The backend's specialized agents retrieve financial information through the Model Context Protocol (MCP) Gateway.

```mermaid
flowchart TD
    U["User"] --> FE["Finzurio Frontend<br/>React + TypeScript"]
    FE --> API["FastAPI Backend"]

    API --> SUP["Supervisor Agent<br/>LangGraph"]

    SUP --> MKT["Market Agent"]
    SUP --> NEWS["News Agent"]
    SUP --> FX["Currency Agent"]
    SUP --> PORT["Portfolio Agent"]
    SUP --> FIN["Financial Analysis Agent"]

    MKT --> MCP["MCP Gateway"]
    NEWS --> MCP
    FX --> MCP
    PORT --> MCP
    FIN --> MCP

    MCP --> DATA["Financial Data Providers"]

    DATA --> MCP
    MCP --> MKT
    MCP --> NEWS
    MCP --> FX
    MCP --> PORT
    MCP --> FIN

    MKT --> SUP
    NEWS --> SUP
    FX --> SUP
    PORT --> SUP
    FIN --> SUP

    SUP --> API
    API --> FE
    FE --> U
```

---

## 🛠️ Technology Stack

<div align="center">

### Frontend Technologies

<img src="https://skillicons.dev/icons?i=react,typescript,tailwind" />

<img src="https://img.shields.io/badge/shadcn%2Fui-Component%20Library-000000?style=for-the-badge&logo=shadcnui&logoColor=white" />

### Backend Integration

<img src="https://skillicons.dev/icons?i=python,fastapi" />

### AI & Agent Infrastructure

<img src="https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" />
<img src="https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" />
<img src="https://img.shields.io/badge/Model%20Context%20Protocol-MCP-6B5CE7?style=for-the-badge" />
<img src="https://skillicons.dev/icons?i=aws" />

</div>

| Technology | Purpose |
|---|---|
| React | Frontend application development |
| TypeScript | Type-safe application development |
| Tailwind CSS | Utility-first styling |
| shadcn/ui | UI components |
| Python | Backend |
| FastAPI | API layer |
| LangChain | AI application framework |
| LangGraph | Multi-agent orchestration |
| MCP | Standardized agent-to-tool communication |
| AWS Bedrock AgentCore | Agent infrastructure |

---

## 🎯 Project Highlights

- Unified financial dashboard.
- Conversational AI financial assistant.
- Five specialized financial agents.
- Supervisor-based intelligent orchestration.
- MCP-based financial tool communication.
- Financial market and company information.
- Portfolio insights and allocation visualization.
- Financial news intelligence.
- Context-aware conversations through AgentCore Memory.

---

## 🔗 Related Project

Finzurio's frontend is part of a larger multi-agent financial intelligence system.

**Backend & AgentCore Repository:**

[![Finzurio AgentCore](https://img.shields.io/badge/GitHub-Finzurio--AgentCore-181717?style=for-the-badge&logo=github)](https://github.com/Shahzaibdev355/finzurio-agentcore)

The backend repository contains the multi-agent architecture, LangGraph orchestration, MCP integrations, and AWS Bedrock AgentCore implementation.

---

## 👨‍💻 Author

<div align="center">

### Shahzaib

Software Engineer | AI & Multi-Agent Systems

[![GitHub](https://img.shields.io/badge/GitHub-Shahzaibdev355-181717?style=for-the-badge&logo=github)](https://github.com/Shahzaibdev355)

</div>

---

<div align="center">

**Finzurio**

Financial Intelligence Beyond the Dashboard.

*Built with React, TypeScript, and AI-powered multi-agent architecture.*

</div>
