import { env } from '../../env';

export const url = {
  base: env.API_BASE,

  // aws_base: 'https://xbxsfekcmf.execute-api.eu-central-1.amazonaws.com/',
  // cng_aws_base: 'https://bhwayr68q4.execute-api.eu-central-1.amazonaws.com/dev',
  // upload_base: 'https://cng-be-dev-open.s3.eu-central-1.amazonaws.com/',
  // // This is the base URL for the shared user profile upload
  // user_profile_image: 'https://kv3p5yklya6ath7jm4g45uk4ru0eiegr.lambda-url.eu-central-1.on.aws/',
  // auth: {
  //   login: '/api/auth/public/login',
  //   signUp: '/api/auth/public/register',
  //   // forgotPassword: '/api/auth/public/reset-pwd-otp',
  //   // verifyOTP: '/api/auth/public/verify-pwd-otp',
  //   // resetPassword: '/api/auth/public/reset-password',
  //   // changePassword: '/api/auth/public/change-pwd',
  //   // verifyEmail: '/api/auth/public/verify-email-otp',
  //   // sendEmailVerifyOtp: '/api/auth/public/reset-email-otp',

  //   // password OTP
  //   resetPasswordOTP: '/api/auth/public/reset-pwd-otp',
  //   verifyPasswordOTP: '/api/auth/public/verify-pwd-otp',

  //   // email verification
  //   resetEmailOTP: '/api/auth/public/reset-email-otp',
  //   verifyEmailOTP: '/api/auth/public/verify-email-otp',

  //   // others
  //   resetPassword: '/api/auth/public/reset-password',
  //   changePassword: '/api/auth/public/change-pwd',

  //   // app update
  //   checkUpdate: '/api/auth/public/check-update',
  // },
  // shared: {
  //   saveFCMToken: '/api/shared/public/notification/saveFCMToken', // POST
  //   keypadGifs: '/api/shared/public/keypad',
  // },
  // story: {
  //   dashboardStories: '/api/story/auth/dashboardStories',
  //   addChunkV2: '/api/story/auth/addChunkV2',
  //   reaction: '/api/story/auth/reaction',
  //   markRead: '/api/story/auth/view',
  //   viewers: '/api/story/auth/viewers/{storyId}/{chunkId}',
  //   reactioners: '/api/story/auth/likers/{storyId}/{chunkId}',
  //   didILike: '/api/story/auth/didILike',
  //   deleteChunk: '/api/story/auth/removeChunk',
  //   memory: '/api/story/auth/memory',
  // },
  sd: {
    // profile: '/api/shared/public/open_profiles',
    // searchProfile: '/api/shared/public/open_profileSearch',
    // smUserSuggestions: '/api/shared/auth/stream/user-suggestions',

    // uploadImage: 'dev/uploadImage',
    // uploadImageAws: '/auth/uploadImage', // <-- TODO: remove it its not used
    // presignedUrl: '/auth/pre-signed-url',
    // updateProfile: '/api/shared/public/profile',
    backendChatToken: '/api/shared/public/stream/get-chat-token/{userNameImmutable}',

    // stream: {
    //   profile: '/api/shared/public/stream/profile/{userNameImmutable}',
    // },

    // createPaymentIntent: '/api/shared/public/createIntent',
    // paymentMethods: '/api/shared/public/paymentMethods?userId={userId}',

    // address: {
    //   create: '/api/shared/public/address?userId={userId}', // POST
    //   get: '/api/shared/public/address?userId={userId}', // GET
    //   update: '/api/shared/public/address/{addressId}?userId={userId}', // PUT
    //   markPrimary: '/api/shared/public/address/markPrimary', // PUT
    //   delete: '/api/shared/public/address/{addressId}?userId={userId}', // DELETE
    // },
    // generateConstant: '/api/generateConstant',
  },
  // sm: {
  //   uploadFeedMedia: '/api/sm/auth/feeds/media/upload',
  //   timeline: '/api/sm/auth/timeline',
  //   profileFeeds: '/api/sm/auth/users/{userId}/feeds',

  //   likeFeed: '/api/sm/auth/feeds/{feedId}/like',
  //   commmentOnFeed: '/api/sm/auth/feeds/{feedId}/comment',
  //   postFeed: '/api/sm/auth/feeds',

  //   toggleFollowUser: '/api/sm/auth/{followedImmutable}/toggle-follow',
  //   isFollowedByMe: '/api/sm/auth/isFollowedByMe',
  // },
  // ec: {
  //   base: '/api/ec/auth',
  //   autoSuggest: '/api/ec/auth/autoSuggest',
  //   search: '/api/ec/auth/search',
  //   getAllProducts: '/api/ec/auth/getAll',
  //   getProductById: '/api/ec/auth/{id}/get',
  //   getGroupProductsById: '/api/ec/auth/{id}/getGroup',
  //   getBanners: '/api/ec/auth/banners',
  //   getProductDeliveryPolicy: '/api/ec/auth/{productId}/policy',
  //   getShowroomData: '/api/ec/auth/showroom/{section}/{gender}',
  //   getRecommended: '/api/ec/auth/recommend',

  //   cart: {
  //     getCartList: '/api/ec/auth/cart',
  //     addCartItem: '/api/ec/auth/addToCart',
  //     updateCartItem: '/api/ec/auth/updateCart/{id}',
  //     updateQuantity: '/api/ec/auth/updateQuantity',
  //     deleteCartItem: '/api/ec/auth/{id}/removeFromCart',
  //   },
  //   order: {
  //     createPurchaseOrder: '/api/ec/auth/createPurchaseOrder',
  //     createGiftOrder: '/api/ec/auth/createGiftOrder',
  //     orderHistory: '/api/ec/auth/order/history',
  //     addAddressToOrder: '/api/ec/auth/order/address',
  //     getOrder: '/api/ec/auth/order/{id}',
  //     getOrderInfo: '/api/ec/auth/orderInfo/{id}',
  //     getInvoice: '/api/ec/auth/getInvoice/{id}',
  //     cartToOrder: '/api/ec/auth/cartToOrder',
  //   },
  //   gift: {
  //     getGift: '/api/ec/auth/gift/{giftId}', // GET

  //     // sender
  //     sentGifts: '/api/ec/auth/gift/senders-list', // GET
  //     sendGift: '/api/ec/auth/gift/send', // POST

  //     // receiver
  //     giftList: '/api/ec/auth/gift/receiver-gift-notifiation', //GET
  //     action: '/api/ec/auth/gift/receiver-action', // PUT
  //   },
  //   wishlist: {
  //     getWishlists: '/api/ec/auth/getWishlists/{userId}', // GET
  //     getOneWishlist: '/api/ec/auth/getOneWishlist/{wishlistId}', // GET
  //     deleteWishlist: '/api/ec/auth/deleteWishlist/{wishlistId}', // DELETE
  //     viewRequest: '/api/ec/auth/wishlist/sendViewRequest/{wishlistId}', // POST
  //     createWishlist: '/api/ec/auth/createWishlist', // POST
  //     addToWishlist: '/api/ec/auth/addProduct/{wishlistId}/{productId}', // POST
  //     wishlistNotifications: '/api/ec/auth/wishlist/wishlist-notification', // GET
  //     viewRequestAction: '/api/ec/auth/wishlist/viewRequestAction/{requestId}/{action}', // PUT
  //     cancelRequest: '/api/ec/auth/wishlist/viewRequest/{requestId}/cancel', // PUT
  //   },
  // },
  // ht: {},
  // tv: {},
};
// https://bhwayr68q4.execute-api.eu-central-1.amazonaws.com/staging/auth/uploadImage
