import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { QUESTION_TYPE, Reviews } from '@cookingenie/utility';

@Component({
  selector: 'cg-review-order',
  templateUrl: './review-order.component.html',
  styleUrls: ['./review-order.component.scss'],
})
export class ReviewOrderComponent implements OnInit {

  @Input() form!: FormGroup;
  @Input() reviewData = {} as Reviews;
  @Input() genieName = '';
  public questionType = QUESTION_TYPE;

  removeItem(index: number) {
    this.items.removeAt(index);
  }

  constructor(
    private readonly fb: FormBuilder,
  ) { }

  ngOnInit() {
    if (this.reviewData.orderReview) {
      this.patchOrderReview(this.reviewData.orderReview)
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
        responseValue = (Math.floor(x.response)).toString();
    }
      const ctrl = this.fb.group({
        id:[x.id],
        questionId: [x.questionId,],
        questionName: [x.questionName],
        questionType: [x.questionType],
        questionPlatform: [x.questionPlatform],
        isRequired: [x.isRequired],
        questionSequence: [x.questionSequence],
        response: [{ value: responseValue, disabled: this.reviewData.isOrderReviewed }]
      });
      if (x.isRequired) {
        ctrl.controls['response'].setValidators([Validators.required]);
        if (x.questionType === 2) {
          ctrl.controls['response'].setValidators([Validators.required,Validators.min(1)]);
        }
        ctrl.controls['response'].updateValueAndValidity();
      }
      control.push(ctrl);
    });
  }

}
