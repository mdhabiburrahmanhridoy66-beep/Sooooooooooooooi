
import React from 'react';
import { Message, Role } from '../types';

interface TerminalMessageProps {
  message: Message;
}

const TerminalMessage: React.FC<TerminalMessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;
  const isSystem = message.role === Role.SYSTEM;

  const getPrefix = () => {
    if (isUser) return 'user@darknet:~$ ';
    if (isSystem) return '[SYSTEM]: ';
    return 'NEO_CYPHER@node-01:~$ ';
  };

  const getColorClass = () => {
    if (isUser) return 'text-cyan-400';
    if (isSystem) return 'text-amber-500 font-bold';
    return 'text-green-500';
  };

  return (
    <div className="mb-4 animate-in fade-in slide-in-from-left-2 duration-300">
      <div className="flex flex-col">
        <span className={`${getColorClass()} text-xs opacity-70 mb-1`}>
          {getPrefix()}
          <span className="text-[10px] ml-2 font-light opacity-50">
            {new Date(message.timestamp).toLocaleTimeString()}
          </span>
        </span>
        <div className={`whitespace-pre-wrap ${isUser ? 'text-white/90' : 'text-green-400'}`}>
          {message.text}
        </div>
      </div>
    </div>
  );
};

export default TerminalMessage;
