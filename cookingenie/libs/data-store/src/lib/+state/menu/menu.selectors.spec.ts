import { MenuEntity } from './menu.models';
import {
  menuAdapter,
  MenuPartialState,
  initialMenuState,
} from './menu.reducer';
import * as MenuSelectors from './menu.selectors';

describe('Menu Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getMenuId = (it: MenuEntity) => it.id;
  const createMenuEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as MenuEntity);

  let state: MenuPartialState;

  beforeEach(() => {
    state = {
      menu: menuAdapter.setAll(
        [
          createMenuEntity('PRODUCT-AAA'),
          createMenuEntity('PRODUCT-BBB'),
          createMenuEntity('PRODUCT-CCC'),
        ],
        {
          ...initialMenuState,
          selectedId: 'PRODUCT-BBB',
          error: ERROR_MSG,
          loaded: true,
        }
      ),
    };
  });

  describe('Menu Selectors', () => {
    it('selectAllMenu() should return the list of Menu', () => {
      const results = MenuSelectors.selectAllMenu(state);
      const selId = getMenuId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('selectEntity() should return the selected Entity', () => {
      const result = MenuSelectors.selectEntity(state) as MenuEntity;
      const selId = getMenuId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('selectMenuLoaded() should return the current "loaded" status', () => {
      const result = MenuSelectors.selectMenuLoaded(state);

      expect(result).toBe(true);
    });

    it('selectMenuError() should return the current "error" state', () => {
      const result = MenuSelectors.selectMenuError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
