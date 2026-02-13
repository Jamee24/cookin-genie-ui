import { Component, Inject, OnInit, Optional } from '@angular/core';
import { Response } from 'express';
import { RESPONSE } from '@nguniversal/express-engine/tokens';

@Component({
  selector: 'cg-page-404',
  templateUrl: './page-404.component.html',
  styleUrls: ['./page-404.component.scss'],
})
export class Page404Component implements OnInit {
  private response: Response;

  constructor(@Optional() @Inject(RESPONSE) res: Response) {
    this.response = res;
  }

  ngOnInit(): void {
    if (this.response) {
      this.response.status(404);
    }
  }
}
