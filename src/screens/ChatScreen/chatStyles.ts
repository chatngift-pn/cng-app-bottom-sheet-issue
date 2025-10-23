import {StyleSheet} from 'react-native';
import colors from '../../theme/colors';
import {fonts} from '../../theme/fonts';

const baseText = {
  fontFamily: fonts.family.regular,
  color: colors.textSecondary,
  fontSize: 16,
};

const baseContainerCenter = {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
};

const baseAvatar = {
  width: 50,
  height: 50,
  borderRadius: 25,
  marginRight: 12,
};

export const chatStyles = StyleSheet.create({
  // --- Containers ---
  flex1: {
    flex: 1,
  },
  emptyContainer: {
    ...baseContainerCenter,
    backgroundColor: colors.white,
  },
  errorContainer: {
    ...baseContainerCenter,
    paddingHorizontal: 20,
  },
  mainContainer: {
    flex: 1,
  },

  // --- Text ---
  emptyText: {
    ...baseText,
    textAlign: 'center',
  },
  errorText: {
    ...baseText,
    textAlign: 'center',
    marginBottom: 16,
  },
  userName: {
    color: colors.textPrimary,
    fontSize: 16,
    fontFamily: fonts.family.semiBold,
    marginBottom: 4,
  },
  lastMessage: {
    color: colors.textSecondary,
    fontSize: 14,
    fontFamily: fonts.family.regular,
  },
  avatarText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 16,
  },

  // --- Avatars ---
  avatar: {
    ...baseAvatar,
  },
  avatarFallback: {
    ...baseAvatar,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // --- Buttons ---
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: colors.red,
    justifyContent: 'center',
    alignItems: 'center',
    width: 70,
    height: '100%',
  },

  // --- Chat List Item ---
  channelItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    // backgroundColor: colors.red,
    backgroundColor: colors.white,
  },
  channelTextContainer: {
    flex: 1,
  },
  channelRightContainer: {
    alignItems: 'flex-end',
  },
  channelTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontFamily: fonts.family.semiBold,
  },
  channelTimestamp: {
    fontSize: 12,
    color: 'gray',
    marginBottom: 4,
  },
  channelUnreadBadge: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    paddingHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  channelUnreadText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  channelSendContainer: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  listSwipeableContainer: {
    // borderTopRightRadius: 20,
    // borderBottomRightRadius: 20,
    // paddingVertical: 4,
  },
  listDeleteButton: {
    backgroundColor: colors.red,
    justifyContent: 'center',
    alignItems: 'center',
    width: 70,
    height: '100%',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  listRightActionContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginRight: 8,
  },
  chatRowSwiping: {
    marginRight: -20,
  },

  // --- Skeletons (for lists) ---
  skeletonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  skeletonAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.greyBg,
    marginRight: 12,
  },
  skeletonTextContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 6,
  },
  skeletonText: {
    height: 14,
    width: 150,
    backgroundColor: colors.greyBg,
    borderRadius: 4,
  },

  // --- Swipeable ---
  rightActionContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  swipeableMainContainer: {
    backgroundColor: colors.white,
  },
});

// Specific skeleton for the message list view
export const messageListSkeletonStyles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: 'flex-end',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 6,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.light,
    marginRight: 8,
  },
  message: {
    borderRadius: 16,
  },
  inputContainer: {
    padding: 12,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: colors.light,
    borderRadius: 24,
    marginHorizontal: 8,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.light,
  },
});
