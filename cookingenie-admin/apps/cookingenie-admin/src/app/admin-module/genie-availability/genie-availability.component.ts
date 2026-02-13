import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import {DEFAULT_DATE_YEAR_MONTH_DAYS, DefaultPageSize, GenieService, IGenieAvailabilityModel, Media } from '@cookingenie/utility';
import { format } from 'date-fns';
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-genie-availability',
  templateUrl: './genie-availability.component.html',
  styleUrl: './genie-availability.component.scss',
})
export class GenieAvailabilityComponent implements OnInit {

  public filter: IGenieAvailabilityModel = {
    ZipCode: null,
    SelectedDate: {
      PreferredDate: format(new Date(),DEFAULT_DATE_YEAR_MONTH_DAYS),
      StartDate: format(new Date(),DEFAULT_DATE_YEAR_MONTH_DAYS),
      EndDate: null,
      Deviation: 0,
      Duration: null,
      ToTime: null,
      FromTime: null,
    },
    GenieName: null,
    Page: 1,
    PerPage: 10,
  };
  public pagingModel = {
    currentPage: 1,
    pageSize: DefaultPageSize,
    totalRecords: 0,
  };  
  public previousPage=0;
  public filterForm!: FormGroup;
  public genieAvailabilityData!: any;
  public dayArr: { date: string; day: string }[] = [];
  public showMoreIntervals: boolean[][] = [];
  public totalRecords=0;
  public config = {
    showWeekNumbers: false,
    containerClass: 'theme-green',
    dateInputFormat: 'MM-DD-YYYY',
    minDate: new Date()
  };
  public pagingDisabled=true;
  private ngUnsubscribe$ = new Subject<void>();

  constructor(private fb: FormBuilder, private genieService: GenieService, private media: Media) {
    this.setForm();

    this.filterForm?.controls['genieName']?.valueChanges.pipe(
      debounceTime(300)).subscribe((value: string) => {
        this.searchByGenie(value);
      });

    this.filterForm?.controls['zipCode']?.valueChanges.pipe(
      debounceTime(300)).subscribe((value: string) => {
        this.searchByZipCode(value);
      });

      this.filterForm?.get('date')?.valueChanges.subscribe((newDate) => {
        this.onDateChange(newDate);
      });
  }

  ngOnInit(): void {
    this.getGenieAvailability();
  }

  setForm() {
    this.filterForm = this.fb.group(
      {
        date: [new Date()],
        genieName: [null],
        zipCode: [null]
      }
    );
  }

  getGenieAvailability(): void {
    this.genieService.getGenieAvailability(this.filter).pipe(takeUntil(this.ngUnsubscribe$)).subscribe((data) => {
      if (data) {        
        this.pagingDisabled=false;
        this.genieAvailabilityData = data.data;
        if (this.genieAvailabilityData.length > 0) {
          this.totalRecords=this.genieAvailabilityData[1].totalRecords;
          this.pagingModel.totalRecords=this.totalRecords;
          const availability = this.genieAvailabilityData[1].availability;
          this.dayArr = [];
          availability.forEach((x) => {
            const date = x.date;
            const day = new Date(date).toLocaleString('en-US', { weekday: 'long' });
            this.dayArr.push({ date: date, day: day })
          })

          this.genieAvailabilityData.forEach((item, i) => {
            this.showMoreIntervals[i] = [];
            item.availability.forEach((availability, j) => {
              this.showMoreIntervals[i][j] = false;
            });
          });
        }else if(this.genieAvailabilityData.length == 0){
          this.totalRecords=0;
        }
      }
    })
  }

  onDateChange(date){
    const startDate=format(new Date(date),DEFAULT_DATE_YEAR_MONTH_DAYS)
    this.filter.SelectedDate.StartDate=startDate;
    this.filter.SelectedDate.PreferredDate=startDate;
    this.getGenieAvailability();    
  }
  searchByGenie(genie: string) {
    this.filter.GenieName = genie;
    this.getGenieAvailability();
  }

  cancelGenieFilter() {
    this.filter.GenieName = null;
    this.filterForm?.controls['genieName']?.setValue(null);
    this.getGenieAvailability();
  
  }

  cancelZipcodeilter() {
    this.filter.ZipCode = null;
    this.filterForm?.controls['zipCode']?.setValue(null);
    this.getGenieAvailability();
  }

  searchByZipCode(zipCode: string) {
    if (zipCode == '') {
      this.filter.ZipCode=null;
    }
    else {
      this.filter.ZipCode = zipCode;
    }
    this.getGenieAvailability();
  }


  onPagingSizeChange(event: any): void {
    if (event) {
      this.pagingDisabled=true;
      this.filter.Page = 1;
      this.filter.PerPage = event;
      this.pagingModel.currentPage=1;
      this.pagingModel.pageSize=event;
      this.getGenieAvailability();
    }
  }

  onPagingChange(event: any): void {
    if (event != this.filter.Page) {
      this.pagingDisabled=true;
      this.previousPage = event;
      this.filter.Page = event;
      this.pagingModel.currentPage=event;
      this.getGenieAvailability();
    }
  }


  toggleShowMore(itemIndex: number, availabilityIndex: number): void {
    this.showMoreIntervals[itemIndex][availabilityIndex] = !this.showMoreIntervals[itemIndex][availabilityIndex];
  }

  generateExcel(): void {
    const payload = {
      ZipCode: this.filter.ZipCode,
      GenieName:this.filter.GenieName,
      SelectedDate: {
        PreferredDate: this.filter.SelectedDate.StartDate,
        StartDate: this.filter.SelectedDate.StartDate,
        EndDate: null,
        Deviation: 0,
        Duration: null,
        ToTime: null,
        FromTime: null,
      }
    }
    this.genieService.downloadGenieAvailability(payload).pipe(takeUntil(this.ngUnsubscribe$)).subscribe((result) => {
      this.media.downloadFile(result, 'Availability_report.csv');
    });
  }

}
