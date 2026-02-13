import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-completed-tip',
  templateUrl: './completed-tip.component.html',
  styleUrls: ['./completed-tip.component.scss'],
})
export class CompletedTipComponent implements OnInit {
  page = 4;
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
