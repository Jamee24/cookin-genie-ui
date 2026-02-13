import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { Location } from '@angular/common';
import { UiDialogModule } from '@cookingenie/dialog';

@Component({
  selector: 'cg-chef-app',
  standalone: true,
  imports: [CommonModule, IconsComponent, UiDialogModule],
  templateUrl: './chef-app.component.html',
  styleUrls: ['./chef-app.component.scss'],
})
export class ChefAppComponent {

  isLocationNeeded = false;

  constructor(private _location: Location) { }

  backClicked() {
    this._location.back();
  }

  dialogOpen() {
    this.isLocationNeeded = true;
  }

  dialogClosed() {
    this.isLocationNeeded = false;
  }
}
