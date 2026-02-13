import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { Store } from '@ngrx/store';
import { LogOut } from '@cookingenie/data-store';

@Component({
  selector: 'cg-logout',
  standalone: true,
  imports: [CommonModule],
  template: ``,
  // styleUrls: ['./logout.component.scss'],
})
export class LogoutComponent implements OnInit {
  private spinnerService = inject(SpinnerService);
  private store$ = inject(Store);

  ngOnInit(): void {
    this.spinnerService.showSpinner();
    this.logout();
  }

  logout(): void {
    this.store$.dispatch(LogOut());
  }
}
