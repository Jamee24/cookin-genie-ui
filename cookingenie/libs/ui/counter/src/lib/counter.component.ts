import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';

@Component({
  selector: 'cg-counter',
  standalone: true,
  imports: [CommonModule, IconsComponent],
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.scss'],
})
export class CounterComponent {

  @Output() emitCounterValue = new EventEmitter<number>();
  @Input() minCount = 2;
  @Input() maxCount = 16;
  @Input() value = 0;

  guestdecrease(): void {
    const min = this.minCount;
    if (this.value > min) {
      this.value = this.value - 1;
      this.onEmitValue(this.value);
    }
  }

  guestIncrease(): void {
    const max = this.maxCount;
    if (this.value < max) {
      this.value = this.value > 0 ? this.value + 1 : this.minCount;
      this.onEmitValue(this.value);
    }
  }

  onEmitValue(count: number): void {
    this.emitCounterValue.emit(count);
  }
}
