// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,

  // apiUrl: 'http://localhost:5314/api/v1/a/',
  // apiGateWayUrl: 'http://localhost:5314/api/v1/',
  // authPath: 'http://localhost:5314/auth/token',

  // apiUrl: 'https://dev-apigateway.cookingenie.com/api/v1/a/',
  // apiGateWayUrl: 'https://dev-apigateway.cookingenie.com/api/v1/',
  // authPath: 'https://dev-apigateway.cookingenie.com/auth/token',

  // apiUrl: 'https://qa-apigateway.cookingenie.com/api/v1/a/',
  // apiGateWayUrl: 'https://qa-apigateway.cookingenie.com/api/v1/',
  // authPath: 'https://qa-apigateway.cookingenie.com/auth/token',

  apiUrl: 'https://stage-apigateway.cookingenie.com/api/v1/a/',
  apiGateWayUrl: 'https://stage-apigateway.cookingenie.com/api/v1/',
  authPath: 'https://stage-apigateway.cookingenie.com/auth/token',

  googleClientId:
    '713699961241-scnqatjojtn877it6fsc0dv4ve1djkgp.apps.googleusercontent.com',
  facebookClientId: '462698694281431',
  WebVersion: '1.4',
  webUrl: 'http://localhost:7001/',
  buildeVersion: '1.1.2',
  features: {
    genieAvilabilityCalendar: true,
  },
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
