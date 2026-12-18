import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { KnowledgeDocument } from '../../types';
import {
  Database,
  UploadCloud,
  FileText,
  Trash2,
  Sparkles,
  CheckCircle2,
  Clock,
  Layers,
  Search,
  BookOpen
} from 'lucide-react';

export const AiKnowledgeBasePage: React.FC = () => {
  const { knowledgeDocs, uploadKnowledgeDoc, deleteKnowledgeDoc } = useApp();
  const [search, setSearch] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<KnowledgeDocument['category']>('Clinical Reference');
  const [author, setAuthor] = useState('American Medical Association');
  const [description, setDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const filteredDocs = knowledgeDocs.filter(d => 
    d.title.toLowerCase().includes(search.toLowerCase()) || 
    d.category.toLowerCase().includes(search.toLowerCase()) ||
    d.author.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    setTimeout(() => {
      uploadKnowledgeDoc({
        title: title || 'Clinical Practice Protocol.pdf',
        category,
        status: 'Indexed',
        version: 'v2026.1',
        fileSize: '5.8 MB',
        chunksCount: 840,
        author: author || 'Medical Society',
        description: description || 'Clinical guidelines for physician decision support.'
      });

      setIsUploading(false);
      setShowUploadModal(false);
      setTitle('');
      setDescription('');
    }, 600);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Knowledge Base & Vector Index Manager</h1>
          <p className="text-xs text-slate-500">Manage RAG reference documents, clinical practice guidelines, and embedded vector corpora</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Guideline to RAG</span>
        </button>
      </div>

      {/* RAG Overview Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-soft-md grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
        <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
          <span className="text-xs text-slate-400">Total Indexed Documents</span>
          <p className="text-2xl font-bold text-white mt-1">{knowledgeDocs.length}</p>
        </div>
        <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
          <span className="text-xs text-slate-400">Total Vector Chunks</span>
          <p className="text-2xl font-bold text-teal-400 mt-1">
            {knowledgeDocs.reduce((acc, d) => acc + d.chunksCount, 0).toLocaleString()}
          </p>
        </div>
        <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
          <span className="text-xs text-slate-400">Embedding Model</span>
          <p className="text-base font-bold text-emerald-400 mt-1">Text-Embedding-004</p>
        </div>
        <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
          <span className="text-xs text-slate-400">Index Status</span>
          <p className="text-base font-bold text-teal-300 mt-1">Synchronized (100%)</p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clinical reference documents, authors, or categories..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
          />
        </div>
      </div>

      {/* Knowledge Docs Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-6">Document Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Author / Authority</th>
                <th className="py-3 px-4">Vector Chunks</th>
                <th className="py-3 px-4">Last Updated</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50">
                  <td className="py-4 px-6 font-bold text-slate-900 flex items-center gap-2.5">
                    <BookOpen className="w-4 h-4 text-teal-600 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900">{doc.title}</p>
                      <p className="text-[11px] text-slate-500 font-normal line-clamp-1">{doc.description}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-slate-700 font-medium">
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[11px] font-semibold">
                      {doc.category}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-600">{doc.author}</td>
                  <td className="py-4 px-4 font-mono font-bold text-teal-700">{doc.chunksCount} chunks</td>
                  <td className="py-4 px-4 text-slate-500">{doc.lastUpdated}</td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                      {doc.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => deleteKnowledgeDoc(doc.id)}
                      className="text-xs text-rose-600 hover:text-rose-800 font-semibold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-base text-slate-900">Index Clinical Document for RAG</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleUpload} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Document Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. 2026 ACC/AHA Hypertension Guidelines.pdf"
                  className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs"
                  >
                    <option value="Clinical Reference">Clinical Reference</option>
                    <option value="Treatment Protocol">Treatment Protocol</option>
                    <option value="Drug Formulary">Drug Formulary</option>
                    <option value="Diagnostic Guidelines">Diagnostic Guidelines</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Authority / Author</label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. American Heart Association"
                    className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief summary of clinical guidelines covered..."
                  className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowUploadModal(false)} className="px-4 py-2 text-xs text-slate-600">Cancel</button>
                <button type="submit" disabled={isUploading} className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold">
                  {isUploading ? 'Chunking & Embedding...' : 'Index Document'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
