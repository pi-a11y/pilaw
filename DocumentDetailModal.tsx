
import React, { useState, useCallback } from 'react';
import type { Document } from '../types';
import Modal from './Modal';
import { SparklesIcon } from './icons';
import { summarizeDocument } from '../services/apiService';

interface DocumentDetailModalProps {
  document: Document;
  onClose: () => void;
  onUpdate: (document: Document) => void;
}

const DetailItem: React.FC<{ label: string; value: string | number | null | undefined }> = ({ label, value }) => (
  <div>
    <dt className="text-sm font-medium text-gray-500">{label}</dt>
    <dd className="mt-1 text-sm text-gray-900">{value || 'N/A'}</dd>
  </div>
);

const DocumentDetailModal: React.FC<DocumentDetailModalProps> = ({ document, onClose, onUpdate }) => {
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const handleSummarize = useCallback(async () => {
    if (document.summary) return;

    setIsSummarizing(true);
    setSummaryError(null);
    try {
      const { summary } = await summarizeDocument(document.id);
      onUpdate({ ...document, summary });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      console.error("Failed to summarize document:", errorMessage);
      setSummaryError(`Failed to generate summary: ${errorMessage}`);
    } finally {
      setIsSummarizing(false);
    }
  }, [document, onUpdate]);

  return (
    <Modal isOpen={true} onClose={onClose} title="Document Details">
      <div className="space-y-6">
        <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
          <DetailItem label="File Name" value={document.fileName} />
          <DetailItem label="Case Title" value={document.caseTitle} />
          <DetailItem label="Document Type" value={document.docType} />
          <DetailItem label="Upload Date" value={document.uploadDate} />
          <DetailItem label="Uploader" value={document.uploader} />
          <DetailItem label="Size" value={`${(document.sizeBytes / 1024).toFixed(2)} KB`} />
        </dl>
        
        <div className="border-t border-gray-200 pt-6">
          <div className="flex justify-between items-center">
            <h3 className="text-md font-semibold text-gray-800">AI Summary</h3>
            {!document.summary && (
              <button
                onClick={handleSummarize}
                disabled={isSummarizing}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
              >
                <SparklesIcon className="w-5 h-5 mr-2" />
                {isSummarizing ? 'Generating...' : 'Generate Summary'}
              </button>
            )}
          </div>
          <div className="mt-4 p-4 bg-gray-50 rounded-lg min-h-[100px]">
            {isSummarizing && (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              </div>
            )}
            {summaryError && !isSummarizing && (
                <p className="text-sm text-red-600">{summaryError}</p>
            )}
            {document.summary && !isSummarizing && (
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{document.summary}</p>
            )}
            {!document.summary && !isSummarizing && !summaryError && (
              <p className="text-sm text-gray-500">Click "Generate Summary" to get an AI-powered overview of this document.</p>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DocumentDetailModal;
