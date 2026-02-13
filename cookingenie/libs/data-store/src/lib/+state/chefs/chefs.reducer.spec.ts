import { Action } from '@ngrx/store';

import * as ChefsActions from './chefs.actions';
import { ChefsState, initialChefsState, chefsReducer } from './chefs.reducer';
import { Chef } from '@cookingenie/utility';

describe('Chefs Reducer', () => {
  const createChef = (id: string, name = ''): Chef => ({
    genieId: id,
    genieName: name || `name-${id}`,
    chefTag: '',
    cuisine: [],
    genieImagePath: '',
    minimumPricePerPerson: 9,
    nextAvailability: '',
    rating: 9,
    minimumOrderValue: 100
  });

  describe('valid Chefs actions', () => {
    // it('loadChefsSuccess should return the list of known Chefs', () => {
    //   const chefs = [
    //     createChef('PRODUCT-AAA'),
    //     createChef('PRODUCT-zzz'),
    //   ];
    //   const action = ChefsActions.loadChefsSuccess({ chefs });

    //   const result: ChefsState = chefsReducer(initialChefsState, action);

    //   expect(result.loaded).toBe(true);
    //   expect(result.ids.length).toBe(2);
    // });
  });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = chefsReducer(initialChefsState, action);

      expect(result).toBe(initialChefsState);
    });
  });
});
