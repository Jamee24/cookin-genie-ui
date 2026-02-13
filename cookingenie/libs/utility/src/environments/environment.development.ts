export const environment = {
  production: false,
  exitSurvayTimeOut: 3,

  // apiUrl: 'https://dev-apigateway.cookingenie.com/api/v1/a/',
  // apiGateWayUrl: 'https://dev-apigateway.cookingenie.com/api/v1/',
  // authPath: 'https://dev-apigateway.cookingenie.com/auth/token',
  // signalRUrl: 'https://dev-signalr.cookingenie.com/signalr',

  // apiUrl: 'https://qa-apigateway.cookingenie.com/api/v1/a/',
  // apiGateWayUrl: 'https://qa-apigateway.cookingenie.com/api/v1/',
  // authPath: 'https://qa-apigateway.cookingenie.com/auth/token',
  // signalRUrl: 'https://qa-signalr.cookingenie.com/signalr',

  apiUrl: 'https://stage-apigateway.cookingenie.com/api/v1/a/',
  apiGateWayUrl: 'https://stage-apigateway.cookingenie.com/api/v1/',
  authPath: 'https://stage-apigateway.cookingenie.com/auth/token',
  signalRUrl: 'https://stage-signalr.cookingenie.com/signalr',

  // apiUrl: 'http://localhost:5314/api/v1/a/',
  // apiGateWayUrl: 'http://localhost:5314/api/v1/',
  // authPath: 'http://localhost:5314/auth/token',
  // signalRUrl: 'http://localhost:5314/signalr',
  publicEndpoint: 'gp',

  webUrl: 'http://localhost:7000',
  canonicalUrlPrefix: 'http://localhost:7000',
  canonicalMobileUrlPrefix: 'https://m-dev.cookingenie.com',
  wordpressBlogUrl: 'https://dev.cookingenie.com/content',
  googleClientId: "713699961241-scnqatjojtn877it6fsc0dv4ve1djkgp.apps.googleusercontent.com",
  facebookClientId: "462698694281431",
  name: 'development',
  sentryDsn: "https://31d02d2005b74349abc00ca700ce7ada@sentry.taazaa.cloud/16",
  firebase: {
    apiKey: "AIzaSyAeu0U9ytkMzNtmzKhwlL1xeDQ1yyDQMFU",
    authDomain: "cookingenie-dev-ef8f1.firebaseapp.com",
    databaseURL: "https://cookingenie-dev-ef8f1-default-rtdb.firebaseio.com",
    projectId: "cookingenie-dev-ef8f1",
    storageBucket: "cookingenie-dev-ef8f1.appspot.com",
    messagingSenderId: "464755307517",
    appId: "1:464755307517:web:824832db9671f6f77fdf94"
  },
  type: 'development',
  buildeVersion: '1.0.0',
  appVersion: '1.0.0',
  WebVersion: "1.0",
  imagePathCDN: '',

  features: {
    showComboOnExploreChef: false,
    showNewExploreChef: true,
  }
};
