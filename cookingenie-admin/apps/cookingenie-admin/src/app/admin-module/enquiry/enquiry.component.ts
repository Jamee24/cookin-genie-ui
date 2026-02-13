import { Component, OnInit } from '@angular/core';
import { EnquiryService, DefaultPageSize } from '@cookingenie/utility';

@Component({
  selector: 'app-enquiry',
  templateUrl: './enquiry.component.html',
  styleUrls: ['./enquiry.component.scss'],
})
export class EnquiryComponent implements OnInit {
  PageNumber: number = 1;
  dataList: any;
  paging = { totalRecords: 0 };
  previousPage: number = 1;
  filter: any = { PerPage: DefaultPageSize, Page: 1, SortBy: '' };
  visibleIndex = -1;
  public pagingDisabled: boolean = false;

  constructor(private enquiryService: EnquiryService) {}

  ngOnInit() {
    this.getEnquiries();
  }

  getEnquiries() {
    this.enquiryService.Post(this.filter).subscribe((result) => {
      this.dataList = result?.data;
      this.pagingDisabled = false;
    });
  }

  sort(sortBy) {
    let _this = this;
    if (sortBy === _this.filter.sortBy) {
      _this.filter.reverse = !_this.filter.reverse;
    } else {
      _this.filter.sortBy = sortBy;
      _this.filter.reverse = false;
    }
    _this.getEnquiries();
  }

  loadPage(page: number) {
    this.pagingDisabled = true;
    if (page != this.filter.PageNumber) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getEnquiries();
    }
  }
}
