import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {  FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { GenieService, InputNumberDirective, NumericDirective } from '@cookingenie/utility';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-genie-configuration-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NumericDirective, InputNumberDirective],
  templateUrl: './genie-configuration-modal.component.html',
  styleUrls: ['./genie-configuration-modal.component.scss'],
})
export class GenieConfigurationModalComponent implements OnInit {
  @ViewChild('f') configform!: NgForm;
  @Output() emitCloseEvent = new EventEmitter<any>();
  @Output() emitResponseEvent = new EventEmitter<any>();
  @Input() genieId: any;
  public decimalAccept = 2;
  public ngUnsubscribe$ = new Subject();
  public configuration: any;
  configurationModel: any = {
    categoryPerOrder: 0,
    dishPerCategory: 0,
    minimumOrderValue: 0,
    commissionType: 1,
    commission: 0,
    leadTime: 0,
  };

  constructor(
    private alertService: ToastrService,
    private genieService: GenieService
  ) {}

  ngOnInit(): void {
    this.getGenieConfiguration();
  }

  initializeForm(): void {
    if (this.configuration) {
      this.configurationModel = {
        categoryPerOrder: this.configuration?.categoryPerOrder,
        dishPerCategory: this.configuration?.dishPerCategory,
        minimumOrderValue: this.configuration?.minimumOrderValue,
        commissionType: this.configuration?.commissionType,
        commission: this.configuration?.commission,
        leadTime: this.configuration?.leadTime,
      };
    }
  }

  handleCommissionType(): void {
    this.decimalAccept = 2;
    if (this.configurationModel.commission) {
      this.configurationModel.commission = Math.round(
        this.configurationModel.commission
      );
    }
  }

  getGenieConfiguration(): void {
    if (this.genieId != Guid.EMPTY) {
      this.genieService
        .GetGenieConfiguration(this.genieId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data) {
            this.configuration = res?.data;
            this.initializeForm();
          }
        });
    }
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(true);
  }

  onSubmit(): void {
    if (this.configform?.valid) {
      const model = {
        genieId: this.genieId,
        categoryPerOrder: this.configurationModel.categoryPerOrder,
        dishPerCategory: this.configurationModel.dishPerCategory,
        minimumOrderValue: this.configurationModel?.minimumOrderValue,
        commissionType: this.configurationModel?.commissionType,
        commission: this.configurationModel?.commission,
        leadTime: this.configurationModel?.leadTime,
      };
      this.genieService.updategenieConfiguration(model).subscribe((result) => {
        this.alertService.success('Details Updated successfully');
        this.closeComponent();
      });
      this.emitResponseEvent.emit(true);
    }
  }
}
