// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  // apiUrl: 'https://api-qa.cookingenie.com/',
  // webUrl: 'https://qa.cookingenie.com/',
  apiUrl: 'https://qa-apigateway.cookingenie.com/api/v1/a/',
  apiGateWayUrl: 'https://qa-apigateway.cookingenie.com/api/v1/',
  authPath: 'https://qa-apigateway.cookingenie.com/auth/token',
  webUrl: 'https://qa.cookingenie.com/',
  googleClientId:
    '1042711870498-tkdck0opghnsoq900v7oqv07bmc511dt.apps.googleusercontent.com',
  facebookClientId: '462698694281431',
  WebVersion: '1.4',
  buildeVersion: '1.1.2',
  features: {
    genieAvilabilityCalendar: false,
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
