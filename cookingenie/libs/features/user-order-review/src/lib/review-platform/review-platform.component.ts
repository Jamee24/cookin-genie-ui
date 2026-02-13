import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { QUESTION_TYPE, Reviews } from '@cookingenie/utility';

@Component({
  selector: 'cg-review-platform',
  templateUrl: './review-platform.component.html',
  styleUrls: ['./review-platform.component.scss'],
})
export class ReviewPlatformComponent implements OnInit {

  @Input() form!: FormGroup;
  @Input() reviewData = {} as Reviews;
  public questionType = QUESTION_TYPE;

  constructor(
    private readonly fb: FormBuilder,
  ) { }

  ngOnInit() {
    if (this.reviewData.platformReview) {
      this.patchPlatformReview(this.reviewData.platformReview)
    }
  }

  get items(): FormArray {
    return this.form.get('reviewQuestionResponse') as FormArray;
  }

  patchPlatformReview(items: any): void {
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
        response: [{ value: responseValue, disabled: this.reviewData.isPlatformReviewed }]
      });
      if (x.isRequired) {
        ctrl.controls['response'].setValidators([Validators.required]);
        if (x.questionType === 2) {
          ctrl.controls['response'].setValidators([Validators.required,Validators.min(1)]);
        }
        ctrl.controls['response'].updateValueAndValidity();
      }
      control.push(ctrl)
    });
  }

}
