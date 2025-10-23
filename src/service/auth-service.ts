import {baseAuthApi} from '../redux/redux/base-api';
import {setForgotPasswordData} from '../redux/redux/reducers/auth.slice';
import {url} from '../constants/urls';
import {Toaster} from '../utils/Toaster';

export const authApi = baseAuthApi.injectEndpoints({
  endpoints: build => ({
    signIn: build.mutation<any, Partial<any>>({
      query: body => {
        return {
          url: url.auth.login,
          method: 'POST',
          body,
        };
      },
    }),
    signUp: build.mutation<any, Partial<any>>({
      query(body) {
        return {
          url: url.auth.signUp,
          method: 'POST',
          body,
        };
      },
    }),
    // sendReset: build.mutation<any, Partial<any>>({
    //   query(body) {
    //     // console.log({body});
    //     return {
    //       url: url.auth.resetEmailOTP,
    //       method: 'POST',
    //       body,
    //     };
    //   },
    //   async onQueryStarted(_, {dispatch, queryFulfilled}) {
    //     try {
    //       const response = await queryFulfilled;
    //       dispatch(setForgotPasswordData(response.data.resetToken));

    //       // console.log({response});
    //       // Toast.show({
    //       //   type: 'success',
    //       //   text2: response.data.message,
    //       // });
    //     } catch (err: any) {
    //       // Toaster.error(
    //       //   'Error',
    //       //   !Array.isArray(err?.error?.data?.msg)
    //       //     ? err?.error?.data?.msg
    //       //     : 'Failed',
    //       // );
    //     }
    //   },
    // }),
    // forgotPasswordVerifyOTP: build.mutation<any, Partial<any>>({
    //   query(body) {
    //     return {
    //       url: url.auth.verifyOTP,
    //       method: 'POST',
    //       body,
    //     };
    //   },
    //   async onQueryStarted(_, {dispatch, queryFulfilled}) {
    //     try {
    //       const response = await queryFulfilled;
    //       dispatch(setForgotPasswordData(response.data.token));
    //       console.log({response});
    //       // Toast.show({
    //       //   type: 'success',
    //       //   text2: response.data.message,
    //       // });
    //     } catch (err: any) {
    //       console.log({err});
    //       // Toast.show({
    //       //   type: 'error',
    //       //   text2: !Array.isArray(err?.error?.data?.msg)
    //       //     ? err?.error?.data?.msg
    //       //     : 'Failed',
    //       // });
    //     }
    //   },
    // }),
    resetPassword: build.mutation<any, Partial<any>>({
      query(body) {
        return {
          url: url.auth.resetPassword,
          method: 'POST',
          body,
        };
      },
    }),

    changePassword: build.mutation<any, Partial<any>>({
      query(body) {
        return {
          url: url.auth.changePassword,
          method: 'POST',
          body,
        };
      },
    }),
    checkUpdate: build.mutation<any, {version: string; platform: string}>({
      query({version, platform}) {
        return {
          url: `${url.auth.checkUpdate}?version=${encodeURIComponent(
            version,
          )}&platform=${encodeURIComponent(platform)}`,
          method: 'GET',
        };
      },
    }),
  }),

  overrideExisting: true,
});

export const {
  useSignInMutation,
  useSignUpMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useCheckUpdateMutation,
} = authApi;
