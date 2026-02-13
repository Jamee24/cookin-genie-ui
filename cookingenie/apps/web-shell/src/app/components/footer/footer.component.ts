import { AfterViewInit, Component } from '@angular/core';
import { selectIsUserLoggedIn } from '@cookingenie/data-store';
import { environment as env } from '@env/environment';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';

@Component({
  selector: 'cg-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements AfterViewInit {

  public currentYear = 0;
  public wpUrl = env.wordpressBlogUrl;
  isUserLoggedIn$ = of(false);

  constructor(private store: Store) {
    this.currentYear = Number(new Date().getFullYear());
  }

  ngAfterViewInit(): void {
    this.isUserLoggedIn$ = this.store.select(selectIsUserLoggedIn);
  }
}
