# 📄 DocuSift Pro

> **Repository Description:** 
> DocuSift Pro is an advanced, AI-powered document extraction and analysis platform. Leveraging local LLMs (Ollama) and LangChain, it performs deep multi-step reasoning to extract structured data, identify entities, detect anomalies, and generate visualizations from complex text documents—all streamed in real-time.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/Frontend-React%20Vite-cyan.svg)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-green.svg)
![LangChain](https://img.shields.io/badge/AI-LangChain-orange.svg)

## 🌟 Overview

**DocuSift Pro** transforms unstructured text into actionable insights. Built with a robust FastAPI backend and a responsive React frontend, it utilizes Agentic Chain-of-Thought (CoT) prompting to "read" documents, "think" about the user's specific focus, and "extract" highly structured, usable data. 

All AI processing is handled locally using **Ollama**, ensuring complete data privacy and zero API costs.

## ✨ Key Features

- **🧠 Agentic Reasoning (CoT):** Real-time visibility into the AI's internal logic and thought process before it generates the final output.
- **📊 Structured Extraction & Visualization:** Automatically extracts quantitative data points and dynamically renders them into interactive charts using Recharts.
- **🕵️ Entity & Actor Identification:** Automatically detects key entities and assigns them their respective roles based on the context.
- **⚠️ Anomaly Detection:** Flags contradictions, outliers, or unusual data points within the source text.
- **🎯 Confidence Scoring:** The model evaluates its own extraction quality based on the clarity and relevance of the document.
- **⚡ Real-time Streaming:** Seamless SSE (Server-Sent Events) integration streams tokens and agent status updates directly to a live terminal UI.

## 🏗️ System Architecture

```text
[ React Frontend ]  <-- (SSE Stream) -->  [ FastAPI Backend ]  <-- (LangChain) -->  [ Local Ollama ]
- Vite                - Real-time updates   - Python             - Prompting          - gemma4:e2b
- Tailwind CSS        - JSON Payload        - LangChain          - Structuring        - Local Inference
- Recharts                                  - Pydantic           - Validation
```

## 💻 Tech Stack

### Frontend
- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Charting:** Recharts
- **Markdown:** React Markdown

### Backend
- **Framework:** FastAPI
- **AI Orchestration:** LangChain & LangGraph (V2 async streaming API)
- **Data Validation:** Pydantic
- **Local Inference Engine:** Ollama

---

## 🚀 Getting Started

### Prerequisites
1. **Node.js** (v18+)
2. **Python** (3.9+)
3. **Ollama** installed locally ([Download here](https://ollama.com/))
4. Pull the target model in Ollama:
   ```bash
   ollama run gemma4:e2b
   ```

### 1. Backend Setup

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
```

Create and activate a virtual environment:
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Run the FastAPI server:
```bash
python app.py
```
*The backend will be available at `http://localhost:8000`.*

### 2. Frontend Setup

Open a **new** terminal and navigate to the `frontend` directory:

```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```
*The frontend will be available at `http://localhost:5173`.*

---

## 📖 Usage Guide

1. Open the frontend URL in your browser.
2. **Input Document:** Paste a long report, article, or document into the "Source Document" text area.
3. **Set Focus:** Enter your "Extraction Focus" (e.g., *"Extract quarterly revenue figures, identify key executives, and list potential risks"*).
4. **Extract:** Click **Start Extraction**.
5. **Monitor:** Watch the Live Agent Terminal as it streams the LangChain pipeline's thought process and reasoning.
6. **Review Insights:** Once complete, review the generated Markdown summary, extracted entities, anomalies, confidence score, and interactive data charts!
