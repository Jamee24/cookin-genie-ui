import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import * as data from '../../../../../assets/json/genie-menu-data.json';
import { ComboService } from '@cookingenie/utility';
import { Location } from '@angular/common';

@Component({
  selector: 'app-combo-detail',
  templateUrl: './combo-detail.component.html',
  styleUrls: ['./combo-detail.component.scss'],
})
export class ComboDetailComponent implements OnInit {
  public showFullDescription = false;
  private tempData: any = (data as any).default;
  public categoryCollections = [];
  private ngUnsubscribe$ = new Subject<boolean>();
  comboId: any;
  comboCollection: any = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private comboService: ComboService,
    private location: Location
  ) {
    this.route.params
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((params: any) => {
        if (params && params['comboId']) {
          this.comboId = params['comboId'];
        }
      });
  }

  ngOnInit(): void {
    this.categoryCollections = this.tempData.dishListGroupByCategory;
    this.getComboDetail();
  }

  getComboDetail(): void {
    this.comboService.getComboFullDetail(this.comboId).subscribe((result) => {
      this.comboCollection = result?.data;
      this.categoryCollections = result?.data?.category;
      if (this.comboCollection.statusId == 1) {
        sessionStorage.setItem('activetab', 'combo');
      }
      if (this.comboCollection.statusId == 4) {
        sessionStorage.setItem('draft', 'combo');
      }
      if (this.comboCollection.statusId == 2) {
        sessionStorage.setItem('pending', 'combo');
      }
    });
  }
  edit(comboId: any) {
    this.router.navigate(['/combo/update', comboId]);
  }
  showMoreDescription(): void {
    this.showFullDescription = !this.showFullDescription;
  }

  goToProfile(paramId: any): void {
    this.router.navigate(['/genie/profile', paramId]);
  }

  //back(statusId: any): void {
  //  this.router.navigate(['/profile', statusId])
  //}

  goBack(): void {
    this.location.back();
  }
}
