import { AfterViewInit, Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { selectUserData } from '@cookingenie/data-store';
import { FoodPreferenceService } from '@cookingenie/utility';
import { Store, select } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'cg-food-preference',
  templateUrl: './food-preference.component.html',
  styleUrls: ['./food-preference.component.scss'],
})
export class FoodPreferenceComponent implements OnInit, AfterViewInit, OnDestroy {

  @Input() title = '';
  @Input() subTitle = '';
  @Output() emitFoodPreferenceData = new EventEmitter<string[]>()
  public foodPreferenceForm!: FormGroup;
  public foodPreferences: string[] = [];
  private ngUnsubscribe$ = new Subject();

  constructor(
    private fb: FormBuilder,
    private store$: Store,
    private foodPreferenceService: FoodPreferenceService,
  ) { }

  ngOnInit(): void {
    this.initform();
  }

  ngAfterViewInit(): void {
    this.getFoodPreference();
  }

  initform(): void {
    this.foodPreferenceForm = this.fb.group({
      preference: [null, [Validators.pattern('^[a-zA-Z -\']+')]],
    });
  }

  get getControl() {
    return this.foodPreferenceForm.controls;
  }

  getFoodPreference(): void {
    this.foodPreferenceService.foodPreference()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res && res.data?.foodPreferences != "") {
          const food = res.data.foodPreferences?.split(',');
          for (const i in food) {
            this.foodPreferences.push(food[i]);
          }
          this.emitFoodPrefEvent();
        }
      });
  }

  handleInput(event: any) {
    if (event.which === 32 && !this.getControl['preference'].value.length)
      event.preventDefault();
  }

  addTagOnEnter(event: any): void {
    if (!this.getControl['preference']?.value?.length) {
      event.preventDefault();
    } else {
      this.addTagOnSubmit();
    }
  }

  addTagOnSubmit(): void {
    this.foodPreferences.push(this.foodPreferenceForm.value.preference);
    this.foodPreferenceForm.reset();
    this.emitFoodPrefEvent();
  }

  removeTag(index: number): void {
    this.foodPreferences.splice(index, 1);
    this.emitFoodPrefEvent();
  }

  emitFoodPrefEvent(): void {
    this.emitFoodPreferenceData.emit(this.foodPreferences);
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

}
