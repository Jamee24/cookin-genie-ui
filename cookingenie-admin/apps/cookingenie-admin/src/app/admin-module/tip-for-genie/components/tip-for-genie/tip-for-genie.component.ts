import { Component, OnInit } from '@angular/core';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { TipModel } from '../../model/tip-for-genie.model';
import { TipForGenieService } from '../../services/tip-for-genie.service';

@Component({
  selector: 'app-tip-for-genie',
  templateUrl: './tip-for-genie.component.html',
  styleUrls: ['./tip-for-genie.component.scss'],
})
export class TipForGenieComponent implements OnInit {
  public isEdit = false;
  public totalRecords = 0;
  public tipId: any;
  public hasNoDataFound = false;
  public insertmodel = {} as TipModel;
  public tipCollection = [];
  statusId: boolean;
  public decimalAccept = 2;
  constructor(
    private tfgService: TipForGenieService,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.getTipListingdata();
  }
  getTipListingdata(): void {
    var model = {
      statusId: null,
    };
    this.tfgService.GetTipListing(model).subscribe((res) => {
      if (res) {
        this.tipCollection = res?.data;
        this.hasNoDataFound = res?.data?.length > 0 ? false : true;
      }
    });
  }

  updatetipList(item: any): void {
    this.insertmodel.Id = item.id;
    this.insertmodel.Price = item.price;
    this.isEdit = true;
  }

  onSubmit(): void {
    this.tfgService.UpdateTipListing(this.insertmodel).subscribe((result) => {
      if (result?.data?.item1) {
        this.isEdit = false;
        this.resetForm();
        this.getTipListingdata();
      } else {
        this.alertService.error(result?.data?.item2);
        this.isEdit = false;
        this.resetForm();
      }
    });
  }
  resetForm(): void {
    this.insertmodel.Price = '';
    this.insertmodel.Id = Guid.EMPTY;
    this.isEdit = false;
  }
}
