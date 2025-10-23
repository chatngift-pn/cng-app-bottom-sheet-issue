import React, { useState, useEffect, useRef } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { MenuProvider } from 'react-native-popup-menu';
import { Channel as ChannelType, StreamChat } from 'stream-chat';
import { Channel, ChannelList, Chat, MessageInput, MessageList, OverlayProvider } from 'stream-chat-react-native';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { configureStore } from '@reduxjs/toolkit';
import { constants } from './t';
import { Text, View, AppState, AppStateStatus } from 'react-native';
import { env } from './env';
import { url } from './src/constants/urls';

// Create chat API slice with detailed logging
const chatApi = createApi({
  reducerPath: 'chatApi',
  baseQuery: fetchBaseQuery({
    baseUrl: env.API_BASE,
    prepareHeaders: headers => {
      console.log('🔧 [API] Preparing headers....');
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: builder => ({
    getChatToken: builder.mutation({
      query: ({ userNameImmutable }) => {
        console.log('body: for  getChatToken user: ', userNameImmutable);
        return {
          url: url.sd.backendChatToken.replace('{userNameImmutable}', userNameImmutable),
          method: 'GET',
        };
      },

      transformResponse: (response, meta) => {
        console.log('📥 [API RESPONSE SUCCESS] getChatToken:', {
          response: response,
          status: meta?.response?.status,
          headers: meta?.response?.headers,
          timestamp: new Date().toISOString(),
        });
        return response;
      },
      transformErrorResponse: (response, meta) => {
        console.log('❌ [API RESPONSE ERROR] getChatToken:', {
          error: response,
          status: meta?.response?.status,
          headers: meta?.response?.headers,
          timestamp: new Date().toISOString(),
        });
        return response;
      },
    }),
  }),
});

// Create store in the same file with middleware logging
const store = configureStore({
  reducer: {
    [chatApi.reducerPath]: chatApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        warnAfter: 100,
      },
    })
      .concat(chatApi.middleware)
      .concat(storeAPI => next => action => {
        if (action.type.startsWith('chatApi/')) {
          console.log('🔄 [REDUX ACTION]', {
            type: action.type,
            payload: action.payload,
            timestamp: new Date().toISOString(),
          });
        }
        return next(action);
      }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

const client = StreamChat.getInstance(constants.key);

// Extract the hook from the API
const { useGetChatTokenMutation } = chatApi;

// Chat component that uses Redux hooks
function ChatWrapper() {
  const [channel, setChannel] = useState<ChannelType>();
  const [isUserConnected, setIsUserConnected] = useState(false);
  const [getChatToken, { isLoading, error, data }] = useGetChatTokenMutation();
  const appState = useRef(AppState.currentState);
  const isUnmounted = useRef(false);

  // Track app state to prevent cleanup after unmount
  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      console.log('📱 [APP STATE]', { from: appState.current, to: nextAppState });

      if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        console.log('🔄 [APP] App came to foreground');
      } else if (nextAppState.match(/inactive|background/)) {
        console.log('⏸️ [APP] App going to background');
      }

      appState.current = nextAppState;
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      console.log('🗑️ [APP STATE] Removing app state listener');
      subscription.remove();
    };
  }, []);

  // Log hook state changes
  useEffect(() => {
    console.log('🎣 [HOOK STATE] getChatToken:', {
      isLoading,
      error,
      data,
      timestamp: new Date().toISOString(),
    });
  }, [isLoading, error, data]);

  useEffect(() => {
    const initChat = async () => {
      try {
        console.log('🚀 [CHAT INIT] Starting chat initialization...');

        const chatTokenResponse = await getChatToken({
          userNameImmutable: 'mannu_m1_2',
        }).unwrap();

        console.log('✅ [CHAT INIT] Token received:', chatTokenResponse);

        const chatToken = chatTokenResponse.data;
        if (!chatToken) {
          throw new Error('Failed to retrieve chat token.');
        }

        console.log('🔑 [CHAT INIT] Chat token saved:', chatToken);

        // Connect user with actual token
        console.log('🔌 [CHAT INIT] Connecting to Stream Chat...');
        await client.connectUser(
          {
            id: 'mannu_m1_2',
            name: 'Mannu M1 2',
          },
          chatToken,
        );

        setIsUserConnected(true);
        console.log('✅ [CHAT INIT] User connected successfully');

        // Log Stream Chat client state
        console.log('💬 [STREAM CLIENT] Client state:', {
          userID: client.userID,
          user: client.user,
          connected: client.connected,
        });
      } catch (error) {
        if (isUnmounted.current) {
          console.log('🚫 [CHAT INIT] Skipping error - component unmounted');
          return;
        }
        console.error('❌ [CHAT INIT] Failed to initialize chat:', {
          error: error,
          message: error.message,
          stack: error.stack,
          timestamp: new Date().toISOString(),
        });
      }
    };

    initChat();

    return () => {
      console.log('🧹 [CHAT CLEANUP] Starting cleanup...');
      isUnmounted.current = true;

      // Check if React context is still available before disconnecting
      if (AppState.currentState !== 'background' && AppState.currentState !== 'inactive') {
        try {
          console.log('🔌 [CHAT CLEANUP] Disconnecting user...');
          client.disconnectUser();
          console.log('✅ [CHAT CLEANUP] User disconnected successfully');
        } catch (cleanupError) {
          console.log('⚠️ [CHAT CLEANUP] Safe cleanup - React context already destroyed');
        }
      } else {
        console.log('⏸️ [CHAT CLEANUP] Skipping disconnect - app in background');
      }
    };
  }, []);

  const filters = { members: { $in: ['mannu_m1_2'] } };
  const sort = { last_updated: -1 };
  const options = { limit: 20, messages_limit: 30 };

  return (
    <OverlayProvider>
      <Chat client={client}>
        {!isUserConnected ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Connecting to chat...</Text>
            {isLoading && <Text>Loading token...</Text>}
            {error && <Text>Error: {JSON.stringify(error)}</Text>}
          </View>
        ) : channel ? (
          <Channel channel={channel} keyboardVerticalOffset={0}>
            <MessageList />
            <MessageInput />
          </Channel>
        ) : (
          <ChannelList filters={filters} sort={sort} options={options} onSelect={setChannel} />
        )}
      </Chat>
    </OverlayProvider>
  );
}

// Main App component wrapped with Provider
const App = () => {
  console.log('🏁 [APP] App component mounted');

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <MenuProvider>
          <ChatWrapper />
        </MenuProvider>
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;
