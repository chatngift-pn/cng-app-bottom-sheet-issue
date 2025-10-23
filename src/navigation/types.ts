/* eslint-disable @typescript-eslint/no-explicit-any */
import { DrawerScreenProps } from '@react-navigation/drawer';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { StackNavigationProp } from '@react-navigation/stack';

export type RootNavigatorParamList = {
  AuthStack:
    | {
        isFirstLaunch: boolean;
      }
    | undefined;
  AppStack: undefined;
  Home: undefined;
  CameraCaptureScreen: undefined;
};

export type MainNavigatorParamList = {
  Home: undefined;
  StoriesHome: undefined;
  '24Stories': undefined;
  CameraCaptureScreen: undefined;
  AddMoment: undefined;
  MemoriesViewScreen: undefined;
  WishListDetails: undefined;
  Settings: undefined;
  WishListItemPaymentDetails: undefined;
  WishListItemGroupPayments: undefined;
  AddParticipantsScreen: undefined;
  WishListItemDetails: undefined;
  FashionFilter: undefined;
  SearchResults: { query: string; section: string };
  ViewAllItems: undefined;
  ShopProductDetails: { data: any };
  Checkout: undefined;
  ShopSearchPage: undefined;
  DesignersFilter: undefined;
  BeautyFilter: undefined;
  JeweleryFilter: undefined;
  FlowersFilter: undefined;
  CreateNewWishList: undefined;
  PlaceOrderPage: undefined;
  ShippingAddressPage: undefined;
  CallScreen: undefined;
  OutgoingCallScreen: undefined;
  IncomingCallScreen: undefined;

  CallManager: undefined;
  SearchFiltersScreen: undefined;
  CropImageScreen: undefined;
  // new pages
  ECommerceScreen: undefined;
  ChatStack: undefined;
  GiftSentStatus: undefined;
  MyWishlistScreen: undefined;
  MyWishlistProductScreen: undefined;
  AddAddress: undefined;
};

export type MainNavigatorProps<T extends keyof MainNavigatorParamList> = NativeStackScreenProps<
  MainNavigatorParamList,
  T
>;

export type MainNavigatorStackProps<T extends keyof MainNavigatorParamList> = NativeStackNavigationProp<
  MainNavigatorParamList,
  T
>;

export type MainNavigatorRouteProps<T extends keyof MainNavigatorParamList> = RouteProp<MainNavigatorParamList, T>;

export type InnerNavigatorParamList = {
  Home: undefined;
};
export type AuthNavigatorParamList = {
  Home: undefined;
};

export type FeedStackNavigatorParamList = {
  HomeStack: undefined;
  Notifications: undefined;
  ChatScreen: undefined;
  UserProfile: undefined;
  OtherUserProfile: undefined;
  WishListDetails: undefined;
  SMSearchScreen: undefined;
  // WishListItemDetails: undefined;
};

export type FeedScreenNavigatorParamList<T extends keyof FeedStackNavigatorParamList> = NativeStackScreenProps<
  FeedStackNavigatorParamList,
  T
>;

export type InnerChatStackNavigatorParamList = {
  ChatList: undefined;
  ChatListScreen: undefined;
  OneToOneChat: {
    user: {
      id: string;
      name: string;
      avatar: string;
      online?: boolean;
      userNameImmutable?: string;
    };
    channelId?: string;
  };
  ChatRequests: undefined;
  UserChatList: {
    userId: string;
  };
  Settings: undefined;
  EmptyChatList: undefined;
  ChatSettings: undefined;
  ChatOtherUserProfile: {
    channelId: string;
    name: string;
    username: string;
    avatarUrl?: string;
    online: boolean;
    userNameImmutable?: string;
  };
};
export type InnerChatStackNavigatorProps<T extends keyof InnerChatStackNavigatorParamList> = NativeStackScreenProps<
  InnerChatStackNavigatorParamList,
  T
>;

export type ProfileStackNavigatorParamList = {
  Profile: undefined;
  EditProfile: undefined;
  UserPosts: undefined;
  WishListDetails: undefined;
  WishListItemDetails: undefined;
  OtherUserProfile: undefined;
  Following: undefined;
  Followers: undefined;
};

export type SettingsStackNavigatorParamList = {
  SettingsMain: undefined;
  ChatScreen: undefined;
  EditProfile: undefined;
  MyAddress: undefined;
  AddAddress: undefined;
  Wallet: undefined;
  MyOrders: undefined;
  PaymentMethods: undefined;
  CheckCurrentPassword: undefined;
  ChangePassword: undefined;
  ForgotPasswordEmail: undefined;
  ForgotPasswordOtp: undefined;
  ChangeForgotPassword: undefined;
  LanguagesPreferences: undefined;
  BlockedUsers: undefined;
  PrivacyPolicy: undefined;
  Support: undefined;
  MyWishlist: undefined;
  MyBookings: undefined;
  BookingDetails: undefined;
  BoardingPass: undefined;
  PastBookings: undefined;
  OngoingBookings: undefined;
};

export type SettingsScreenNavigatorParamList<T extends keyof SettingsStackNavigatorParamList> = NativeStackScreenProps<
  SettingsStackNavigatorParamList,
  T
>;

export type ExploreStackNavigatorParamList = {
  Explore: undefined;
  ExplorePostsDetails: undefined;
};

export type WishListStackNavigatorParamList = {
  // MyWishlistScreen: undefined;
  WishListDetailsMain: undefined;
  WishListItemDetails: undefined;
  WishListItemPaymentDetails: undefined;
  WishListItemGroupPayments: undefined;
  AddParticipantsScreen: undefined;
  EditWishListScreen: undefined;
};

export type ShopScreenStackNavigatorParamList = {
  ShopMain: undefined;
  SearchFilters: undefined;
  SearchResults: undefined;
  ViewAllItems: undefined;
  ShopProductDetails: undefined;
  // newly added
  Fashion: undefined;
  PaymentCheckout: undefined;
  Designer: undefined;
  Beauty: undefined;
  FlightScreen: undefined;
  HotelScreen: undefined;
  HotelDetails: undefined;
  FeaturedHotel: undefined;
  HotelAmenities: undefined;
  HotelRoomSelection: undefined;
  HotelBookingDetails: undefined;
  HotelContactDetails: undefined;
  HotelPayment: undefined;
  HotelSearchResult: undefined;
  HotelSearchFilter: undefined;
  DestinationScreen: undefined;
  FlightResultScreen: undefined;
  FlightSearchFilter: undefined;
  TicketDetailsScreen: undefined;
};

export type ShopScreenNavigatorProps<T extends keyof ShopScreenStackNavigatorParamList> = NativeStackScreenProps<
  ShopScreenStackNavigatorParamList,
  T
>;

export type ShopStackNavigatorProps<T extends keyof ShopScreenStackNavigatorParamList> = NativeStackNavigationProp<
  ShopScreenStackNavigatorParamList,
  T
>;

export type AuthScreenStackNavigatorParamList = {
  Onboarding: undefined;
  Signup: undefined;
  CreatePassword: undefined;
  ChooseUsername: undefined;
  DateOfBirth: undefined;
  SelectGender: undefined;
  SignInScreen: undefined;
  AppStack: undefined;
  ForgotPassword: undefined;
  ResetPassword: undefined;
  OtpScreen: undefined;
};

export type AuthStackNavigatorProps<T extends keyof AuthScreenStackNavigatorParamList> = NativeStackNavigationProp<
  AuthScreenStackNavigatorParamList,
  T
>;

export type AuthScreenStackNavigatorProps<T extends keyof AuthScreenStackNavigatorParamList> = NativeStackScreenProps<
  AuthScreenStackNavigatorParamList,
  T
>;

export type FeedNavigationProp = StackNavigationProp<FeedStackNavigatorParamList, 'UserProfile'>;

export type DrawerNavigatorParamList = {
  Fashion: { openDrawer: boolean };
  FashionFilter: undefined;
};

export type DrawerNavigationScreenProps<T extends keyof DrawerNavigatorParamList> = DrawerScreenProps<
  DrawerNavigatorParamList,
  T
>;

export type WishlistViewRequestActionType = 'accept' | 'reject';
export type WishlistActionType = WishlistViewRequestActionType | 'view';

export type VariantType =
  | 'color' // show variant colors only [ #364174ff, #898889, #000000]
  | 'contents' // [10 ml, 50 g, 100 g]
  | 'sizes' // show variant sizes only [UK 4, UK 6, UK 8]
  | 'image_with_contents' // show variant images with contents [{image, 50ml}]
  | 'images'; // show variant images

export type TypeItemToAddToWishList = {
  id: number;
  image: string;
};
