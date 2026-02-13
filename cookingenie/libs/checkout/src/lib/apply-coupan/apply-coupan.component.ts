import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { ToggleComponent } from '@cookingenie/forms';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CouponChangeEvent, SlideUpDownAnimation } from '@cookingenie/utility';
import { Subscription } from 'rxjs';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'cg-apply-coupan',
  standalone: true,
  imports: [
    CommonModule,
    IconsComponent,
    ToggleComponent,
    ReactiveFormsModule,
    NgxMaskDirective,
    NgxMaskPipe,
  ],
  providers: [
    provideNgxMask()
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './apply-coupan.component.html',
  animations: [SlideUpDownAnimation]
})
export class ApplyCoupanComponent implements OnInit {

  @Input() isCouponApplied = false;
  @Input() isGiftCardApplied = false;
  @Input() isInvalidCoupon = false;
  @Input() isInvalidGiftCard = false;
  @Input() couponDiscount = 0;
  @Input() giftCardDiscount = 0;
  @Input() giftCardRemaining = 0;
  @Input() isOnlyGiftCard = false;
  @Input() couponCtrl = new FormControl('', [
    Validators.maxLength(30),
    Validators.pattern('^[a-zA-Z0-9]+$')
  ]);
  @Input() giftCardCtrl = new FormControl('');

  @Output() couponChanges = new EventEmitter<CouponChangeEvent>();

  @Input() showSection = false;

  sub$ = new Subscription();

  ngOnInit(): void {
    this.sub$.add(
      this.couponCtrl.valueChanges.subscribe({
        next: val => {
          this.onCouponChange(val || '');
        }
      })
    );

    this.sub$.add(
      this.giftCardCtrl.valueChanges.subscribe({
        next: val => {
          this.onGiftCardChange(val || '');
        }
      })
    );
  }

  toggleSection(): void {
    this.showSection = !this.showSection;
  }

  onCouponChange(value: string): void {
    this.couponChanges.emit({
      name: 'coupon',
      type: 'update_coupon',
      value
    });
  }

  applyCoupon(value: string): void {
    // this.giftCardCtrl.setValue('');
    this.couponChanges.emit({
      name: 'coupon',
      type: 'add_coupon',
      value
    });
  }

  clearCoupon(): void {
    this.couponCtrl.reset();
    this.couponChanges.emit({
      type: 'del_coupon',
      value: ''
    });
    this.giftCardCtrl.enable();
  }

  onGiftCardChange(value: string): void {
    this.couponChanges.emit({
      name: 'gift',
      type: 'update_gift_card',
      value
    });
  }

  applyGiftCard(value: string): void {
    // this.couponCtrl.setValue('');
    this.couponChanges.emit({
      name: 'gift',
      type: 'add_gift_card',
      value: value.split('-').join('')
    });
  }

  clearGiftCard(): void {
    this.giftCardCtrl.reset();
    this.couponCtrl.enable();
    this.couponChanges.emit({
      type: 'del_gift_card',
      value: ''
    });
  }
}
