import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

import { GenieService } from '@cookingenie/utility';
import { IGenieViewModel } from '../combos/components/Filter/Model/IGenieViewModel';

@Component({
  selector: 'app-custom-notification',
  templateUrl: './custom-notification.component.html',
  styleUrls: ['./custom-notification.component.scss'],
})
export class CustomNotificationComponent implements OnInit {
  public searchQueryChanged: Subject<string> = new Subject<string>();
  geniesCollection: any = [];
  public hasNoDataFound = false;
  public ngUnsubscribe$ = new Subject();
  public totalRecords = 0;
  public selectedCustomGenieId = [];
  public selectedGenies:IGenieViewModel[]=[];
  public geniesCollectionclone = [];
  public disablecustomnotificaion = true;
  public searchByName: any = null;
  showError = false;
  submitted = false;
  public filterModel = { SearchName: null };
  public showSelectedGenie:boolean=false;
  dynamicForm: FormGroup;

  public selectAllcheckbox = false;
  constructor(
    private _alertService: ToastrService,
    private genieService: GenieService,
    private formBuilder: FormBuilder
  ) {
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.filterModel.SearchName = res;
        this.geniefilterList();
      });
  }

  ngOnInit(): void {
    this.setForm();
    this.genieList();
  }

  setForm() {
    this.dynamicForm = this.formBuilder.group({
      GenieId: [this.selectedCustomGenieId],
      Description: [
        null,
        [
          Validators.minLength(1),
          Validators.maxLength(500),
          Validators.required,
        ],
      ],
      Subject: [
        null,
        [
          Validators.minLength(1),
          Validators.maxLength(100),
          Validators.required,
        ],
      ],
    });
  }
  get f() {
    return this.dynamicForm.controls;
  }
  geniefilterList() {
    if (this.filterModel.SearchName) {
      this.geniesCollection = this.geniesCollectionclone.filter((obj) =>
        obj.genieName
          .toLowerCase()
          .includes(this.filterModel.SearchName.toLowerCase())
      );
    } else {
      this.geniesCollection = this.geniesCollectionclone;
    }
    
    this.totalRecords = this.geniesCollection.length;
    this.hasNoDataFound = this.geniesCollection.length > 0 ? false : true;
    var totalselectedCount = this.geniesCollection.filter(
      (obj) => obj.selected
    );
    if (this.totalRecords === totalselectedCount.length) {
      this.selectAllcheckbox = true;
    } else {
      this.selectAllcheckbox = false;
    }
  }
  genieList() {
    this.genieService.GetGeniesForNotification().subscribe((result) => {
      if (result) {
        this.geniesCollection = result.data;
        this.geniesCollectionclone = result.data;
        for (var i = 0; i < this.geniesCollection.length; i++) {
          if (
            this.selectedCustomGenieId.includes(
              this.geniesCollection[i].genieId
            ) === true
          ) {
            this.geniesCollection[i].selected = true;
          } else {
            this.geniesCollection[i].selected = false;
          }
        }
        this.totalRecords = this.geniesCollection.length;
        this.hasNoDataFound = this.geniesCollection.length > 0 ? false : true;
      }
    });
  }
  searchByCode(text): void {
    // this.selectedCustomGenieId.length = 0;
    // this.geniesCollection.forEach((item) => {
    //   item.selected = false;
    // });
    // this.selectAllcheckbox = false;
    this.searchQueryChanged.next(text);
  }

  singlegeniecheck(genieId, event): void {
    const checked = event.target.checked;
    this.geniesCollection.forEach((x) => {
      if (x.genieId === genieId) {
        x.selected = checked;
      }
    });
    var totalselectedCount = this.geniesCollection.filter(
      (obj) => obj.selected
    );
    totalselectedCount.forEach((x) => {
      if (this.selectedCustomGenieId.includes(x.genieId) === false) {
        this.selectedCustomGenieId.push(x.genieId);
        this.selectedGenies.push({Id:x.genieId,Name:x.genieName,isSelected:true});
      }
    });
    if (!checked) {
      this.selectedCustomGenieId.forEach((element, index) => {
        if (element == genieId) this.selectedCustomGenieId.splice(index, 1);
      });
      this.selectedGenies.forEach((element, index) => {
       if (element.Id == genieId) this.selectedGenies.splice(index, 1);
      });
    }

    if (this.selectedCustomGenieId.length > 0) {
      this.disablecustomnotificaion = false;
    } else {
      this.disablecustomnotificaion = true;
    }
    var totalselectedCount = this.geniesCollection.filter(
      (obj) => obj.selected
    );
    if (this.geniesCollection.length === totalselectedCount.length) {
      this.selectAllcheckbox = true;
    } else {
      this.selectAllcheckbox = false;
    }
  }

  selectAll(event) {
    this.selectAllcheckbox = true;
    const checked = event.target.checked;
    this.geniesCollection.forEach((item) => {
      if (!checked) {
        this.selectedCustomGenieId.forEach((element, index) => {
          if (element == item.genieId)
            this.selectedCustomGenieId.splice(index, 1);
          item.selected = checked;
        });
        this.selectedGenies.forEach((element, index) => {
          if (element.Id == item.genieId) this.selectedGenies.splice(index, 1);
         });
      } else {
        item.selected = checked;
      }
    });
    var totalselectedCount = this.geniesCollection.filter(
      (obj) => obj.selected
    );
    totalselectedCount.forEach((x) => {
      if (this.selectedCustomGenieId.includes(x.genieId) === false) {
        this.selectedCustomGenieId.push(x.genieId);
        this.selectedGenies.push({Id:x.genieId,Name:x.genieName,isSelected:true});
      }
    });
    if (this.selectedCustomGenieId.length > 0) {
      this.disablecustomnotificaion = false;
    } else {
      this.disablecustomnotificaion = true;
    }
  }
  clearFilter(){
    this.selectedCustomGenieId = [];
    this.selectedGenies=[];
    this.geniesCollection.forEach((item) => {
      item.selected = false;
    });
    this.selectAllcheckbox = false;
  }

  get sortedGenies():IGenieViewModel[]{
    return this.selectedGenies.sort((a, b) => a.Name.trim().localeCompare(b.Name.trim()));
  }

  onSubmit() {
    this.submitted = true;
    if (this.dynamicForm.invalid) {
      this.submitted = false;
      this.showError = true;
      return;
    } else if (this.dynamicForm.controls.Description.value.trim() === '') {
      this._alertService.error('Please provide some content in description.');
      this.submitted = false;

      this.showError = true;
      return;
    } else if (this.dynamicForm.controls.Subject.value.trim() === '') {
      this._alertService.error('Please provide some content in subject.');
      this.submitted = false;

      this.showError = true;
      return;
    } else if (this.dynamicForm.controls.GenieId.value.length === 0) {
      this._alertService.error('No genie selected.');
      this.submitted = false;

      this.showError = true;
      return;
    } else {
      if (this.dynamicForm.valid) {
        try {
          this.showError = false;
          this.genieService
            .sendCustomNotification(this.dynamicForm.value)
            .subscribe((result) => {
              this._alertService.success('Notification send successfully.');
              this.submitted = false;
              this.cancel();
            });
        } catch (e) {
          this.submitted = false;
        }
      } else {
        this.submitted = false;
      }
    }
  }
  cancel() {
    this.showError = false;
    this.geniesCollection.forEach((item) => {
      this.selectAllcheckbox = false;
      this.selectedCustomGenieId.forEach((element, index) => {
        if (element == item.genieId)
          this.selectedCustomGenieId.splice(index, 1);
        item.selected = false;
      });
      this.selectedGenies.forEach((element, index) => {
        if (element.Id == item.genieId)
          this.selectedGenies.splice(index, 1);
      });
    });
    this.setForm();
  }
}
