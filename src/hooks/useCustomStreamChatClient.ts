import {useEffect, useState} from 'react';
import {StreamChat} from 'stream-chat';
import {store, useAppDispatch, useAppSelector} from '../redux/redux/store';
import {selectProfileData} from '../redux/redux/reducers/profile.slice';
// import {STREAM_API_KEY} from '@env';
import {setUnreadCount} from '../redux/redux/reducers/unreadSlice';
import CustomAsyncStorage from '../service/customAsyncStorage';
import {chatApi} from '../service/chat.service';
import {Constants} from '../constants/constants';

export const useCustomStreamChatClient = () => {
  const dispatch = useAppDispatch();
  const {currentUser} = useAppSelector(selectProfileData);
  const userId = currentUser?.userNameImmutable;

  console.log(
    '[useCustomStreamChatClient] Initializing hook. User ID:',
    userId,
  );

  const [client, setClient] = useState<StreamChat | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let didUnmount = false;
    console.log(
      '[useCustomStreamChatClient] Effect triggered for user:',
      userId,
    );

    const init = async () => {
      console.log('[useCustomStreamChatClient] Initialization started');
      setIsLoading(true);
      setError(null);

      // No user -> ensure client is disconnected and cleared
      if (!userId) {
        console.log('[useCustomStreamChatClient] No user ID - cleaning up');
        try {
          const maybe = StreamChat.getInstance(Constants.env.STREAM_API_KEY);

          if (maybe?.userID) {
            console.log(
              '[useCustomStreamChatClient] Disconnecting existing user',
            );
            await maybe.disconnectUser();
          }
        } catch (e) {
          console.warn(
            '[useCustomStreamChatClient] Failed to disconnect on logout',
            e,
          );
        }
        if (!didUnmount) {
          console.log('[useCustomStreamChatClient] Setting null client');
          setClient(null);
          setIsLoading(false);
        }
        return;
      }

      try {
        console.log(
          '[useCustomStreamChatClient] Attempting to get token from storage',
        );
        let token = (await CustomAsyncStorage.getItem('@server_chat_token')) as
          | string
          | null;

        console.log('[useCustomStreamChatClient] Getting StreamChat instance');
        const sc = StreamChat.getInstance(Constants.env.STREAM_API_KEY);
        setClient(sc);
        // Only fetch a new token if one doesn't exist in storage.
        // This avoids triggering the re-auth flow on every app start.
        if (!token) {
          console.log(
            '[useCustomStreamChatClient] No stored token - fetching new one',
          );
          const tokenResponse = await store
            .dispatch(
              chatApi.endpoints.getChatToken.initiate({
                userNameImmutable: userId,
              }),
            )
            .unwrap();
          token = tokenResponse.data;

          if (token) {
            console.log(
              '[useCustomStreamChatClient] Saving new token to storage',
            );
            await CustomAsyncStorage.setItem('@server_chat_token', token);
          }
        } else {
          console.log('[useCustomStreamChatClient] Using stored chat token.');
        }

        if (!token) {
          throw new Error('Chat token is missing and could not be fetched.');
        }

        // Ensure singleton exists

        const needsConnect = !sc.userID || sc.userID !== userId;
        console.log(
          `[useCustomStreamChatClient] Needs connection: ${needsConnect}. Current user: ${sc.userID}, Required user: ${userId}`,
        );

        if (needsConnect) {
          if (sc.userID) {
            console.log(
              '[useCustomStreamChatClient] Disconnecting previous user',
            );
            try {
              await sc.disconnectUser();
            } catch (e) {
              console.warn(
                '[useCustomStreamChatClient] Error disconnecting previous user',
                e,
              );
            }
          }
          console.log('[useCustomStreamChatClient] Connecting new user');
          await sc.connectUser({id: userId}, token);
        } else {
          console.log(
            '[useCustomStreamChatClient] Already connected to correct user',
          );
        }

        if (!didUnmount) {
          console.log('[useCustomStreamChatClient] Updating client state');
          setClient(sc);
          if (sc.user?.total_unread_count !== undefined) {
            console.log(
              `[useCustomStreamChatClient] Setting unread count: ${sc.user.total_unread_count}`,
            );
            dispatch(setUnreadCount(sc.user.total_unread_count));
          }
        }
      } catch (e: any) {
        console.error('[useCustomStreamChatClient] Initialization error:', e);
        if (!didUnmount) {
          const errorMsg = e?.message ?? 'Failed to initialize chat client';
          console.log(`[useCustomStreamChatClient] Setting error: ${errorMsg}`);
          setError(errorMsg);
        }
      } finally {
        if (!didUnmount) {
          console.log('[useCustomStreamChatClient] Initialization complete');
          setIsLoading(false);
        }
      }
    };

    init();

    return () => {
      console.log('[useCustomStreamChatClient] Cleanup effect');
      didUnmount = true;
    };
  }, [userId, dispatch]);

  // Listens for real-time events to update the unread count.
  useEffect(() => {
    if (!client || !client.userID) {
      return;
    }

    console.log(
      '[useCustomStreamChatClient] Attaching event listeners for unread count.',
    );

    const handleEvent = (event: any) => {
      // The total_unread_count can be on the event directly or inside the user object.
      const newUnreadCount =
        event.total_unread_count ?? event.user?.total_unread_count;

      if (newUnreadCount !== undefined) {
        console.log(
          `[useCustomStreamChatClient] Event '${event.type}' received. New unread count: ${newUnreadCount}`,
        );
        dispatch(setUnreadCount(newUnreadCount));
      }
    };

    // Listen to all events that can affect the unread count.
    const listeners = [
      client.on('notification.message_new', handleEvent),
      client.on('notification.mark_read', handleEvent),
      client.on('user.updated', handleEvent),
    ];

    return () => {
      console.log('[useCustomStreamChatClient] Cleaning up event listeners.');
      listeners.forEach(listener => listener.unsubscribe());
    };
  }, [client, dispatch]);

  console.log(
    `[useCustomStreamChatClient] Returning state - isLoading: ${isLoading}, error: ${error}, isConnected: ${!!client?.userID}`,
  );

  return {
    client,
    isLoading,
    error,
    isConnected: !!client?.userID,
  } as const;
};
