import Toast from 'react-native-toast-message';
import {baseChatApi} from '../redux/redux/base-api';
import {url} from '../constants/urls';

export const chatApi = baseChatApi.injectEndpoints({
  endpoints: build => ({
    getChatToken: build.mutation<any, Partial<any>>({
      query: ({userNameImmutable}) => {
        console.log('body: for  getChatToken user: ', userNameImmutable);
        return {
          url: url.sd.backendChatToken.replace(
            '{userNameImmutable}',
            userNameImmutable,
          ),
          method: 'GET',
        };
      },
      async onQueryStarted(_, {dispatch, queryFulfilled}) {
        try {
          const data = await queryFulfilled;
          console.log('data: ', data);
        } catch (err: any) {
          console.error('Error in getChatToken:', err);
        }
      },
    }),
  }),
  overrideExisting: true,
});
export const {useGetChatTokenMutation} = chatApi;
