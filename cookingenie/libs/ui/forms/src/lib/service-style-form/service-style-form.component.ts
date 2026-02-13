/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { IconsComponent } from '@cookingenie/icons';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { Subject, finalize, takeUntil } from 'rxjs';
import { ChefsService, FadeInAnimation, FadeInDelay, IServiceStyle, InputNumberDirective } from '@cookingenie/utility';
import { ButtonModule } from '@cookingenie/button';

@Component({
  selector: 'cg-service-style-form',
  standalone: true,
  imports: [
    CommonModule,
    IconsComponent,
    ButtonModule,
    ReactiveFormsModule,
    FormsModule,
    SkeletonLoaderComponent,
    InputNumberDirective,
  ],
  templateUrl: './service-style-form.component.html',
  styleUrls: ['./service-style-form.component.scss'],
  animations: [FadeInDelay, FadeInAnimation],
})
export class ServiceStyleFormComponent implements OnInit, OnChanges, OnDestroy {
  @Input() title = 'Service Style';
  @Input() subTitle = '';
  @Input() genieId = '';
  @Input() serviceStyleId = '';
  @Input() serviceStylePortion = 0;
  @Output() emitOnServiceStyleChange = new EventEmitter();
  @Output() emitServiceFormData = new EventEmitter();
  public serviceStyleCollection: IServiceStyle[] = [];
  public showSkeletonLoaderInIt = true;
  public showServicePortionInput = false;
  public isServiceInRange = true;
  private ngUnsubscribe$ = new Subject();

  public serviceStyleForm!: FormGroup;

  constructor(private fb: FormBuilder, private chefService: ChefsService) {}

  ngOnInit(): void {
    this.initForm();
    this.getGenieServiceStyles();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const portion = changes['serviceStylePortion'];
      if (portion && !portion.firstChange && portion.previousValue !== portion.currentValue) {
        this.serviceStyleCollection?.forEach(ss => ss.servicePortion = portion.currentValue);
      }
  }

  initForm(): void {
    this.serviceStyleForm = this.fb.group({
      serviceStyle: new FormControl(),
    });
  }

  get serviceStyleCtrl() {
    return this.serviceStyleForm.controls['serviceStyle'];
  }

  get controlValue() {
    return this.serviceStyleCtrl.value;
  }

  showPortionInput(isShow: boolean): void {
    this.isServiceInRange = true;
    this.showServicePortionInput = isShow;
    this.emitOnServiceStyleChange.emit(true);
    this.emitServiceFormData.emit(this.serviceStyleForm.value.serviceStyle);
  }

  onServiceStyleChange(): void {
    this.showPortionInput(false);
  }

  getGenieServiceStyles(): void {
    this.chefService
      .getGenieServiceStyles(this.genieId)
      .pipe(
        takeUntil(this.ngUnsubscribe$),
        finalize(() => this.showSkeletonLoaderInIt = false)
      )
      .subscribe((res) => {
        if (res) {
          const data = res.data as IServiceStyle[];
          this.serviceStyleCollection = data.map(item => {
            item.servicePortion = this.serviceStylePortion || 0;
            return item;
          });
          if (this.serviceStyleId && this.serviceStylePortion) {
            const found = this.serviceStyleCollection.find(
              (x) => x.id === this.serviceStyleId && this.serviceStylePortion === x.servicePortion
            );
            this.patchFormValue(found);
          } else {
            this.patchFormValue(this.serviceStyleCollection[0]);
          }
        }
      });
  }

  patchFormValue(value: any): void {
    this.serviceStyleForm.patchValue({
      serviceStyle: value,
    });
  }

  updateServiceStylePortion(portion: string, serviceStyleId: string): void {
    if (Number(portion) <= 1 || Number(portion) > 50) {
      this.isServiceInRange = false;
      return;
    }
    this.isServiceInRange = true;
    this.serviceStylePortion = Number(portion);
    // this.serviceStyleCtrl.patchValue({
    //   servicePortion: portion
    // });
    this.serviceStyleCollection.forEach(item => {
      item.servicePortion = Number(portion);
      if (item.id === serviceStyleId) {
        this.patchFormValue(item);
      }
    });
    this.showPortionInput(false);
  }

  onFormSubmit() {
    if (this.serviceStyleForm.invalid) {
      return;
    } else {
      // DO SOMETHING
    }
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
