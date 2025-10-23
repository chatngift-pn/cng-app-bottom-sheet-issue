import {Platform} from 'react-native';
import {baseAuthApi} from '../redux/redux/base-api';
import {url} from '../constants/urls';

export const generalApi = baseAuthApi.injectEndpoints({
  endpoints: build => ({
    saveFCMToken: build.mutation<any, {userId: string; fcmToken: string}>({
      query: body => ({
        url: url.shared.saveFCMToken,
        method: 'POST',
        body: {...body, platform: Platform.OS},
      }),
    }),
    keypadGifs: build.mutation<
      any,
      {
        type: string;
        event: string;
        page: number;
        per_page: number;
        userNameImmutable: string;
        q?: string;
      }
    >({
      query: ({
        type = 'gifs',
        event = 'trending',
        page = 1,
        per_page = 20,
        userNameImmutable,
        q,
      }) => {
        const params = new URLSearchParams({
          type,
          event,
          page: page.toString(),
          customer_id: userNameImmutable,
          per_page: per_page.toString(),
        });
        if (q) {
          params.append('q', q);
        }
        return {
          url: `${url.shared.keypadGifs}?${params.toString()}`,
          method: 'GET',
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {useSaveFCMTokenMutation, useKeypadGifsMutation} = generalApi;
