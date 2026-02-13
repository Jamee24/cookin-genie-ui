import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Guid } from 'guid-typescript';
import { takeUntil } from 'rxjs/operators';
import { GenieService } from '@cookingenie/utility';
import * as fileSaver from 'file-saver';
import { Subject } from 'rxjs';
import * as moment from 'moment';

@Component({
  selector: 'app-candidate-information-card',
  templateUrl: './candidate-information-card.component.html',
  styleUrls: ['./candidate-information-card.component.scss'],
})
export class CandidateInformationCardComponent implements OnInit, OnChanges {
  @Output() emitOpenUpdateDocModal = new EventEmitter<any>();
  @Output() emitOpenCulinaryModal = new EventEmitter<any>();
  @Output() emitOpenCertificationModal = new EventEmitter<any>();
  @Output() emiOpenAddIntroVideoModal = new EventEmitter<any>();
  @Output() emiOpenCoverImageModal = new EventEmitter<any>();
  @Output() emiOpenConfigurationModal = new EventEmitter<any>();
  @Input() isInactiveTab: boolean = true;
  @Input() genieTypeId: any = 2;
  @Input('InputGenieId') genieId = Guid.EMPTY;
  @Input() cardTitle: string;
  @Input() applicationDetails: any = null;
  @Input('culinaryDetails') culinaryDetails: any = null;
  @Input() certificateDetails: any = null;
  @Input() taxInformation: any = null;
  @Input() IntroVideoData: any[] = [];
  @Input() configuration: any = null;
  @Input() CoverImageData: any;
  @Input() hasCulinaryCard: boolean = false;
  @Input() hasTaxInformationCard: boolean = false;
  @Input() hasCertificationCard: boolean = false;
  @Input() hasIntroVideoCard: boolean = false;
  @Input() hasCoverImageCard: boolean = false;
  @Input() hasConfigurationCard: boolean = false;
  public servaSafeDate: any = null;

  private ngUnsubscribe$ = new Subject();

  constructor(private genieService: GenieService) {}

  ngOnInit(): void {
  
  }

  ngOnChanges(changes: SimpleChanges): void {}
  downloadServSafe(item: any) {
    var fileNameSplit = item.servSafePath.split('.');
    var ext = fileNameSplit[fileNameSplit.length - 1];
    const mediamodel = {
      mediaType: 'ServSafeFile',
      fileId: Guid.EMPTY,
      extension: '.' + ext,
      actualPath: item.servSafePath,
    };
    this.genieService
      .downloadMedia(mediamodel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          this.downloadFile(result?.data, item);
        }
      });
  }
  downloadFile(result: any, filename: any): void {
    var fileNameSplit = filename.servSafePath.split('.');
    var extension = fileNameSplit[fileNameSplit.length - 1];
    var mimeType = '';
    if (extension == 'jpeg' || extension == 'jpg') {
      mimeType = 'image/jpeg';
    } else if (extension == 'png') {
      mimeType = 'image/png';
    } else if (extension == 'pdf') {
      mimeType = 'application/pdf';
    } else if (extension == 'txt') {
      mimeType = 'text/plain';
    } else if (extension == 'xls') {
      mimeType = 'application/vnd.ms-excel';
    } else if (extension == 'xlsx') {
      mimeType =
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    } else if (extension == 'doc') {
      mimeType = 'application/msword';
    } else {
      mimeType =
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    }
    var file = new File([result], 'ServSafe', { type: mimeType });
    fileSaver.saveAs(file);
  }

  openDocModal(): void {
    this.emitOpenUpdateDocModal.emit(true);
  }
  
  openResume(data): void {
    window.open(data, '_blank');
  }

  openCulinaryModal(): void {
    const obj = {
      type: 'culinary',
      modalTitle: 'Update culinary experince',
    };
    this.emitOpenCulinaryModal.emit(obj);
    this.culinaryDetails;
  }

  openCertificationModal(id: any, certificate: any): void {
    const obj = {
      type: 'certification',
      modalTitle: 'Certification',
      id: id,
      certificateId: certificate.certificateId,
    };
    this.emitOpenCertificationModal.emit(obj);
  }

  openAddIntroVideoModal(): void {
    this.emiOpenAddIntroVideoModal.emit(true);
  }
  openCoverImageModal(): void {
    this.emiOpenCoverImageModal.emit(true);
  }
  openConfigurationModal(): void {
    this.emiOpenConfigurationModal.emit(true);
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
