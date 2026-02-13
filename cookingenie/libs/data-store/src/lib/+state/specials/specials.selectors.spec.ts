import { SpecialsEntity } from './specials.models';
import {
  specialsAdapter,
  SpecialsPartialState,
  initialSpecialsState,
} from './specials.reducer';
import * as SpecialsSelectors from './specials.selectors';

describe('Specials Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getSpecialsId = (it: SpecialsEntity) => it.id;
  const createSpecialsEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as SpecialsEntity);

  let state: SpecialsPartialState;

  beforeEach(() => {
    state = {
      specials: specialsAdapter.setAll(
        [
          createSpecialsEntity('PRODUCT-AAA'),
          createSpecialsEntity('PRODUCT-BBB'),
          createSpecialsEntity('PRODUCT-CCC'),
        ],
        {
          ...initialSpecialsState,
          selectedId: 'PRODUCT-BBB',
          error: ERROR_MSG,
          loaded: true,
        }
      ),
    };
  });

  describe('Specials Selectors', () => {
    it('selectAllSpecials() should return the list of Specials', () => {
      const results = SpecialsSelectors.selectAllSpecials(state);
      const selId = getSpecialsId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('selectEntity() should return the selected Entity', () => {
      const result = SpecialsSelectors.selectEntity(state) as SpecialsEntity;
      const selId = getSpecialsId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('selectSpecialsLoaded() should return the current "loaded" status', () => {
      const result = SpecialsSelectors.selectSpecialsLoaded(state);

      expect(result).toBe(true);
    });

    it('selectSpecialsError() should return the current "error" state', () => {
      const result = SpecialsSelectors.selectSpecialsError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
