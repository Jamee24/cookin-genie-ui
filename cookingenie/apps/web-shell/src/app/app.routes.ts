import { Route } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { MobileLandingComponent } from './components/mobile-landing/mobile-landing.component';
import { LogoutComponent } from './components/logout/logout.component';
import { AuthGuard } from '@cookingenie/utility';

export const appRoutes: Route[] = [
  {
    path: '', component: LayoutComponent, children: [
      {
        path: '',
        loadChildren: () => import(`@cookingenie/home`).then(m => m.HomeModule),
      },
      {
        path: 'how-it-works',
        loadComponent: () => import(`@cookingenie/how-it-works`).then(m => m.HowItWorksComponent),
      },
      {
        path: 'cook-for-us',
        loadComponent: () => import(`@cookingenie/become-chef`).then(m => m.BecomeChefComponent),
      },
      {
        path: 'about-us',
        data: { title: 'About Us | CookinGenie - Personal Chefs Near you', metaDescription: 'Discover the story behind CookingGenie, our mission, and how we bring delicious, home-cooked meals to your doorstep. Learn more about our journey and values!' },
        loadComponent: () => import(`@cookingenie/about-us`).then(m => m.AboutUsComponent),
      },
      {
        path: 'safety',
        loadComponent: () => import(`@cookingenie/safety`).then(m => m.SafetyComponent),
      },
      {
        path: 'contact-us',
        loadComponent: () => import(`@cookingenie/contact-us`).then(m => m.ContactUsComponent),
      },
      {
        path: 'referral',
        data: { title: 'Refer a Friend & Earn Rewards – CookingGenie', metaDescription: "Share the joy of home-cooked meals with friends and earn rewards. Join CookingGenie's referral program today and enjoy exclusive benefits for every referral!" },
        loadComponent: () => import('@cookingenie/guest-referral').then(m => m.GuestReferralComponent),
      },
      {
        path: 'privacy-policy',
        data: { title: 'Privacy Policy | CookinGenie', metaDescription: 'We are based out of North East Ohio and offer chef-on-hire services to communities in Cleveland, Cincinnati, Columbus, and nearby areas. Book your Personal Chef Experience Now!' },
        loadComponent: () => import(`@cookingenie/privacy-policy`).then(m => m.PrivacyPolicyComponent),
      },
      {
        path: 'checkout',
        data: { hasHideSearch: true, hideHeaderCart: true },
        loadChildren: () => import(`@cookingenie/checkout`).then(m => m.CheckoutModule),
      },
      {
        path: 'chat',
        data: { hasHideSearch: true, title: 'Get Support via Live Chat – CookingGenie', metaDescription: "Have questions or need help? Use CookingGenie's live chat for instant support and assistance with your orders. We're here to help you 24/7!" },
        loadChildren: () => import(`@cookingenie/chat`).then(m => m.ChatModule),
      },
      {
        path: 'explore',
        loadChildren: () =>
          import('@cookingenie/explore').then((m) => m.ExploreModule),
      },
      // {
      //   path: 'genie',
      //   loadChildren: () =>
      //     import('@cookingenie/explore').then((m) => m.ExploreModule),
      // },
      {
        path: '',
        loadChildren: () =>
          import('@cookingenie/genie').then((m) => m.GenieModule),
      },
      {
        path: 'gift-experience', data: { hasHideSearch: false },
        loadChildren: () => import(`@cookingenie/gift-card`).then(m => m.GiftCardModule),
      },
      {
        path: 'user',
        pathMatch: 'prefix',
        loadChildren: () => import('@cookingenie/user').then(m => m.UserModule),
        // canActivate: [AuthGuard]
      },
      { path: 'order/modify', data: { hasHideSearch: true }, loadChildren: () => import('@cookingenie/order-modify').then(m => m.OrderModifyModule), canActivate: [AuthGuard] },
      { path: 'order/experience', data: { hasHideSearch: true }, loadChildren: () => import('@cookingenie/modify-experience').then(m => m.ModifyExperienceModule), canActivate: [AuthGuard] },
      { path: 'order/reschedule', data: { hasHideSearch: true }, loadChildren: () => import('@cookingenie/order-reschedule').then(m => m.OrderRescheduleModule), canActivate: [AuthGuard] },
      { path: 'order/tip', data: { hasHideSearch: true }, loadChildren: () => import('@cookingenie/modify-tip').then(m => m.ModifyTipModule), canActivate: [AuthGuard] },
      { path: 'order/review', data: { hasHideSearch: true }, loadChildren: () => import('@cookingenie/user-order-review').then(m => m.UserOrderReviewModule), canActivate: [AuthGuard] },
      { path: 'review', data: { hasHideSearch: true }, loadChildren: () => import('@cookingenie/user-order-review').then(m => m.UserOrderReviewModule) },
    ]
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('@cookingenie/auth').then((m) => m.FeaturesAuthModule),
  },
  {
    path: 'mobile',
    loadComponent: () => MobileLandingComponent
  },
  {
    path: 'logout',
    loadComponent: () => LogoutComponent
  },
  {
    path: 'pagenotfound',
    component: LayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('@cookingenie/error-404').then((m) => m.Error404Module),
      },
    ]
  },
  { path: '**', redirectTo: '/pagenotfound' },
];

export const AppRouningDeclarations = [
  LayoutComponent,
]
