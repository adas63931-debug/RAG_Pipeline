import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import UploadArea from './components/UploadArea';
import ChatWindow from './components/ChatWindow';
import { uploadDocument, getDocuments, deleteDocument, sendChatMessage } from './services/api';
import { Layers } from 'lucide-react';

function App() {
  const [documents, setDocuments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isDeleting, setIsDeleting] = useState(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const res = await getDocuments();
      setDocuments(res.data.documents || []);
    } catch (err) {
      console.error("Failed to fetch documents", err);
    }
  };

  const handleUpload = async (file) => {
    setIsUploading(true);
    setUploadProgress(0);
    try {
      await uploadDocument(file, (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        setUploadProgress(percentCompleted);
      });
      await fetchDocuments();
      
      // Optionally add a system message
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Successfully processed **${file.name}**. You can now ask questions about it.`
      }]);
    } catch (err) {
      alert(err.response?.data?.detail || "Upload failed");
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (filename) => {
    if (confirm(`Are you sure you want to delete ${filename}?`)) {
      setIsDeleting(filename);
      try {
        await deleteDocument(filename);
        await fetchDocuments();
      } catch (err) {
        alert("Failed to delete document");
      } finally {
        setIsDeleting(null);
      }
    }
  };

  const handleSendMessage = async (question) => {
    const userMessage = { role: 'user', content: question };
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const res = await sendChatMessage(question);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: res.data.answer,
        sources: res.data.sources
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Sorry, I encountered an error while processing your request. Please ensure the backend is running and API keys are set."
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-screen bg-dark-900 text-white font-sans overflow-hidden">
      <Sidebar 
        documents={documents} 
        onDelete={handleDelete} 
        isDeleting={isDeleting}
      />
      
      <main className="flex-1 flex flex-col h-full relative">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center px-6 bg-dark-800/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3 text-primary-500">
            <Layers size={24} />
            <h1 className="text-xl font-semibold text-white tracking-tight">Intelligent Document Assistant</h1>
          </div>
        </header>

        <UploadArea 
          onUpload={handleUpload} 
          isUploading={isUploading} 
          progress={uploadProgress} 
        />
        
        <div className="flex-1 overflow-hidden relative">
          <ChatWindow 
            messages={messages} 
            isTyping={isTyping} 
            onSendMessage={handleSendMessage} 
          />
        </div>
      </main>
    </div>
  );
}

export default App;
