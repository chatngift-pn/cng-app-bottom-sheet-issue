import {Mutex} from 'async-mutex';
import {
  BaseQueryApi,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  retry,
} from '@reduxjs/toolkit/query/react';

// import {saveTokens, getToken, getRefreshToken, handleLogout} from './helper';
import {url} from '../../constants/urls';
import {baseQueryWithLogging} from '../../service/baseQueryWithLogging';
// import {resetStack} from '../../navigation/NavigationService';
// import {resetStack} from '../../navigation/navigationService';

/* Create a new mutex ->
      RTK Query documentation recommends using
      a mutex to prevent multiple requests for
      a new token */
const mutex = new Mutex();

// Base query for standard JSON APIs
const rawBaseQuery = fetchBaseQuery({
  baseUrl: url.base,
  credentials: 'include',
  prepareHeaders: async headers => {
    const token = ''
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
      headers.set('Content-Type', 'application/json');
    }
    return headers;
  },
});

// Base query for file uploads (FormData), which should not have Content-Type set manually
const rawBaseQueryUpload = fetchBaseQuery({
  baseUrl: url.base,
  prepareHeaders: async headers => {
    const token = ''
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

// Create logged versions of the base queries
const baseQuery = baseQueryWithLogging(rawBaseQuery, url.base);
const baseQueryUpload = baseQueryWithLogging(rawBaseQueryUpload, url.base);

const baseQueryWithReAuth = async (
  args: string | FetchArgs,
  api: BaseQueryApi,
  extraOptions: {headers?: any},
) => {
  // Wait until the mutex is available without locking it
  await mutex.waitForUnlock();

  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // Checking whether the mutex is locked
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();
      try {
        const refreshToken = ''
        if (refreshToken) {
          const refreshResult = await baseQuery(
            {
              url: '/auth/public/refresh-token',
              method: 'POST',
              body: {refreshToken},
            },
            api,
            extraOptions,
          );

          if (refreshResult.data) {
            const {accessToken} = refreshResult.data as {accessToken: string};
            const refresh_token = ''

            if (accessToken && refresh_token) {
              // await saveTokens({
              //   accessToken: accessToken,
              //   refreshToken: refresh_token,
              // });
              api.dispatch({
                type: 'auth/tokenReceived',
                payload: refreshResult.data,
              });

              // Retry the initial query after token refresh
              result = await baseQuery(args, api, extraOptions);
            } else {
              // NOTE: The login screen name might be different in your navigator
              // resetStack('Login');
              // handleLogout(api.dispatch);
            }
          } else {
            // resetStack('Login');
            // handleLogout(api.dispatch);
          }
        } else {
          // handleLogout(api.dispatch);
        }
      } finally {
        // Release must be called once the mutex should be released again
        release();
      }
    } else {
      // Wait until the mutex is available without locking it
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }

  return result;
};

const baseQueryUploadWithReAuth = async (
  args: string | FetchArgs,
  api: BaseQueryApi,
  extraOptions: {headers?: any},
) => {
  // Wait until the mutex is available without locking it
  await mutex.waitForUnlock();

  let result = await baseQueryUpload(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // Checking whether the mutex is locked
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();
      try {
        const refreshToken = ''
        if (refreshToken) {
          const refreshResult = await baseQuery(
            {
              url: '/auth/public/refresh-token',
              method: 'POST',
              body: {refreshToken},
            },
            api,
            extraOptions,
          );

          if (refreshResult.data) {
            const {accessToken} = refreshResult.data as {accessToken: string};
            const refresh_token = ''

            if (accessToken && refresh_token) {
              // await saveTokens({
              //   accessToken: accessToken,
              //   refreshToken: refresh_token,
              // });
              api.dispatch({
                type: 'auth/tokenReceived',
                payload: refreshResult.data,
              });
              result = await baseQueryUpload(args, api, extraOptions);
            } else {
              // resetStack('Login');
              // handleLogout(api.dispatch);
            }
          } else {
            // resetStack('Login');
            // handleLogout(api.dispatch);
          }
        }
      } finally {
        release();
      }
    }
  }
  return result;
};

const retryConfig = {
  maxRetries: 2,
  retryCondition: (error: any) => {
    const shouldRetry =
      error.status === 'PARSING_ERROR' &&
      error.data?.includes('FUNCTION_INVOCATION_FAILED');
    if (shouldRetry) {
      console.log(
        'Retrying due to PARSING_ERROR with FUNCTION_INVOCATION_FAILED',
      );
    }
    return shouldRetry;
  },
};

const baseQueryWithReAuthAndRetries = retry(baseQueryWithReAuth, retryConfig);
const baseQueryUploadWithReAuthAndRetries = retry(
  baseQueryUploadWithReAuth,
  retryConfig,
);

export const baseAuthApi = createApi({
  reducerPath: 'authApi',
  baseQuery: baseQuery,
  tagTypes: ['Auth'],
  endpoints: () => ({}),
});

export const basePostApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: baseQueryWithReAuthAndRetries,
  tagTypes: ['Posts', 'Discussions'],
  endpoints: () => ({}),
});

export const baseStorieApi = createApi({
  reducerPath: 'storieApi',
  baseQuery: baseQueryWithReAuthAndRetries,
  tagTypes: ['Stories'],
  endpoints: () => ({}),
});

export const baseSocialMediaApi = createApi({
  reducerPath: 'socialMediaApi',
  baseQuery: baseQueryWithReAuthAndRetries,
  tagTypes: ['SocialMedia', 'FollowStatus'],
  endpoints: () => ({}),
});

export const baseProfileApi = createApi({
  reducerPath: 'profileApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['Profile'],
  endpoints: () => ({}),
});
export const baseChatApi = createApi({
  reducerPath: 'chatApi',
  baseQuery: baseQueryWithReAuthAndRetries,
  tagTypes: ['Chat'],
  endpoints: () => ({}),
});

export const baseHotelApi = createApi({
  reducerPath: 'hotelApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['Hotel'],
  endpoints: () => ({}),
});

export const baseFashionApi = createApi({
  reducerPath: 'fashionApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['FashionProduct'],
  endpoints: () => ({}),
});

export const baseFashionOrderApi = createApi({
  reducerPath: 'fashionOrderApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['FashionOrder', 'Wishlist'],
  endpoints: () => ({}),
});

export const baseWishlistApi = createApi({
  reducerPath: 'WishlistApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['Wishlist', 'WishlistNotification'],
  endpoints: () => ({}),
});

export const baseFashionCartApi = createApi({
  reducerPath: 'fashionCartApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['FashionCart'],
  endpoints: () => ({}),
});

export const baseAddressApi = createApi({
  reducerPath: 'addressApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['Address'],
  endpoints: () => ({}),
});

export const basePaymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['Payment'],
  endpoints: () => ({}),
});

export const baseGiftApi = createApi({
  reducerPath: 'giftApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['Gift'],
  endpoints: () => ({}),
});

export const baseUploadMediaApi = createApi({
  reducerPath: 'uploadApi',
  baseQuery: baseQueryUploadWithReAuth,
  tagTypes: ['UploadMedia'],
  endpoints: () => ({}),
});
