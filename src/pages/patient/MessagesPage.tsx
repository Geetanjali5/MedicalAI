import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MessageSquare,
  Send,
  Paperclip,
  CheckCircle2,
  FileText,
  Search
} from 'lucide-react';

export const MessagesPage: React.FC = () => {
  const { currentUser, messages, sendMessage, markThreadRead, users } = useApp();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  const isDoctor = currentUser?.role === 'doctor';
  const isAdmin = currentUser?.role === 'admin';

  // Build deduplicated contacts list based on user role
  const contacts = useMemo(() => {
    const rawContacts = isAdmin
      ? users.filter(u => u.id !== currentUser?.id)
      : users.filter(u => u.role === (isDoctor ? 'patient' : 'doctor'));

    const seen = new Set<string>();
    return rawContacts.filter((u) => {
      const key = `${u.role}:${u.name.trim().toLowerCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [users, isDoctor, isAdmin, currentUser?.id]);

  const [selectedContactId, setSelectedContactId] = useState<string>('');
  const [contactSearch, setContactSearch] = useState('');
  const [messageInput, setMessageInput] = useState('');

  useEffect(() => {
    if (!selectedContactId && contacts.length > 0) {
      setSelectedContactId(contacts[0].id);
    }
  }, [contacts, selectedContactId]);

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(contactSearch.toLowerCase()) ||
      (c.specialization && c.specialization.toLowerCase().includes(contactSearch.toLowerCase())) ||
      c.email.toLowerCase().includes(contactSearch.toLowerCase())
  );

  const selectedContact =
    contacts.find(u => u.id === selectedContactId) ||
    filteredContacts[0] ||
    contacts[0];
  const activeContactId = selectedContact?.id || '';

  const isSameActor = (msgId: string, msgName: string, user?: { id: string; name: string } | null) => {
    if (!user) return false;
    return (
      msgId === user.id ||
      (msgName && user.name && msgName.trim().toLowerCase() === user.name.trim().toLowerCase())
    );
  };

  const conversation = useMemo(() => {
    if (!selectedContact || !currentUser) return [];
    return messages.filter(
      (m) =>
        (isSameActor(m.senderId, m.senderName, currentUser) &&
          isSameActor(m.recipientId, m.recipientName, selectedContact)) ||
        (isSameActor(m.senderId, m.senderName, selectedContact) &&
          isSameActor(m.recipientId, m.recipientName, currentUser))
    );
  }, [messages, currentUser, selectedContact]);

  useEffect(() => {
    if (selectedContact) {
      markThreadRead(selectedContact.id, selectedContact.name);
    }
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [activeContactId, conversation.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeContactId) return;

    sendMessage(activeContactId, messageInput.trim());
    setMessageInput('');
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeContactId) return;
    const sizeKB = Math.max(1, Math.round(file.size / 1024));
    const formattedSize = sizeKB >= 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;
    sendMessage(
      activeContactId,
      messageInput.trim() || `Shared medical document: ${file.name}`,
      { name: file.name, type: file.type || 'document', size: formattedSize }
    );
    setMessageInput('');
    e.target.value = '';
  };

  return (
    <div className="space-y-4 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Clinical Messaging</h1>
        <p className="text-xs text-slate-500">
          {isDoctor
            ? 'Secure clinical communication with your patients'
            : isAdmin
            ? 'Direct messaging across physicians and registered patients'
            : 'Secure asynchronous messaging with your attending healthcare specialists'}
        </p>
      </div>

      {/* Main Messaging Box */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft grid grid-cols-1 md:grid-cols-12 h-[560px] overflow-hidden">
        {/* Left: Contacts List */}
        <div className="md:col-span-4 border-r border-slate-200/80 flex flex-col h-full min-h-0 overflow-hidden bg-slate-50/50">
          <div className="p-4 border-b border-slate-200/80 space-y-2.5 flex-shrink-0">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              {isDoctor ? 'Registered Patients' : isAdmin ? 'Doctors & Patients' : 'Attending Physicians'}
            </span>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                placeholder="Search contact..."
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-slate-100">
            {filteredContacts.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                No matching contacts found.
              </div>
            ) : (
              filteredContacts.map((contact) => {
                const isSelected = contact.id === activeContactId;
                const threadMsgs = messages.filter(
                  (m) =>
                    (isSameActor(m.senderId, m.senderName, currentUser) &&
                      isSameActor(m.recipientId, m.recipientName, contact)) ||
                    (isSameActor(m.senderId, m.senderName, contact) &&
                      isSameActor(m.recipientId, m.recipientName, currentUser))
                );
                const lastMsg = threadMsgs[threadMsgs.length - 1];
                const unreadCount = threadMsgs.filter(
                  (m) => !m.isRead && isSameActor(m.recipientId, m.recipientName, currentUser)
                ).length;

                return (
                  <div
                    key={contact.id}
                    onClick={() => setSelectedContactId(contact.id)}
                    className={`p-4 cursor-pointer transition-colors flex items-start gap-3 ${
                      isSelected ? 'bg-white shadow-soft-sm border-l-4 border-l-teal-600' : 'hover:bg-slate-100/70'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {contact.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-bold text-xs text-slate-900 truncate">{contact.name}</p>
                        <div className="flex items-center gap-1.5">
                          {unreadCount > 0 && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-teal-600 text-white rounded-full">
                              {unreadCount}
                            </span>
                          )}
                          {lastMsg && <span className="text-[10px] text-slate-400">{lastMsg.timestamp.split(' ')[0]}</span>}
                        </div>
                      </div>
                      <p className="text-[11px] text-teal-700 font-medium truncate">
                        {contact.specialization || contact.chronicConditions?.[0] || contact.email}
                      </p>
                      {lastMsg && <p className="text-[11px] text-slate-500 truncate mt-1">{lastMsg.content}</p>}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Active Chat Thread */}
        <div className="md:col-span-8 flex flex-col h-full min-h-0 overflow-hidden">
          {selectedContact ? (
            <>
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-xs">
                    {selectedContact.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-900">{selectedContact.name}</p>
                    <p className="text-[11px] text-slate-500">
                      {selectedContact.specialization
                        ? `${selectedContact.specialization} • ${selectedContact.hospital || 'MedicalAI'}`
                        : `${selectedContact.email} • ID: ${selectedContact.id}`}
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                  Encrypted Thread
                </span>
              </div>

              <div ref={chatScrollRef} className="flex-1 min-h-0 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
                {conversation.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 text-xs space-y-2">
                    <MessageSquare className="w-8 h-8 text-slate-300" />
                    <p>Start a secure consultation message with {selectedContact.name}.</p>
                  </div>
                ) : (
                  conversation.map((msg) => {
                    const isMe = isSameActor(msg.senderId, msg.senderName, currentUser);
                    return (
                      <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-md space-y-1 ${isMe ? 'text-right' : 'text-left'}`}>
                          {!isMe && (
                            <p className="text-[11px] font-bold text-teal-700 px-1">
                              {msg.senderName}
                            </p>
                          )}
                          <div
                            className={`p-3.5 rounded-2xl text-xs leading-relaxed inline-block ${
                              isMe
                                ? 'bg-teal-600 text-white shadow-sm'
                                : 'bg-white border border-slate-200 text-slate-800 shadow-soft-sm'
                            }`}
                          >
                            <p className="text-left">{msg.content}</p>
                            {msg.attachment && (
                              <div
                                className={`mt-2 p-2 rounded-xl flex items-center gap-2 text-[11px] font-medium border ${
                                  isMe
                                    ? 'bg-teal-700/60 border-teal-500 text-teal-100'
                                    : 'bg-slate-50 border-slate-200 text-slate-700'
                                }`}
                              >
                                <FileText className="w-4 h-4 flex-shrink-0" />
                                <span className="truncate">{msg.attachment.name}</span>
                                <span className="font-mono text-[10px]">({msg.attachment.size})</span>
                              </div>
                            )}
                          </div>
                          <div className={`text-[10px] text-slate-400 px-1 flex items-center gap-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <span>{msg.timestamp}</span>
                            {isMe && <CheckCircle2 className="w-3 h-3 text-teal-600" />}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form onSubmit={handleSend} className="p-4 border-t border-slate-100 bg-white flex items-center gap-3 flex-shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={handleFileAttach}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
                  title="Attach medical report or file"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={`Send a message to ${selectedContact.name}...`}
                  className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
                <button
                  type="submit"
                  disabled={!messageInput.trim()}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-sm"
                >
                  <span>Send</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-xs text-slate-400">
              No contacts available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
