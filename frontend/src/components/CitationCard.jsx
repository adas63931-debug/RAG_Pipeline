import React from 'react';
import { BookOpen } from 'lucide-react';

const CitationCard = ({ sources }) => {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="bg-dark-900/50 border border-gray-700/50 rounded-lg p-3 text-xs text-gray-400 mt-2">
      <div className="flex items-center gap-1.5 font-medium text-gray-300 mb-2">
        <BookOpen size={14} className="text-primary-500" />
        <span>Sources</span>
      </div>
      <div className="space-y-1">
        {sources.map((source, idx) => (
          <div key={idx} className="flex justify-between items-center bg-dark-800/80 px-2 py-1.5 rounded">
            <span className="truncate max-w-[200px]" title={source.document}>
              {source.document}
            </span>
            <span className="text-gray-500 bg-dark-700 px-1.5 rounded">
              Page {source.page}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CitationCard;
