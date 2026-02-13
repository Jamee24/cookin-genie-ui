import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { hot } from 'jasmine-marbles';
import { Observable } from 'rxjs';

import * as SpecialsActions from './specials.actions';
import { SpecialsEffects } from './specials.effects';

describe('SpecialsEffects', () => {
  let actions: Observable<Action>;
  let effects: SpecialsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        SpecialsEffects,
        provideMockActions(() => actions),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(SpecialsEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: SpecialsActions.initSpecials() });

      const expected = hot('-a-|', {
        a: SpecialsActions.loadSpecialsSuccess({ specials: [] }),
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
