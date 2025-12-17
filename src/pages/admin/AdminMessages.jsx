// src/pages/admin/AdminMessages.jsx
import React, { useState } from 'react';
import { MessageSquare, Mail, Calendar, Eye, Trash2 } from 'lucide-react';
import { StorageService } from '../../services/storageService';

function AdminMessages({ darkMode }) {
  const [messages, setMessages] = useState(StorageService.getMessages());
  const [selectedMessage, setSelectedMessage] = useState(null);

  const markAsRead = (id) => {
    StorageService.updateMessage(id, { read: true });
    setMessages(StorageService.getMessages());
  };

  const deleteMessage = (id) => {
    if (window.confirm('Delete this message?')) {
      StorageService.deleteMessage(id);
      setMessages(StorageService.getMessages());
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    }
  };

  const viewMessage = (message) => {
    setSelectedMessage(message);
    if (!message.read) {
      markAsRead(message.id);
    }
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className={`text-2xl sm:text-3xl font-bold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Contact Messages
          </h1>
          <p className={`mt-2 text-sm sm:text-base ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {messages.length} total messages, {unreadCount} unread
          </p>
        </div>

        {messages.length === 0 ? (
          /* Empty State */
          <div className={`p-12 rounded-xl text-center ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          }`}>
            <MessageSquare className={`w-16 h-16 mx-auto mb-4 ${
              darkMode ? 'text-gray-600' : 'text-gray-400'
            }`} />
            <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              No messages yet
            </p>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
              Messages from your contact form will appear here
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Messages List */}
            <div className="lg:col-span-1 space-y-3">
              {messages.map(message => (
                <div
                  key={message.id}
                  onClick={() => viewMessage(message)}
                  className={`p-4 rounded-lg cursor-pointer transition-all ${
                    selectedMessage?.id === message.id
                      ? darkMode ? 'bg-cyan-600 text-white' : 'bg-cyan-600 text-white'
                      : darkMode 
                        ? 'bg-gray-800 hover:bg-gray-700 border border-gray-700' 
                        : 'bg-white hover:bg-gray-50 border border-gray-200'
                  } ${!message.read ? 'border-l-4 border-l-cyan-500' : ''}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={`font-semibold text-sm truncate flex-1 ${
                      selectedMessage?.id === message.id
                        ? 'text-white'
                        : darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {message.name}
                    </h3>
                    {!message.read && selectedMessage?.id !== message.id && (
                      <span className="ml-2 w-2 h-2 bg-cyan-500 rounded-full flex-shrink-0 mt-1" />
                    )}
                  </div>
                  <p className={`text-xs truncate mb-1 ${
                    selectedMessage?.id === message.id
                      ? 'text-cyan-100'
                      : darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {message.subject}
                  </p>
                  <p className={`text-xs ${
                    selectedMessage?.id === message.id
                      ? 'text-cyan-200'
                      : darkMode ? 'text-gray-500' : 'text-gray-500'
                  }`}>
                    {new Date(message.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Message Details */}
            <div className="lg:col-span-2">
              {selectedMessage ? (
                <div className={`p-6 rounded-xl ${
                  darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                }`}>
                  {/* Message Header */}
                  <div className="flex items-start justify-between mb-6 pb-6 border-b border-gray-700">
                    <div className="flex-1">
                      <h2 className={`text-xl font-bold mb-2 ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {selectedMessage.subject}
                      </h2>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Mail className={`w-4 h-4 ${
                            darkMode ? 'text-gray-400' : 'text-gray-500'
                          }`} />
                          <span className={`text-sm ${
                            darkMode ? 'text-gray-300' : 'text-gray-600'
                          }`}>
                            From: <strong>{selectedMessage.name}</strong> ({selectedMessage.email})
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className={`w-4 h-4 ${
                            darkMode ? 'text-gray-400' : 'text-gray-500'
                          }`} />
                          <span className={`text-sm ${
                            darkMode ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            {new Date(selectedMessage.date).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    {!selectedMessage.read && (
                      <span className="px-3 py-1 bg-cyan-600 text-white rounded-full text-xs font-medium">
                        New
                      </span>
                    )}
                  </div>

                  {/* Message Body */}
                  <div className="mb-6">
                    <p className={`text-base leading-relaxed whitespace-pre-wrap ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {selectedMessage.message}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                      className="flex-1 px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                    >
                      <Mail className="w-5 h-5" />
                      <span>Reply via Email</span>
                    </a>
                    <button
                      onClick={() => deleteMessage(selectedMessage.id)}
                      className="flex-1 sm:flex-none px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                    >
                      <Trash2 className="w-5 h-5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* No Message Selected */
                <div className={`p-12 rounded-xl text-center ${
                  darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                }`}>
                  <Eye className={`w-16 h-16 mx-auto mb-4 ${
                    darkMode ? 'text-gray-600' : 'text-gray-400'
                  }`} />
                  <p className={`text-lg ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Select a message to view
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminMessages;