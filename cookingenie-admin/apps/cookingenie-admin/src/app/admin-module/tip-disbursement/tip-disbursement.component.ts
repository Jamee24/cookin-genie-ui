import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TipForGenieService } from '../tip-for-genie/services/tip-for-genie.service';

@Component({
  selector: 'app-tip-disbursement',
  templateUrl: './tip-disbursement.component.html',
  styleUrls: ['./tip-disbursement.component.scss'],
})
export class TipDisbursementComponent implements OnInit {
  public hasActiveTabIndex = 1;
  constructor(
    private tfgService: TipForGenieService,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.getOrderTipList();
  }
  navTabChange(index: number): void {
    this.hasActiveTabIndex = index;
    sessionStorage.setItem('genieProfilActiveTabIndex', index.toString());
  }
  getOrderTipList() {
    var model = {};
    this.tfgService
      .getOrderTipDisbursementListing(model)
      .subscribe((result) => {});
  }
}
