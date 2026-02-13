import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pending-tip',
  templateUrl: './pending-tip.component.html',
  styleUrls: ['./pending-tip.component.scss'],
})
export class PendingTipComponent implements OnInit {
  page = 4;

  isMultipleDisburement = true;
  singlePay = false;
  public pagingDisabled: boolean = false;

  constructor() {}

  ngOnInit(): void {}

  loadPage(page: number): void {
    this.pagingDisabled = true;
    this.apiCall();
  }

  apiCall() {
    // API call logic
    this.pagingDisabled = false;
  }

}
