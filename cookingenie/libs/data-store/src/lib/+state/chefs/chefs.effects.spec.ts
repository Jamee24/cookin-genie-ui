import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { hot } from 'jasmine-marbles';
import { Observable } from 'rxjs';

import * as ChefsActions from './chefs.actions';
import { ChefsEffects } from './chefs.effects';

describe('ChefsEffects', () => {
  let actions: Observable<Action>;
  let effects: ChefsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        ChefsEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(ChefsEffects);
  });

  describe('loadChefs$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: ChefsActions.loadChefs() });

      const expected = hot('-a-|', {
        a: ChefsActions.loadChefsSuccess({ chefs: [] }),
      });

      expect(effects.loadChefs$).toBeObservable(expected);
    });
  });
});
