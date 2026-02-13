import { Component, OnInit } from '@angular/core';
import { SurveyService, DefaultPageSize } from '@cookingenie/utility';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-exit-survey',
  templateUrl: './exit-survey.component.html',
  styleUrls: ['./exit-survey.component.scss'],
})
export class ExitSurveyComponent implements OnInit {
  colorTheme = 'theme-dark-blue';
  bsConfig: Partial<BsDatepickerConfig>;
  date = null;
  public dataList = null;
  public previousPage = 1;
  public filter: any = {
    PerPage: DefaultPageSize,
    Page: 1,
    DateRange: null,
  };
  public surveyResponse = [];
  public selectedRow = 0;
  public pagingDisabled: boolean = false;

  constructor(
    private surveyService: SurveyService,
    private datePipe: DatePipe
  ) {
    this.bsConfig = Object.assign(
      {},
      {
        containerClass: this.colorTheme,
        isAnimated: true,
        showWeekNumbers: false,
      }
    );
  }
  ngOnInit(): void {
    this.getSurveyList();
  }
  getSurveyList(): void {
    this.surveyService.getSurveyList(this.filter).subscribe((result) => {
      if (result) {
        this.surveyResponse = [];
        this.dataList = result?.data;
        if (this.dataList.collection.length > 0) {
          this.surveyResponse = JSON.parse(
            this.dataList.collection[0].userResponse
          );
        }
      }
      this.pagingDisabled = false;
    });
  }
  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filter.Page) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getSurveyList();
    }
  }
  getAnswerData(item: any, i: number): void {
    this.surveyResponse = JSON.parse(item.userResponse);
    this.selectedRow = i;
  }
  datepick(): void {
    if (this.date != null) {
      const date = [];
      date.push(this.datePipe.transform(this.date[0], 'yyyy-MM-dd'));
      date.push(this.datePipe.transform(this.date[1], 'yyyy-MM-dd'));
      this.filter.PageNumber = 1;
      this.filter.Page = 1;
      this.filter.DateRange = date;
      this.getSurveyList();
    }
  }
  reset(): void {
    this.date = null;
    this.filter.PageNumber = 1;
    this.filter.DateRange = null;
    this.getSurveyList();
  }
}
