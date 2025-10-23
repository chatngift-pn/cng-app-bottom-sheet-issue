/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import ActiveLikeFire from '../assets/icons/ActiveLikeFire';
import ArrowRight from '../assets/icons/ArrowRight';
import BagIcon from '../assets/icons/BagIcon';
import CameraIcon from '../assets/icons/CameraIcon';
import CommentIcon from '../assets/icons/CommentIcon';
import CopyLink from '../assets/icons/CopyLink';
import CvvIcon from '../assets/icons/CvvIcon';
import DoubleArrow from '../assets/icons/DoubleArrow';
import ExploreIcon from '../assets/icons/ExploreIcon';
import EyeIcon from '../assets/icons/EyeIcon';
import FeedVideoPause from '../assets/icons/FeedVideoPause';
import FeedVideoPlay from '../assets/icons/FeedVideoPlay';
import FeedVideoSound from '../assets/icons/FeedVideoSound';
import FeedVideoSoundOff from '../assets/icons/FeedVideoSoundOff';
import FilterIcon from '../assets/icons/FilterIcon';
import UnLikeFire from '../assets/icons/UnLikeFire';
import SActiveLikeFire from '../assets/icons/SActiveLikeFire';
import SettingIcon from '../assets/icons/SettingIcon';
import Share from '../assets/icons/Share';
import ThreeDostsHorizontal from '../assets/icons/Threedotshorizontal';
import LocationIcon from '../assets/icons/LocationIcon';
import StoriesCloseIcon from '../assets/icons/storiesCloseIcon';
import PlusIcon from '../assets/icons/PlusIcon';
import AppAddButton from '../assets/icons/AppAddButton';
import CarouselIcon from '../assets/icons/CarouselIcon';
import SmallEyeIcon from '../assets/icons/smallEyeIcon';
import SearchIcon from '../assets/icons/SearchIcon';
import DiscoveryVideoIcon from '../assets/icons/DiscoveryVideoIcon';
// import BinIcon from '../assets/icons/BinIcon';
import LockIcon from '../assets/icons/WishListLockIcon';
import ProductCardBagIcon from '../assets/icons/ProductCardBagIcon';
import ArrowUp from '../assets/icons/ArrownUp';
import ArrowDown from '../assets/icons/ArrowDown';
import FollowIcon from '../assets/icons/FollowIcon';
import UnFollowIcon from '../assets/icons/UnfollowIcon';
import MessagesIcon from '../assets/icons/MessagesIcon';
import GiftIcon from '../assets/icons/GiftIcon';
import PlusIconSmall from '../assets/icons/PlusIconSmall';
import SizingChartsCloseIcon from '../assets/icons/SizingChartsCloseIcon';
import SearchFilterIcon from '../assets/icons/SearchFilterIcon';
import Delete from '../assets/icons/Delete';
import colors from './colors';
import BinIcon from '../assets/icons/BinIcon';
import ThreeDotsVertical from '../assets/icons/ThreeDotsVertical';
import CalendarIcon from '../assets/icons/CalendarIcon';
import ArrowLeft from '../assets/icons/ArrowLeft';
import MapIcon from '../assets/icons/MapIcon';
import BookmarkIcon from '../assets/icons/bookmark';
import RatingStarIcon from '../assets/icons/RatingStartIcon';
import Wifi from '../assets/icons/Wifi';
import Shower from '../assets/icons/Shower';
import Breakfast from '../assets/icons/Breakfast';
import Gym from '../assets/icons/Gym';
import More from '../assets/icons/More';
// import GiftBoxIcon from '../assets/icons/GiftBox';
import GiftIconPrimary from '../assets/icons/GiftIconPrimary';
import EditIcon from '../assets/icons/Edit';
import AccordionAngle from '../assets/icons/AccordionAngleIcon';
import WishlistLockIcon from '../assets/icons/ec/WishlistLockIcon';
import WishlistUnlockIcon from '../assets/icons/ec/WishlistUnlockIcon';
import AddEmojeIcon from '../assets/icons/AddEmojeIcon';
// import StoryMomentsIcon from '../assets/icons/StoryMomentsIcon';
import StorySaveMomentsIcon from '../assets/icons/StorySaveMomentsIcon';
import TagIcon from '../assets/icons/TagIcon';
import SavePostIcon from '../assets/icons/SavePostIcon';
// import {GiftBoxIcon} from '../assets/icons/_GiftBox';
import CamraFronRearIcon from '../assets/icons/CamraFronRearIcon';
import { Image, ImageStyle, StyleProp } from 'react-native';

const styles = {
  icon: {
    size_20: {
      height: 20,
      width: 20,
    },
    size_24: {
      height: 24,
      width: 24,
    },
  },
};

const image = (url: any, style?: StyleProp<ImageStyle>) => <Image source={url} style={style} />;

const png = {
  WishlistHeartIcon: (style?: StyleProp<ImageStyle>) =>
    image(require('../assets/icons/ec/png/fevorate_heart_outline.png'), style),
  WishlistHeartRedIcon: (style?: StyleProp<ImageStyle>) =>
    image(require('../assets/icons/ec/png/red_block.png'), style),

  // git box icons
  giftBlueBox: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/gift/gift_blue.png'), style),
  giftDeepSkyBox: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/gift/gift_deepSky.png'), style),
  giftRedBox: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/gift/gift_red.png'), style),
  giftSuccessBox: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/gift/successGift.png'), style),

  // mall icons
  beauty: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/mall/beauty.png'), style),
  fashion: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/mall/fashion.png'), style),
  designer: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/mall/designer.png'), style),
  jewellry: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/mall/jewellry.png'), style),
  flowers: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/mall/flowers.png'), style),
  hotel: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/mall/hotel.png'), style),
  flight: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/mall/flight.png'), style),
  carRental: (style?: StyleProp<ImageStyle>) => image(require('../assets/images/mall/car-rental.png'), style),
};

// if your icon is not here, there is a chance it needs a prop
// export directly on your file and pass it the prop accordingly
const icons = {
  png,
  activeLikeIcon: <ActiveLikeFire />,
  arrowRightIcon: <ArrowRight />,
  mapIcon: <MapIcon />,
  arrowLeft: <ArrowLeft />,
  bagIcon: <BagIcon />,
  cameraIcon: <CameraIcon />,
  commentIcon: <CommentIcon />,
  savePostIcon: <SavePostIcon />,

  copyLink: <CopyLink />,
  cvvIcon: <CvvIcon />,
  doubleArrowIcon: <DoubleArrow />,
  exploreIcon: <ExploreIcon />,
  smallEyeIcon: <SmallEyeIcon />,
  feedVideoPause: <FeedVideoPause />,
  feedVideoPlay: <FeedVideoPlay />,
  feedVideoSoundIcon: <FeedVideoSound />,
  feedVideoSoundOffIcon: <FeedVideoSoundOff />,
  filterIcon: <FilterIcon />,
  unLikeFireIcon: <UnLikeFire />,
  dotsHorizontalIcon: <ThreeDostsHorizontal />,
  dotsVertical: <ThreeDotsVertical />,
  feedDotsVertical: <ThreeDotsVertical color="gray" />,

  sActiveLikeIcon: <SActiveLikeFire />,
  settingsIcon: <SettingIcon />,
  shareIcon: <Share />,
  shareWhiteIcon: <Share color="white" size={25} />,
  plusIcon: <PlusIcon />,
  plusIconWhite: <PlusIcon color={'white'} />,
  addIcon: <AppAddButton />,
  carouselIcon: <CarouselIcon />,
  searchIcon: <SearchIcon />,
  discoveryVideoIcon: <DiscoveryVideoIcon />,
  lockIcon: <LockIcon />,
  productCardBagIcon: <ProductCardBagIcon width={18} height={18} />,
  productCardBagIcon16: <ProductCardBagIcon width={16} height={16} />,
  arrowUp: <ArrowUp />,
  arrowDown: <ArrowDown />,
  followIcon: <FollowIcon />,
  unFollowIcon: <UnFollowIcon />,
  messagesIcon: <MessagesIcon />,
  giftIcon: <GiftIcon />,
  closeChart: <SizingChartsCloseIcon />,
  filter: <SearchFilterIcon />,
  bookmarkIcon: <BookmarkIcon />,
  ratingStartIcon: <RatingStarIcon />,

  binIcon: <BinIcon color={colors.white} />,
  locationIcon: <LocationIcon color={colors.grey2} />,
  feedLocationIcon: <LocationIcon color={colors.grey2} size={16} />,
  eyeIcon: <EyeIcon blackColor={undefined} />,
  eyeIcon18: <EyeIcon blackColor={undefined} size={20} />,
  deleteIcon: <Delete blackIcon={undefined} />,
  plusIconSmall: <PlusIconSmall color={colors.black} />,
  CalendarIcon: <CalendarIcon color={'gray'} />,
  wifi: <Wifi />,
  shower: <Shower />,
  breakfast: <Breakfast />,
  gym: <Gym />,
  more: <More />,
  // giftBoxIcon: <GiftBoxIcon />,
  giftIconPrimary: <GiftIconPrimary />,
  EditIcon: <EditIcon />,

  // new desings arrows
  accordionRight: <AccordionAngle direction="right" />,
  accordionDown: <AccordionAngle direction="down" />,
  addToCart: <AccordionAngle direction="down" />,
  wishlistPrivateIcon: <LockIcon color={colors.black} />,
  plusIconBlack: <PlusIcon color={'gray'} />,

  wishlistLockIcon: <WishlistLockIcon />,
  wishlistUnlockIcon: <WishlistUnlockIcon />,
  AddEmojeIcon: <AddEmojeIcon size={28} />,

  crossIcon: <StoriesCloseIcon size={24} color={colors.white} />,
  storySaveMomentsIcon: <StorySaveMomentsIcon size={20} />,
  tagIcon: <TagIcon />,

  camraFronRearIcon: <CamraFronRearIcon size={40} />,

  chatPlusIcon: <Image source={require('../assets/icons/chat/chat-circle-plus.png')} style={styles.icon.size_24} />,

  chatEmojeGif: <Image source={require('../assets/icons/chat/chat-emoje-gif.png')} style={styles.icon.size_24} />,

  micRec: <Image source={require('../assets/icons/chat/mic-rec.png')} style={styles.icon.size_24} />,

  keypadDownArrow: <Image source={require('../assets/icons/chat/keypad-down-arrow.png')} style={styles.icon.size_24} />,
};

export default icons;
