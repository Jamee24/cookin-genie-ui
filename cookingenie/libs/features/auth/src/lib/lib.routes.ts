import { Route } from '@angular/router';
import { LoggedInAuthGuard } from '@cookingenie/utility';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { LoginComponent } from './login/login.component';
import { OtpVerificationComponent } from './otp-verification/otp-verification.component';
import { RegisterComponent } from './register/register.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { AuthComponent } from './auth.component';

export const featuresAuthRoutes: Route[] = [
  {
    path: '', component: AuthComponent, canActivate: [LoggedInAuthGuard], children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent, data: { title: 'Login to Your CookingGenie Account', metaDescription: 'Log in to your CookingGenie account to manage bookings, track orders, and enjoy personalized home-cooking services. Quick and secure access to your dashboard.' } },
      { path: 'register', component: RegisterComponent, data: { title: 'Sign Up & Enjoy Home-cooked Meals - CookingGenie', metaDescription: 'Register with CookingGenie to savor delicious, home-cooked meals by professional chefs. Sign up today for convenient and healthy dining at home!' } },
      { path: 'forgot-password', component: ForgotPasswordComponent, data: { title: 'Password Assistance | CookinGenie', metaDescription: 'Enter the email id or phone number associated with your CookinGenie account' } },
      { path: 'resetpassword/:id', component: ResetPasswordComponent, data: { title: 'Reset Password | CookinGenie', metaDescription: 'Reset password associated with your CookinGenie account' } },
      { path: 'verify', component: OtpVerificationComponent, data: { title: 'Verify Confirmation Code | CookinGenie', metaDescription: 'Verify Confirmation Code' } },
      {
        path: "force-change-password/:id", component: ResetPasswordComponent,
        data: { title: 'Force Change Password | CookinGenie', metaDescription: 'Reset password associated with your CookinGenie account' }
      },
    ]
  },
];


export const AuthRoutesDeclarations = [
  AuthComponent,
  LoginComponent,
  ForgotPasswordComponent,
  ResetPasswordComponent,
  RegisterComponent,
  OtpVerificationComponent,
];
