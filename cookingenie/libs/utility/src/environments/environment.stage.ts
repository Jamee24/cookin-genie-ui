export const environment = {
  production: true,
  exitSurvayTimeOut: 3,
  // appVersion: require('../../package.json').version,

  apiUrl: 'https://stage-apigateway.cookingenie.com/api/v1/a/',
  apiGateWayUrl: 'https://stage-apigateway.cookingenie.com/api/v1/',
  authPath: 'https://stage-apigateway.cookingenie.com/auth/token',
  signalRUrl: 'https://stage-signalr.cookingenie.com/signalr',
  publicEndpoint: 'gp',

  webUrl: 'https://stage.cookingenie.com',
  canonicalUrlPrefix: 'https://stage.cookingenie.com',
  canonicalMobileUrlPrefix: 'https://m-stage.cookingenie.com',
  wordpressBlogUrl: 'https://stage.cookingenie.com/content',
  googleClientId: "713699961241-scnqatjojtn877it6fsc0dv4ve1djkgp.apps.googleusercontent.com",
  facebookClientId: "462698694281431",
  name: 'stage',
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
  type: 'stage',
  buildeVersion: '1.0.0',
  appVersion: '1.0.0',
  WebVersion: "1.0",
  imagePathCDN: '',

  features: {
    showComboOnExploreChef: false,
    showNewExploreChef: true,
  }
};
