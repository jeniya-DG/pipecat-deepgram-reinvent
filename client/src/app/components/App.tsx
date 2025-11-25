import { useEffect } from 'react';
import Image from 'next/image';

import type { PipecatBaseChildProps } from '@pipecat-ai/voice-ui-kit';
import {
  ConnectButton,
  ConversationPanel,
  UserAudioControl,
  usePipecatEventStream,
} from '@pipecat-ai/voice-ui-kit';
import { RTVIEvent } from '@pipecat-ai/client-js';
import { usePipecatClient } from '@pipecat-ai/client-react';
import { DatabasePanel } from './DatabasePanel';

export const App = ({
  client,
  handleConnect,
  handleDisconnect,
}: PipecatBaseChildProps) => {
  const pcClient = usePipecatClient();

  useEffect(() => {
    client?.initDevices();
  }, [client]);

  usePipecatEventStream({
    includeEvents: [RTVIEvent.BotDisconnected],
    onEvent: async () => {
      // Disconnect the client when bot disconnects
      await pcClient?.disconnect();
    },
  });

  return (
    <div className="flex flex-col w-full h-full" style={{ 
      background: 'linear-gradient(135deg, #0a0a0a 0%, #18181b 100%)'
    }}>
      {/* Header - Deepgram Style: Minimal with border */}
      <div className="flex items-center justify-between gap-6 px-10 py-5" style={{ 
        background: 'linear-gradient(180deg, #000000 0%, #0a0a0a 100%)',
        borderBottom: '1px solid rgba(113, 113, 122, 0.2)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
      }}>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-xl font-bold text-white tracking-tight">
              RxConnect
            </h1>
            <p className="text-xs" style={{ color: '#71717a' }}>
              Real-time voice assistant for prescription management
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <UserAudioControl size="lg" />
          <div className="connect-button-wrapper">
            <ConnectButton
              size="lg"
              onConnect={handleConnect}
              onDisconnect={handleDisconnect}
            />
          </div>
        </div>
      </div>

      {/* Main Content Split View - Deepgram Style: Minimal */}
      <div className="flex flex-1 overflow-hidden gap-4 p-4">
        {/* Left: Database Panel - 45% width */}
        <div className="h-full overflow-hidden rounded-lg" style={{ 
          width: '50%',
          minWidth: '780px',
          border: '1px solid rgba(113, 113, 122, 0.2)',
          background: '#000000'
        }}>
          <DatabasePanel />
        </div>

        {/* Right: Conversation Area - 55% width */}
        <div className="flex-1 flex flex-col overflow-hidden gap-4">
          <div className="flex-1 overflow-hidden rounded-lg" style={{
            background: '#18181b',
            border: '1px solid rgba(113, 113, 122, 0.2)'
          }}>
            <ConversationPanel noMetrics />
          </div>

          {/* Tips Section - Enhanced visibility */}
          <div className="px-6 py-4 rounded-lg" style={{
            background: 'linear-gradient(135deg, #18181b 0%, #27272a 100%)',
            border: '1px solid rgba(217, 70, 239, 0.2)',
            boxShadow: '0 0 20px rgba(217, 70, 239, 0.1)'
          }}>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{
                background: 'rgba(217, 70, 239, 0.1)',
                border: '1px solid rgba(217, 70, 239, 0.3)'
              }}>
                <span className="text-lg">💡</span>
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium mb-1" style={{ color: '#d946ef' }}>
                  Quick Tip
                </p>
                <p className="text-sm" style={{ color: '#e4e4e7' }}>
                  Use the database panel to find Member IDs and Order IDs for testing with the voice assistant
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Powered By Footer */}
      <div className="px-8 py-10" style={{ 
        background: '#0a0a0a',
        borderTop: '1px solid rgba(113, 113, 122, 0.2)'
      }}>
        <div className="flex items-center justify-center gap-8" style={{ minHeight: '40px' }}>
          <a 
            href="https://deepgram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-all hover:scale-105 flex items-center"
          >
            <Image 
              src="/deepgram.svg" 
              alt="Deepgram" 
              width={125}
              height={32}
              className="object-contain"
              style={{ height: '32px', display: 'block' }}
              priority
            />
          </a>
          <span className="text-2xl font-light flex items-center" style={{ color: '#71717a' }}>×</span>
          <a 
            href="https://pipecat.ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-all hover:scale-105 flex items-center"
          >
            <Image 
              src="/pipecat-2.png" 
              alt="Pipecat" 
              width={140}
              height={36}
              className="object-contain"
              style={{ height: '36px', display: 'block' }}
              priority
            />
          </a>
          <span className="text-2xl font-light flex items-center" style={{ color: '#71717a' }}>×</span>
          <a 
            href="https://aws.amazon.com/sagemaker/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-all hover:scale-105 flex items-center"
          >
            <Image 
              src="/aws-2.png" 
              alt="AWS" 
              width={60}
              height={26}
              className="object-contain"
              style={{ height: '26px', display: 'block' }}
              priority
            />
          </a>
        </div>
      </div>
    </div>
  );
};
