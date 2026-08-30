import React from 'react';
import { FileText, Trash2 } from 'lucide-react';

const Sidebar = ({ documents, onDelete, isDeleting }) => {
  return (
    <div className="w-64 bg-dark-800 border-r border-white/10 h-full flex flex-col">
      <div className="p-4 border-b border-white/10">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <FileText size={20} className="text-primary-500" />
          Documents
        </h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-hide">
        {documents.length === 0 ? (
          <p className="text-sm text-gray-500 text-center mt-4">No documents uploaded yet.</p>
        ) : (
          documents.map((doc, idx) => (
            <div key={idx} className="group flex items-center justify-between p-3 rounded-lg bg-dark-700/50 hover:bg-dark-700 transition-colors animate-fade-in">
              <span className="text-sm text-gray-300 truncate pr-2" title={doc}>{doc}</span>
              <button 
                onClick={() => onDelete(doc)}
                disabled={isDeleting === doc}
                className="text-gray-500 hover:text-red-500 transition-colors disabled:opacity-50"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;
