import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, NgForm } from '@angular/forms';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import {
  GenieService, DefaultPageSize,
  RoleTypes, Regexp
} from '@cookingenie/utility';
import { ISubAdminModel } from '../../model/subAdminModel';
import { ManageSubAdminService } from '../../services/manage-sub-admin.service';

@Component({
  selector: 'app-manage-sub-admin',
  templateUrl: './manage-sub-admin.component.html',
  styleUrls: ['./manage-sub-admin.component.scss'],
})
export class ManageSubAdminComponent implements OnInit, AfterViewInit {
  @ViewChild('submitButton') submitButton: any;
  @ViewChild('f') form!:NgForm;

  public isEdit = false;
  public isPhoneExist = false;
  public isEmailExist = false;
  public applicationFeatureList;
  public ngUnsubscribe$ = new Subject();
  public subAdminModel = {} as ISubAdminModel;
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public emailChangeSubject: Subject<string> = new Subject();
  public phoneChangeSubject: Subject<string> = new Subject();
  public emailPattern = Regexp.email;
  public namePattern: RegExp = /^[a-zA-Z ]+$/;;
  public dataList: any;
  previousPage = 1;
  filter: any = {
    searchText: '',
    PerPage: DefaultPageSize,
    Page: 1,
    SortBy: '',
    Reverse: false,
  };
  public isSubmitDisabled = false;
  public pagingDisabled: boolean = false;

  constructor(
    private _subAdminService: ManageSubAdminService,
    private genieService: GenieService,
    private alertService: ToastrService
  ) {
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.filter.page = 1;
        this.getSubAdminList();
      });

      this.emailChangeSubject.pipe(
        debounceTime(500)
      ).subscribe((email) => {
       this.onCheckEmailExist(email);
      });

      this.phoneChangeSubject.pipe(
        debounceTime(500)
      ).subscribe((phoneNo) => {
       this.onCheckPhoneUnique(phoneNo);
      });
  }

  ngOnInit(): void {
    this.getApplicationFeatureList();
    this.getSubAdminList();
  }

  ngAfterViewInit(): void {
    this.form?.statusChanges?.subscribe(() => {
      this.submitButton.nativeElement.disabled = !this.form.valid || this.isEmailExist || this.isPhoneExist;
    });
  }

  searchByName(text): void {
    this.searchQueryChanged.next(text);
  }

  preventLeadingSpace(event: any) {
    if (event.target.value.length === 0 && event.key === ' ') {
      event.preventDefault();
    }
  }

  onSubmit(form: NgForm): void {
    if(this.isPhoneExist){
      this.alertService.error('This phone number already exists!');
      return;
    }
    this.submitButton.nativeElement.disabled = true;
    this.subAdminModel.roleId = RoleTypes.SubAdmin;
    this.subAdminModel.isNew = this.subAdminModel.id != null ? false : true;
    this.subAdminModel.userId = this.subAdminModel.id;
    this._subAdminService
      .saveSubAdmin(this.subAdminModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (!this.subAdminModel.userId) {
          this.alertService.success('Sub-Admin added successfully!');
        } else {
          this.alertService.success('Sub-Admin updated successfully!');
        }
        this.resetForm();
        form.resetForm();
        setTimeout(() => {
          this.getSubAdminList();
        }, 1000);
        
      });
  }



  resetForm(): void {
    this.subAdminModel = {} as ISubAdminModel;
    this.subAdminModel.id = Guid.createEmpty().toString();
    this.isEdit = false;
    this.isEmailExist=false;
    this.isPhoneExist=false;
  }

  getApplicationFeatureList() {
    this._subAdminService
      .getApplicationFeatureDropdownList()
      .subscribe((result) => {
        this.applicationFeatureList = result?.data;
      });
  }

  phoneChange(event:string){
    this.isPhoneExist=false;
    this.phoneChangeSubject.next(event);
  }

  onCheckPhoneUnique(event): void {
    const payload = {
      phoneNumber: event,
      userId:
        this.subAdminModel.id == Guid.EMPTY ? null : this.subAdminModel.id,
      roleId: RoleTypes.SubAdmin,
    };
    this.genieService
      .CheckPhoneNumberExist(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.isPhoneExist = res?.data;
      });
  }

  emailChange(email: string) {
    this.isEmailExist=false;
    this.emailChangeSubject.next(email);
  }

  onCheckEmailExist(event): void {
    const payload = {
      email: event,
      userId:
        this.subAdminModel.id == Guid.EMPTY ? null : this.subAdminModel.id,
      roleId: RoleTypes.SubAdmin,
    };
    this.genieService
      .CheckEmailExist(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.isEmailExist = res?.data;
      });
  }

  getSubAdminList(): void {
    this._subAdminService.getSubAdminList(this.filter).subscribe((result) => {
      this.dataList = result?.data;
      this.pagingDisabled = false;
    });
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    if (page != this.filter.Page) {
      this.previousPage = page;
      this.filter.Page = page;
      this.getSubAdminList();
    }
  }

  updateSubAdmin(item: any): void {
    this.isEmailExist=false;
    this.isPhoneExist=false;
    const cloneItem = { ...item };
    this.subAdminModel = cloneItem;
    const list = cloneItem.permissionList.map((x) => x.id);
    this.subAdminModel.userApplicationFeature = list;
    this.isEdit = true;
  }

  getPermissionListString(item, i) {
    const nameList = item.map((x) => x.name);
    return nameList.join(', ');
  }

  getInitials(fullName) {
    if (fullName == null) {
      return;
    }
    var initials = fullName.match(/\b\w/g) || [];
    return ((initials.shift() || '') + (initials.pop() || '')).toUpperCase();
  }
}
