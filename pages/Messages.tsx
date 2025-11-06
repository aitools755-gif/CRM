
import React, { useState } from 'react';
import Header from '../components/Header';
import { conversations as mockConversations } from '../data/mockData';
import { ChatConversation, ChatMessage } from '../types';

const Messages: React.FC = () => {
  const [conversations, setConversations] = useState<ChatConversation[]>(mockConversations);
  const [activeConversation, setActiveConversation] = useState<ChatConversation | null>(conversations[0] || null);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation) return;

    const message: ChatMessage = {
        id: Date.now(),
        text: newMessage,
        sender: 'me',
        timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedConversation = {
        ...activeConversation,
        messages: [...activeConversation.messages, message],
        lastMessage: newMessage,
        lastMessageTime: message.timestamp,
    };
    
    // Move the updated conversation to the top
    const otherConversations = conversations.filter(c => c.id !== activeConversation.id);
    const updatedConversations = [updatedConversation, ...otherConversations];
    
    setConversations(updatedConversations);
    setActiveConversation(updatedConversation);
    setNewMessage('');
  };

  return (
    <div className="flex flex-col h-full">
      <Header title="مركز الرسائل (WhatsApp)" />
      <div className="flex-1 bg-white rounded-lg shadow-md flex overflow-hidden">
        {/* Conversations List */}
        <div className="w-1/3 border-l border-gray-200 bg-gray-50">
          <div className="p-4 border-b border-gray-200">
              <input type="text" placeholder="ابحث عن محادثة..." className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800" />
          </div>
          <ul className="overflow-y-auto h-[calc(100%-68px)]">
            {conversations.map(convo => (
              <li key={convo.id} 
                  onClick={() => setActiveConversation(convo)}
                  className={`flex items-center p-4 cursor-pointer hover:bg-gray-100 ${activeConversation?.id === convo.id ? 'bg-burgundy-50 border-r-4 border-burgundy-800' : 'border-r-4 border-transparent'}`}>
                <div className="w-12 h-12 bg-burgundy-800 rounded-full flex items-center justify-center text-white font-bold text-xl mr-3 flex-shrink-0">
                    {convo.contactName.charAt(0)}
                </div>
                <div className="flex-grow overflow-hidden">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-gray-800 truncate">{convo.contactName}</h4>
                    <span className="text-xs text-gray-500">{convo.lastMessageTime}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-gray-600 truncate">{convo.lastMessage}</p>
                    {convo.unreadCount > 0 && 
                        <span className="bg-burgundy-800 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                            {convo.unreadCount}
                        </span>
                    }
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Active Chat Window */}
        <div className="w-2/3 flex flex-col">
          {activeConversation ? (
            <>
              <div className="p-4 border-b border-gray-200 flex items-center bg-white">
                 <div className="w-10 h-10 bg-burgundy-800 rounded-full flex items-center justify-center text-white font-bold text-lg mr-3 flex-shrink-0">
                    {activeConversation.contactName.charAt(0)}
                </div>
                <h3 className="font-semibold text-lg text-gray-800">{activeConversation.contactName}</h3>
              </div>
              <div className="flex-1 p-6 overflow-y-auto bg-gray-100">
                {activeConversation.messages.map(msg => (
                  <div key={msg.id} className={`flex mb-4 ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`rounded-lg px-4 py-2 max-w-md shadow-sm ${msg.sender === 'me' ? 'bg-burgundy-800 text-white' : 'bg-white text-gray-800'}`}>
                      <p>{msg.text}</p>
                      <span className={`text-xs mt-1 block ${msg.sender === 'me' ? 'text-burgundy-200' : 'text-gray-500'} text-left`}>{msg.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-white border-t border-gray-200">
                <form onSubmit={handleSendMessage} className="flex items-center">
                  <input type="text" 
                         value={newMessage}
                         onChange={(e) => setNewMessage(e.target.value)}
                         placeholder="اكتب رسالتك هنا..." 
                         className="flex-grow px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-burgundy-800" />
                  <button type="submit" className="mr-3 bg-burgundy-800 text-white p-3 rounded-full hover:bg-burgundy-900 transition-transform duration-200 ease-in-out transform hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                  </button>
                </form>
              </div>
            </>
          ) : (
             <div className="flex-1 flex items-center justify-center text-center text-gray-500 bg-gray-100">
                <div>
                    <h2 className="text-xl">الرجاء تحديد محادثة</h2>
                    <p>اختر محادثة من القائمة لعرض الرسائل.</p>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
