import { Component, OnInit, OnDestroy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Media, DefaultPageSize, TagManagementService } from '@cookingenie/utility';
import { ItemTag } from '../../model/item-tag';
import { Subject } from 'rxjs/internal/Subject';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { IFilterModel } from '../../../menu-management/model/cuisine';
import { DomSanitizer } from '@angular/platform-browser';
import { Guid } from 'guid-typescript';
@Component({
  selector: 'app-tag-master',
  templateUrl: './tag-master.component.html',
  styleUrls: ['./tag-master.component.scss'],
})
export class TagMasterComponent implements OnInit, OnDestroy {
  PageNumber = 1;
  dataList: any;
  paging = { totalRecords: 0 };
  previousPage = 1;
  totalRecords = 0;
  filter: any = { Name: '', PerPage: DefaultPageSize, Page: 1, SortBy: '' };
  public searchCode: any;
  public imagePath: any = './assets/images/upload_image.png';
  public searchQueryChanged: Subject<string> = new Subject<string>();
  public spinnerVisible = false;
  public fileModel: any = null;
  public fileDemensionNotMatch = false;
  public itemTagModel = {} as ItemTag;
  public filterModel = {} as IFilterModel;
  public editId: any = null;
  public hasNoDataFound = false;
  public ngUnsubscribe$ = new Subject();
  public pagingDisabled: boolean = false;

  constructor(
    private tagManagementService: TagManagementService,
    private alertService: ToastrService,
    private sanitizer: DomSanitizer,
    private media: Media
  ) {
    this.searchQueryChanged
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe((res) => {
        this.filterModel.page = 1;
        this.filter.Name = res;
        this.tagList();
      });
  }

  ngOnInit(): void {
    this.filterModel.page = 1;
    this.filterModel.perPage = 10;
    this.filterModel.name = '';
    this.tagList();
  }

  submit() {
    var model = {
      TagId: this.itemTagModel.tagId,
      Name: this.itemTagModel.name,
      Description: this.itemTagModel.description,
      Filemodel: this.fileModel,
      FileId: this.itemTagModel.fileId,
      FilePath: this.itemTagModel.actualPath,
    };
    this.tagManagementService
      .insertItemTag(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (this.editId != null) {
          this.alertService.success('Tag update successfully');
        } else {
          this.alertService.success('Tag insert successfully');
        }
        this.cancel();
        this.tagList();
      });
  }

  onFileChange(event: any) {
    let reader = new FileReader();
    if (event.target.files && event.target.files.length > 0) {
      this.fileDemensionNotMatch = false;
      let file = event.target.files[0];
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      reader.readAsDataURL(file);
      reader.onload = (e: any) => {
        setTimeout(() => {
          const width = img.naturalWidth;
          const height = img.naturalHeight;
          window.URL.revokeObjectURL(img.src);
          let isMatchWidth = width == 48;
          let isMatchHeight = height == 48;
          if (!isMatchWidth || !isMatchHeight) {
            this.fileDemensionNotMatch = true;
            this.alertService.error('Image size should be 48x48');
            return;
          } else {
            this.spinnerVisible = true;
            let filesAmount = event.target.files.length;
            for (let i = 0; i < filesAmount; i++) {
              this.media
                .uploadImages(event.target.files[i])
                .pipe(takeUntil(this.ngUnsubscribe$))
                .subscribe((result) => {
                  if (result.data != null) {
                    this.fileModel = result.data;
                    this.itemTagModel.fileModel = this.fileModel;
                    this.imagePath = this.sanitizer.bypassSecurityTrustUrl(
                      window.URL.createObjectURL(file)
                    );
                    setTimeout(() => {
                      this.spinnerVisible = false;
                      this.fileDemensionNotMatch = false;
                    }, 100);
                  }
                });
            }
          }
        }, 500);
      };
    }
  }
  tagList() {
    this.tagManagementService
      .itemTagList(this.filterModel)
      .subscribe((result) => {
        if (result) {
          this.dataList = result?.data;
          this.totalRecords = result?.data[0].totalRecord;
          this.hasNoDataFound = this.dataList.length > 0 ? false : true;
        }
        this.pagingDisabled = false;
      });
  }
  deleteTag(id) {
    this.tagManagementService
      .deleteTag(id)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.alertService.success('Tag deleted successfully');
        this.tagList();
      });
  }
  cancel() {
    this.itemTagModel = {} as ItemTag;
    this.editId = null;
    this.fileModel = null;
    this.imagePath = './assets/images/upload_image.png';
  }
  update(tag) {
    this.editId = tag.tagId;
    this.itemTagModel.tagId = tag.tagId;
    this.itemTagModel.description = tag.description;
    this.itemTagModel.fileId = tag.fileId;
    this.itemTagModel.name = tag.name;
    this.itemTagModel.filePath = tag.filePath;
    this.fileModel = null;
    this.imagePath = tag.filePath;
    this.itemTagModel.actualPath = tag.actualPath;
  }

  searchByCode(text): void {
    this.searchQueryChanged.next(text);
  }
  loadPage(page: number): void {
    this.pagingDisabled = true;
    this.filterModel.page = page;
    this.tagList();
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
