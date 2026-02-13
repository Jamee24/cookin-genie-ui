import { InjectionToken } from '@angular/core';

import { AngleDown, AngleLeft, AngleRight, AngleUp, ArrowDown, ArrowFilledDown, ArrowFilledLeft, ArrowFilledRight, ArrowFilledUp, ArrowLeft, ArrowLeftSmall, ArrowRight, ArrowRightSmall, ArrowUp, Location } from './icons/arrow';
import { BadgeDiscount, BadgeDollar } from './icons/badge';
import { BoardTask } from './icons/board';
import { BellFilled, BellOutline } from './icons/bell';
import { CardSwap } from './icons/cards';
import { CheckboxChecked, CheckboxEmpty } from './icons/checkbox';
import { Close, CloseCircle } from './icons/close';
import { Clock, ClockWaiting } from './icons/clock';
import { CertificateFilled, CertificateOutline } from './icons/certificate';
import { ChatFilled, ChatOutline } from './icons/chat';
import { CalendarEmpty, CalendarFilled, CalendarOutline, CalendarOutlineLarge } from './icons/calendar';
import { CameraFilled, CameraOutline } from './icons/camera';
import { ChefHatFilled, ChefHatOutline, ChefHatOutlineLarge } from './icons/chef';
import { CheckBadge, CheckCircle, CheckCircleLg, CheckShield } from './icons/check';
import { Calling } from './icons/phone';
import { DataBase } from './icons/database';
import { Delete } from './icons/delete';
import { DollarFilled, DollarOutline, MoneyFilled, MoneyOutline, Refund } from './icons/price';
import { DietaryRestriction } from './icons/dietary';
import { Download } from './icons/download';
import { EmojiSmile } from './icons/emoji';
import { Edit } from './icons/edit';
import { AppStore, EllipsisChatBubble, EllipsisChatBubbleOval, EllipsisHorizontal, EllipsisHorizontalCircle, EllipsisVertical, EllipsisVerticalThick, GooglePlay, conversation, curveBottom, curveTop, handWave, startConversation, talk, userBg } from './icons/ellipsis';
import { EqualTo } from './icons/equal';
import { EyeOutline, EyeSlashOutline } from './icons/eye';
import { ExclamationCricle, ExclamationShield, ExclamationTriangle } from './icons/exclamation';
import { Filter } from './icons/filter';
import { FILEDOC, FILEDOCX, FILEPDF, FILETXT, FILEXLS, FILEXLSX, File, FileUpload } from './icons/files';
import { GearFilled, GearOutline } from './icons/gear';
import { Heart, HeartOutline } from './icons/heart';
import {
  BuildingOffice,
  BuildingOfficeFilled,
  HomeBuilding,
  HomeFilled,
  HomeOutline,
  RentalOutline,
  RentalFilled,
  OtherLocationFilled,
  OtherLocationOutline,
  FriendsFamilyOutline,
  FriendsFamilyFilled,
} from './icons/home';
import { InfoFilled } from './icons/info';
import { ImageFilled, ImageOutline } from './icons/image';
import { KnifeAndFork, KnifeAndForkOutline } from './icons/knife-fork';
import { KitchenFilled, KitchenOutline } from './icons/kitchen';
import { Link } from './icons/link';
import { Miles } from './icons/miles';
import { Menu, MenuSign } from './icons/menu';
import { MinusCircleOutline } from './icons/minus';
import { OrderListFilled, OrderListOutline } from './icons/order';
import { Puzzel } from './icons/puzzel';
import { Plus, PlusCircleOutline } from './icons/plus';
import { Personalize } from './icons/personalize';
import { Plane } from './icons/plane';
import { Refresh } from './icons/refresh';
import { Search } from './icons/search';
import { Serving } from './icons/serving';
import { Star, StarFilled, StarFilledHalf } from './icons/star';
import { Soap } from './icons/soap';
import { SwapCircle } from './icons/swap';
import { Cart, CartOutline, CartFilled, ShoppingBasket } from './icons/shopping';
import { ShieldCheck } from './icons/shield';
import { Tick } from './icons/tick';
import { TargetFilled, TargetOutline } from './icons/target';
import { TagFilled, TagOutline } from './icons/tag';
import { Upload, UploadFile } from './icons/upload';
import { User, UserFilled } from './icons/user';
import { Warning } from './icons/warning';
import { Wallet } from './icons/wallet';
import { I_Calendar, I_CheckList, I_ChefHat, I_Clock, I_CustomerSupport, I_Dietary, I_Payment, I_PiggyBank, I_Refund, I_Shield, I_WebProfile } from './icons/illustration-icons';
import { MapLocation } from './icons/location';
import { Spinner } from './icons/spinner';


export const Icons = new Map([
  ['angle-left', AngleLeft],
  ['angle-right', AngleRight],
  ['angle-up', AngleUp],
  ['angle-down', AngleDown],
  ['arrow-left', ArrowLeft],
  ['arrow-right', ArrowRight],
  ['arrow-up', ArrowUp],
  ['arrow-down', ArrowDown],
  ['arrow-filled-left', ArrowFilledLeft],
  ['arrow-filled-right', ArrowFilledRight],
  ['arrow-filled-up', ArrowFilledUp],
  ['arrow-filled-down', ArrowFilledDown],
  ['arrow-left-sm', ArrowLeftSmall],
  ['arrow-right-sm', ArrowRightSmall],
  ['location', Location],
  ['badge-discount', BadgeDiscount],
  ['badge-dollar', BadgeDollar],
  ['board-task', BoardTask],
  ['bell-outline', BellOutline],
  ['bell-filled', BellFilled],
  ['building-office', BuildingOffice],
  ['building-office-filled', BuildingOfficeFilled],
  ['rental-outline', RentalOutline],
  ['rental-filled', RentalFilled],
  ['other-location-outline', OtherLocationOutline],
  ['other-location-filled', OtherLocationFilled],
  ['friends-family-outline', FriendsFamilyOutline],
  ['friends-family-filled', FriendsFamilyFilled],
  ['card-swap', CardSwap],
  ['cart', Cart],
  ['cart-outline', CartOutline],
  ['cart-filled', CartFilled],
  ['checkbox-empty', CheckboxEmpty],
  ['checkbox-checked', CheckboxChecked],
  ['close', Close],
  ['close-circle', CloseCircle],
  ['clock', Clock],
  ['clock-waiting', ClockWaiting],
  ['certificate-filled', CertificateFilled],
  ['certificate-outline', CertificateOutline],
  ['check-shield', CheckShield],
  ['check-circle', CheckCircle],
  ['check-circle-lg', CheckCircleLg],
  ['check-badge', CheckBadge],
  ['chat-filled', ChatFilled],
  ['chat-outline', ChatOutline],
  ['calendar-filled', CalendarFilled],
  ['calendar-outline', CalendarOutline],
  ['calendar-outline-lg', CalendarOutlineLarge],
  ['calendar-empty', CalendarEmpty],
  ['camera-filled', CameraFilled],
  ['camera-outline', CameraOutline],
  ['chef-hat-filled', ChefHatFilled],
  ['chef-hat-outline', ChefHatOutline],
  ['chef-hat-outline-lg', ChefHatOutlineLarge],
  ['calling', Calling],
  ['delete', Delete],
  ['database', DataBase],
  ['dollar-outline', DollarOutline],
  ['dollar-filled', DollarFilled],
  ['dietary-restriction', DietaryRestriction],
  ['download', Download],

  ['edit', Edit],
  ['ellipsis-horizontal', EllipsisHorizontal],
  ['ellipsis-vertical', EllipsisVertical],
  ['ellipsis-vertical-thick', EllipsisVerticalThick],
  ['ellipsis-horizontal-circle', EllipsisHorizontalCircle],
  ['ellipsis-chat', EllipsisChatBubble],
  ['ellipsis-chat-oval', EllipsisChatBubbleOval],
  ['emoji-smile', EmojiSmile],
  ['curve-top', curveTop],
  ['curve-bottom', curveBottom],
  ['hand-wave', handWave],
  ['user-bg', userBg],
  ['talk', talk],
  ['google-play', GooglePlay],
  ['app-store', AppStore],
  ['start-conversation', startConversation],
  ['conversation', conversation],
  ['equal-to', EqualTo],
  ['eye', EyeOutline],
  ['eye-slash', EyeSlashOutline],
  ['exclamation-cricle', ExclamationCricle],
  ['exclamation-triangle', ExclamationTriangle],
  ['exclamation-shield', ExclamationShield],
  ['file', File],
  ['filter', Filter],
  ['file-upload', FileUpload],
  ['file-pdf', FILEPDF],
  ['file-txt', FILETXT],
  ['file-doc', FILEDOC],
  ['file-docx', FILEDOCX],
  ['file-xls', FILEXLS],
  ['file-xlsx', FILEXLSX],
  ['gear-filled', GearFilled],
  ['gear-outline', GearOutline],
  ['heart-outline', HeartOutline],
  ['heart', Heart],
  ['home-filled', HomeFilled],
  ['home-outline', HomeOutline],
  ['home-building', HomeBuilding],
  ['info-filled', InfoFilled],
  ['image-filled', ImageFilled],
  ['image-outline', ImageOutline],

  ['knifeandfork', KnifeAndFork],
  ['knifeandfork-outline', KnifeAndForkOutline],
  ['kitchen-filled', KitchenFilled],
  ['kitchen-outline', KitchenOutline],
  ['link', Link],
  ['map-location', MapLocation],
  ['miles', Miles],
  ['menu', Menu],
  ['menu-sign', MenuSign],
  ['minus-circle-outline', MinusCircleOutline],
  ['money-filled', MoneyFilled],
  ['money-outline', MoneyOutline],
  ['order-list-filled', OrderListFilled],
  ['order-list-outline', OrderListOutline],
  ['puzzel', Puzzel],
  ['plus-circle-outline', PlusCircleOutline],
  ['plus', Plus],
  ['personalize', Personalize],
  ['plane', Plane],

  ['refresh', Refresh],
  ['refund', Refund],
  ['search', Search],
  ['serving', Serving],
  ['star', Star],
  ['star-filled', StarFilled],
  ['star-filled-half', StarFilledHalf],
  ['soap', Soap],
  ['swap-circle', SwapCircle],
  ['shopping-basket', ShoppingBasket],
  ['shield-check', ShieldCheck],
  ['spinner', Spinner],
  ['tick', Tick],
  ['target-filled', TargetFilled],
  ['target-outline', TargetOutline],
  ['tag-filled', TagFilled],
  ['tag-outline', TagOutline],
  ['upload', Upload],
  ['upload-file', UploadFile],
  ['user', User],
  ['user-filled', UserFilled],
  ['warning', Warning],
  ['wallet', Wallet],

  ['i-shield', I_Shield],
  ['i-calendar', I_Calendar],
  ['i-chef-hat', I_ChefHat],
  ['i-dietary', I_Dietary],
  ['i-customer-support', I_CustomerSupport],
  ['i-payment', I_Payment],
  ['i-refund', I_Refund],
  ['i-clock', I_Clock],
  ['i-check-list', I_CheckList],
  ['i-piggy-bank', I_PiggyBank],
  ['i-web-profile', I_WebProfile],
]);

export const ICONS = new InjectionToken('ICONS');
