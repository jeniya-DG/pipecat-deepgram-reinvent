import { useEffect } from 'react';

import type { PipecatBaseChildProps } from '@pipecat-ai/voice-ui-kit';
import {
  ConnectButton,
  ConversationPanel,
  EventsPanel,
  UserAudioControl,
  usePipecatEventStream,
} from '@pipecat-ai/voice-ui-kit';
import { RTVIEvent } from '@pipecat-ai/client-js';
import { usePipecatClient } from '@pipecat-ai/client-react';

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
    <div className="flex flex-col w-full h-full">
      <div className="flex items-center justify-between gap-4 p-4">
        <div />
        <div className="flex items-center gap-4">
          <UserAudioControl size="lg" />
          <ConnectButton
            size="lg"
            onConnect={handleConnect}
            onDisconnect={handleDisconnect}
          />
        </div>
      </div>
      <div className="flex-1 overflow-hidden px-4">
        <div className="h-full overflow-hidden">
          <ConversationPanel />
        </div>
      </div>
      <div className="h-96 overflow-hidden px-4 pb-4">
        <EventsPanel />
      </div>
    </div>
  );
};
