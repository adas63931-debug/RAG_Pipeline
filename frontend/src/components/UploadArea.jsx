import React, { useCallback, useState } from 'react';
import { Upload, File } from 'lucide-react';

const UploadArea = ({ onUpload, isUploading, progress }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf') {
        onUpload(file);
      } else {
        alert("Only PDF files are supported.");
      }
    }
  }, [onUpload]);

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  return (
    <div className="p-4 border-b border-white/10 bg-dark-900/50">
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all ${
          isDragOver ? 'border-primary-500 bg-primary-500/10' : 'border-gray-700 hover:border-gray-500 hover:bg-dark-800'
        } ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <input 
          type="file" 
          accept=".pdf" 
          className="hidden" 
          id="file-upload" 
          onChange={handleFileInput}
        />
        <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center justify-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-dark-700 flex items-center justify-center text-primary-500">
            {isUploading ? <File className="animate-pulse" size={24} /> : <Upload size={24} />}
          </div>
          <div className="text-sm">
            <span className="font-semibold text-primary-500 hover:text-primary-400">Click to upload</span>
            <span className="text-gray-400"> or drag and drop</span>
          </div>
          <p className="text-xs text-gray-500">PDF up to 50MB</p>
        </label>
        
        {isUploading && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-dark-700 rounded-b-xl overflow-hidden">
            <div 
              className="h-full bg-primary-500 transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadArea;
