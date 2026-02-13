import { Chef } from './chefs.models';
import {
  chefsAdapter,
  ChefsPartialState,
  initialChefsState,
} from './chefs.reducer';
import * as ChefsSelectors from './chefs.selectors';

describe('Chefs Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getChefsId = (it: Chef) => it.genieId;
  const createChef = (id: string, name = '') =>
    ({
      genieId: id,
      genieName: name || `name-${id}`,
    } as Chef);

  let state: ChefsPartialState;

  beforeEach(() => {
    state = {
      chefs: chefsAdapter.setAll(
        [
          createChef('PRODUCT-AAA'),
          createChef('PRODUCT-BBB'),
          createChef('PRODUCT-CCC'),
        ],
        {
          ...initialChefsState,
          selectedId: 'PRODUCT-BBB',
          error: ERROR_MSG,
          loaded: true,
        }
      ),
    };
  });

  describe('Chefs Selectors', () => {
    it('selectAllChefs() should return the list of Chefs', () => {
      const results = ChefsSelectors.selectAllChefs(state);
      const selId = getChefsId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('selectChefsLoaded() should return the current "loaded" status', () => {
      const result = ChefsSelectors.selectChefsLoaded(state);

      expect(result).toBe(true);
    });

    it('selectChefsError() should return the current "error" state', () => {
      const result = ChefsSelectors.selectChefsError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
