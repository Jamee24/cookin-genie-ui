import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { add, addHours, format } from 'date-fns';
import { SharedService } from '@cookingenie/utility';
import { WindowRef } from '@cookingenie/utility';
import { AvailableTimeDropdown } from '@cookingenie/availability';
import { CommonModule } from '@angular/common';
import { MatDrawerMode, MatSidenavModule } from '@angular/material/sidenav';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../admin-footer/admin-footer.component';
import { LayoutModule } from '@angular/cdk/layout';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, SidebarComponent, RouterModule, FooterComponent, MatSidenavModule, LayoutModule],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class LayoutComponent implements OnInit {
  public opened = true;
  public mode: MatDrawerMode = 'side';
  public fixedOption = {
    fixed: true,
    top: 0,
    bottom: 0,
  };
  public identityData: any;

  public minRange = 0;
  public maxRange = 24;
  public interval = 60; // Interval in Minutes

  constructor(private sharedService: SharedService) { }

  ngOnInit() {
    this.identityData = WindowRef.identity;
    this.createTimeSlots();
  }

  toggleSideBar() {
    this.opened = !this.opened;
  }

  createTimeSlots(): void {
    // let date = new Date();
    // const year = new Date().getFullYear();
    // const newTimeArray = [];
    // date = new Date(year, 1, 1, 0, 0, 0);
    // let min = this.minRange;
    // for (let i = this.minRange; i < (this.maxRange + 1); i++) {
    //   let newHour = addHours(new Date(year, 1, 1, min), 1);
    //   newTimeArray.push(format(newHour, 'hh:mm a'));
    //   min++;
    // }
    // this.sharedService.setTimeRange(newTimeArray);

    // let times = []; // time array
    let tt = this.minRange; // start time
    let newTimeArray: AvailableTimeDropdown[] = [];
    for (var i = 0; tt < 24 * 60; i++) {
      let hh = Math.floor(tt / 60).toLocaleString('en-US', {
        minimumIntegerDigits: 2,
        useGrouping: false,
      }); // getting hours of day in 0-24 format
      let mm = (tt % 60).toLocaleString('en-US', {
        minimumIntegerDigits: 2,
        useGrouping: false,
      }); // getting minutes of the hour in 0-55 format
      let format24Hour = hh + ':' + mm;
      const obj: AvailableTimeDropdown = {
        value: format24Hour,
        label: this.formatTime(format24Hour),
      };
      newTimeArray.push(obj);
      tt = tt + this.interval;
    }
    this.sharedService.setTimeRange(newTimeArray);
  }

  formatTime(timeString: string) {
    const [hourString, minute] = timeString.split(':');
    const hour = +hourString % 24;
    return (hour % 12 || 12) + ':' + minute + (hour < 12 ? ' AM' : ' PM');
  }
}
