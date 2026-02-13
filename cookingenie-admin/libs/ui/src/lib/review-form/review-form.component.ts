import { ReviewQuestionResponse } from './../../../../utility/src/interfaces/review.interface';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { QUESTION_TYPE, Reviews } from '@cookingenie/utility';

@Component({
  selector: 'app-review-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './review-form.component.html',
  styleUrl: './review-form.component.scss',
})
export class ReviewFormComponent implements OnInit,OnChanges {
  @Input() form!: FormGroup;
  @Input() reviewData: ReviewQuestionResponse[] = [];
  @Input() genieName = '';
  @Input() customerName='';
  @Input() isDisabled = false;
  public questionType = QUESTION_TYPE;
  public ratings = [5,4,3,2,1];

  removeItem(index: number) {
    this.items.removeAt(index);
  }

  constructor(
    private readonly fb: FormBuilder,
  ) { }

  ngOnInit() {
    if (this.reviewData) {
      this.patchOrderReview(this.reviewData)
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
      if(changes['isDisabled'] && !this.isDisabled){
        this.updateResponseStatus();
      }
  }

  get items(): FormArray {
    return this.form.get('reviewQuestionResponse') as FormArray;
  }

  patchOrderReview(items: any): void {
    const control = this.items as FormArray;
    items.forEach((x: any) => {
      let responseValue=x.response;
      if (x.questionType === this.questionType.Rating) {
        responseValue = (Math.floor(x.response)).toString();; 
    }
      const ctrl = this.fb.group({
        id:[x.id],
        questionId: [x.questionId,],
        questionName: [x.questionName],
        questionType: [x.questionType],
        questionPlatform: [x.questionPlatform],
        isRequired: [x.isRequired],
        questionSequence: [x.questionSequence],
        response: [responseValue]
      });
      if (x.isRequired) {
        ctrl.controls['response'].setValidators([Validators.required]);
        ctrl.controls['response'].updateValueAndValidity();
      }
      if (this.isDisabled) {
        ctrl.controls['response'].disable();
      }
      control.push(ctrl);
    });
  }

  updateResponseStatus() {
    const control = this.items as FormArray;
    control.controls.forEach((ctrl:any) => {
        if (this.isDisabled) {
          ctrl.controls['response'].disable();
        } else {
          ctrl.controls['response'].enable();
        }
    });
}
}