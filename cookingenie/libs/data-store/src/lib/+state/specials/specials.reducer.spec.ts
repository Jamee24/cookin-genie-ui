import { Action } from '@ngrx/store';

import * as SpecialsActions from './specials.actions';
import { SpecialsEntity } from './specials.models';
import {
  SpecialsState,
  initialSpecialsState,
  specialsReducer,
} from './specials.reducer';

describe('Specials Reducer', () => {
  const createSpecialsEntity = (id: string, name = ''): SpecialsEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid Specials actions', () => {
    it('loadSpecialsSuccess should return the list of known Specials', () => {
      const specials = [
        createSpecialsEntity('PRODUCT-AAA'),
        createSpecialsEntity('PRODUCT-zzz'),
      ];
      const action = SpecialsActions.loadSpecialsSuccess({ specials });

      const result: SpecialsState = specialsReducer(
        initialSpecialsState,
        action
      );

      expect(result.loaded).toBe(true);
      expect(result.ids.length).toBe(2);
    });
  });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = specialsReducer(initialSpecialsState, action);

      expect(result).toBe(initialSpecialsState);
    });
  });
});
