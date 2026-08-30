<div align="center">
  <h1>🧠 Intelligent Document Assistant</h1>
  <p>
    <strong>Chat with your PDFs using an AI that never hallucinates.</strong>
  </p>
  
  <p>
    <a href="#features">Features</a> • 
    <a href="#tech-stack">Tech Stack</a> • 
    <a href="#architecture">Architecture</a> • 
    <a href="#installation--setup">Installation</a> • 
    <a href="#api-reference">API</a>
  </p>

  ![License](https://img.shields.io/badge/license-MIT-blue.svg)
  ![Python](https://img.shields.io/badge/python-3.11+-blue.svg)
  ![React](https://img.shields.io/badge/react-18.x-61dafb.svg)
  ![FastAPI](https://img.shields.io/badge/FastAPI-0.109+-009688.svg)
</div>

<br/>

The **Intelligent Document Assistant** is a production-ready, full-stack application that allows users to upload PDF documents and interact with them in natural language using **Retrieval-Augmented Generation (RAG)**. 

Built with an emphasis on accuracy and reliability, the assistant is strictly prompted to answer *only* based on the uploaded documents, completely eliminating hallucinations. Every answer is backed by precise, page-level citations.

---

<br/>

## ✨ Features

- 📄 **Seamless PDF Uploads**: Drag-and-drop interface supporting single or multiple PDF documents (up to 50MB).
- 🧠 **Zero Hallucinations**: Powered by Groq API (Llama 3.1) with strict bounding instructions.
- 🎯 **Pinpoint Citations**: Automatically tracks and displays the exact document name and page number for every piece of information used in an answer.
- 🔍 **High-Accuracy Semantic Search**: Utilizes `BAAI/bge-large-en-v1.5` dense embeddings and FAISS for lightning-fast vector retrieval.
- 💾 **Persistent Storage**: Vector indexes are saved locally and persist across server restarts.
- 🎨 **Premium UI/UX**: Built with React, Vite, and Tailwind CSS. Features a sleek dark mode, glassmorphism, responsive design, and smooth animations.
- 🗑️ **Easy Management**: Manage uploaded files from the sidebar. Deleting a document instantly removes its vectors from the FAISS index.

<br/>

## 🛠️ Tech Stack

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
- **PDF Parsing**: [PyMuPDF](https://pymupdf.readthedocs.io/) (fitz)
- **Vector Database**: [FAISS](https://github.com/facebookresearch/faiss) (cpu)
- **Embeddings**: [Sentence Transformers](https://sbert.net/) (`BAAI/bge-large-en-v1.5`)
- **LLM Inference**: [Groq API](https://groq.com/)

### Frontend
- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Markdown**: [React Markdown](https://github.com/remarkjs/react-markdown)

<br/>

## 🏗️ Architecture

```mermaid
graph TD
    A[User Uploads PDF] --> B[FastAPI Backend]
    B --> C[PyMuPDF Parses Text & Page Nums]
    C --> D[Text Chunking]
    D --> E[Sentence Transformers]
    E --> F[(FAISS Vector Store)]
    
    G[User Asks Question] --> H[Generate Query Embedding]
    H --> I[FAISS Similarity Search]
    I --> J[Retrieve Top-5 Context Chunks]
    J --> K[Format Prompt with Context]
    K --> L[Groq API Llama-3.1]
    L --> M[Return Answer & Citations to UI]
```

<br/>

## 🚀 Installation & Setup

### Prerequisites
- Python 3.11 or higher
- Node.js (v18+) and npm
- A [Groq API Key](https://console.groq.com/keys)

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/intelligent-document-assistant.git
cd intelligent-document-assistant
```

### 2. Backend Setup
Navigate to the backend directory, set up your virtual environment, and install dependencies:

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install requirements
pip install -r requirements.txt
```

Set up your environment variables:
```bash
cp .env.example .env
```
Open `.env` and add your Groq API key:
```env
GROQ_API_KEY=gsk_your_actual_api_key_here
```

Start the FastAPI server:
```bash
uvicorn app:app --reload --port 8000
```
*The backend API will run at `http://localhost:8000`. Swagger UI docs are available at `http://localhost:8000/docs`.*

### 3. Frontend Setup
Open a new terminal window and navigate to the frontend directory:

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```
*The frontend application will be running at `http://localhost:5173`.*

<br/>

## 📖 API Reference

### Upload Document
`POST /upload/`
- **Body**: `multipart/form-data` with a `file` field (.pdf).
- **Description**: Parses, chunks, embeds, and indexes the PDF into FAISS.

### Chat
`POST /chat/`
- **Body**: `{"question": "string"}`
- **Response**: `{"answer": "string", "sources": [{"document": "string", "page": int}]}`
- **Description**: Queries the vector store and generates an answer using Groq.

### List Documents
`GET /documents/`
- **Response**: `{"documents": ["file1.pdf", "file2.pdf"]}`

### Delete Document
`DELETE /documents/{document_name}`
- **Description**: Deletes the file and removes its corresponding vectors from the FAISS index.

<br/>

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! 
Feel free to check the [issues page](https://github.com/yourusername/intelligent-document-assistant/issues) if you want to contribute.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<br/>

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---
*Built with ❤️ for intelligent document processing.*
