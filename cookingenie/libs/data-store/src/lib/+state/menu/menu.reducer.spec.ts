import { Action } from '@ngrx/store';

import * as MenuActions from './menu.actions';
import { MenuEntity } from './menu.models';
import { MenuState, initialMenuState, menuReducer } from './menu.reducer';

describe('Menu Reducer', () => {
  const createMenuEntity = (id: string, name = ''): MenuEntity => ({
    id,
    name: name || `name-${id}`,
  });

  describe('valid Menu actions', () => {
    it('loadMenuSuccess should return the list of known Menu', () => {
      const menu = [
        createMenuEntity('PRODUCT-AAA'),
        createMenuEntity('PRODUCT-zzz'),
      ];
      const action = MenuActions.loadMenuSuccess({ menu });

      const result: MenuState = menuReducer(initialMenuState, action);

      expect(result.loaded).toBe(true);
      expect(result.ids.length).toBe(2);
    });
  });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = menuReducer(initialMenuState, action);

      expect(result).toBe(initialMenuState);
    });
  });
});
