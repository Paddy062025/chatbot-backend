import React from 'react';

interface MessageProps {
  message: {
    id: string;
    text: string;
    isBot: boolean;
    timestamp: Date;
    sender?: string;
  };
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const { text, isBot, sender } = message;

  return (
    <div className={`flex items-start space-x-3 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isBot 
          ? 'bg-gray-600 text-white' 
          : 'bg-blue-500 text-white'
      }`}>
        <span className="text-xs font-medium">
          {isBot ? 'S' : sender?.charAt(0) || 'U'}
        </span>
      </div>

      {/* Message Content */}
      <div className={`flex flex-col max-w-sm lg:max-w-md ${isBot ? '' : 'items-end'}`}>
        {/* Sender Name */}
        <span className={`text-xs text-gray-500 mb-1 ${isBot ? 'text-left' : 'text-right'}`}>
          {sender || (isBot ? 'Support Bot' : 'You')}
        </span>
        
        {/* Message Bubble */}
        <div className={`rounded-lg px-4 py-3 ${
          isBot 
            ? 'bg-gray-100 text-gray-900' 
            : 'bg-blue-500 text-white'
        }`}>
          <p className="text-sm leading-relaxed">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default Message;

