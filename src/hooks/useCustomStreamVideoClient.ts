// import {useState, useEffect, useCallback, useRef} from 'react';
// import {
//   StreamVideo,
//   StreamVideoClient,
//   StreamVideoEvent,
//   User,
// } from '@stream-io/video-react-native-sdk';

// import {useAppSelector} from '../redux/redux/store';
// import {selectProfileData} from '../redux/redux/reducers/profile.slice';
// import {useGetChatTokenMutation} from '../service/chat.service';
// // import {STREAM_API_KEY} from '@env';
// import CustomAsyncStorage from '../service/customAsyncStorage';
// import {Constants} from '../constants/constants';

// export const useCustomStreamVideoClient = () => {
//   const {currentUser} = useAppSelector(selectProfileData);
//   const [client, setClient] = useState<StreamVideoClient | null>(null);
//   const [isInitializing, setIsInitializing] = useState(false);
//   const [error, setError] = useState<Error | null>(null);
//   const [serverChatToken, setServerChatToken] = useState<string | null>(null);
//   const prevUserIdRef = useRef<string | null>(null);

//   const tokenProvider = useCallback(async (): Promise<string> => {
//     const existingToken = await CustomAsyncStorage.getItem(
//       '@server_chat_token',
//     );
//     if (existingToken) {
//       return Promise.resolve(existingToken);
//     }

//     if (!currentUser?.userNameImmutable) {
//       console.error('❌ TokenProvider: User not authenticated');
//       throw new Error('User not authenticated');
//     }
//     throw new Error('Invalid token response');
//   }, []);

//   const initializeClient = useCallback(async () => {
//     console.log('🚀 InitializeClient: Starting client initialization...');
//     console.log(
//       '👤 InitializeClient: Current user:',
//       currentUser?.userNameImmutable,
//     );

//     if (!currentUser?.userNameImmutable) {
//       console.log(
//         '⚠️ InitializeClient: No user found, skipping initialization',
//       );
//       return;
//     }

//     setIsInitializing(true);
//     setError(null);
//     console.log('📊 InitializeClient: Set isInitializing to true');

//     try {
//       const userId = currentUser.userNameImmutable;
//       const userName = `${currentUser.firstName || ''} ${
//         currentUser.lastName || ''
//       }`.trim();

//       console.log(
//         '👤 InitializeClient: User details - ID:',
//         userId,
//         'Name:',
//         userName,
//       );

//       const user: User = {
//         id: userId,
//         name: userName,
//       };

//       console.log(
//         '🔧 InitializeClient: Creating StreamVideoClient with API key:',
//         Constants.env.STREAM_API_KEY,
//       );

//       const myClient = StreamVideoClient.getOrCreateInstance({
//         apiKey: Constants.env.STREAM_API_KEY,
//         user,
//         tokenProvider,
//         options: {
//           logLevel: Constants.env.ENV_NAME === 'development' ? 'debug' : 'warn',
//         },
//       });

//       console.log(
//         '✅ InitializeClient: StreamVideoClient created successfully',
//       );
//       setClient(myClient);
//       prevUserIdRef.current = userId;
//       console.log(
//         '📝 InitializeClient: Client state updated, prevUserIdRef set to:',
//         userId,
//       );
//     } catch (err) {
//       console.error('❌ InitializeClient: Initialization failed:', err);
//       setError(
//         err instanceof Error
//           ? err
//           : new Error('Failed to initialize Stream client'),
//       );
//     } finally {
//       setIsInitializing(false);
//       console.log('📊 InitializeClient: Set isInitializing to false');
//     }
//   }, [currentUser]);

//   const cleanupClient = useCallback(async () => {
//     console.log('🧹 CleanupClient: Starting cleanup...');

//     if (client) {
//       console.log('🔌 CleanupClient: Disconnecting existing client...');
//       try {
//         await client.disconnectUser();
//         console.log(
//           '✅ CleanupClient: Stream client disconnected successfully',
//         );
//       } catch (err) {
//         console.error(
//           '❌ CleanupClient: Error disconnecting Stream client:',
//           err,
//         );
//       } finally {
//         setClient(null);
//         prevUserIdRef.current = null;
//         console.log(
//           '📝 CleanupClient: Client state cleared, prevUserIdRef reset',
//         );
//       }
//     } else {
//       console.log('ℹ️ CleanupClient: No client to cleanup');
//     }
//   }, [client]);

//   // This is the key part - reconfigure when currentUser changes
//   useEffect(() => {
//     const currentUserId = currentUser?.userNameImmutable || null;
//     const prevUserId = prevUserIdRef.current;

//     console.log('🔄 UserEffect: User change detected');
//     console.log('👤 UserEffect: Current user ID:', currentUserId);
//     console.log('👤 UserEffect: Previous user ID:', prevUserId);
//     console.log('🔌 UserEffect: Client exists:', !!client);

//     // User logged out - cleanup
//     if (!currentUserId && prevUserId) {
//       console.log('🚪 UserEffect: User logged out, cleaning up...');
//       cleanupClient();
//       return;
//     }

//     // User logged in or changed - initialize/reinitialize
//     if (currentUserId && currentUserId !== prevUserId) {
//       console.log(
//         '🔄 UserEffect: User logged in or changed, reinitializing...',
//       );

//       // Clean up previous client if exists
//       if (client) {
//         console.log(
//           '🧹 UserEffect: Existing client found, cleaning up first...',
//         );
//         cleanupClient().then(() => {
//           console.log(
//             '✅ UserEffect: Cleanup complete, initializing new client...',
//           );
//           initializeClient();
//         });
//       } else {
//         console.log(
//           '🚀 UserEffect: No existing client, initializing directly...',
//         );
//         initializeClient();
//       }
//     } else if (currentUserId === prevUserId && currentUserId) {
//       console.log('ℹ️ UserEffect: Same user, no action needed');
//     }
//   }, [currentUser?.userNameImmutable, initializeClient, cleanupClient, client]);

//   useEffect(() => {
//     console.log(
//       '🎧 EventListeners: Setting up event listeners, client exists:',
//       !!client,
//     );

//     if (!client) return;

//     console.log('📡 EventListeners: Registering connection.ok listener');
//     const unsubscribeConnectionOk = client.on(
//       'connection.ok',
//       (event: StreamVideoEvent) => {
//         console.log(
//           '✅ StreamEvent: Connection established successfully',
//           event,
//         );
//       },
//     );

//     console.log('📡 EventListeners: Registering connection.error listener');
//     const unsubscribeConnectionError = client.on(
//       'connection.error',
//       (event: StreamVideoEvent) => {
//         console.error('❌ StreamEvent: Connection failed', event);
//         setError(new Error('Connection failed'));
//       },
//     );

//     return () => {
//       console.log('🧹 EventListeners: Cleaning up event listeners');
//       unsubscribeConnectionOk();
//       unsubscribeConnectionError();
//     };
//   }, [client]);

//   // Log state changes
//   useEffect(() => {
//     console.log('📊 StateChange: isInitializing changed to:', isInitializing);
//   }, [isInitializing]);

//   useEffect(() => {
//     console.log('📊 StateChange: error changed to:', error);
//   }, [error]);

//   useEffect(() => {
//     console.log('📊 StateChange: client changed, exists:', !!client);
//   }, [client]);

//   return {
//     client,
//     serverChatToken,
//     isInitializing,
//     error,
//     isConnected: client ? true : false,
//   };
// };
