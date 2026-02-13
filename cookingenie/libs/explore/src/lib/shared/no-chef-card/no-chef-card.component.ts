import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'cg-no-chef-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './no-chef-card.component.html',
  styleUrls: ['./no-chef-card.component.scss'],
})
export class NoChefCardComponent {


  @Output() chefBtnClick =new EventEmitter();
  @Input() shape!:string;

  btnClick(){
  this.chefBtnClick.emit("chef button click");
  }
}
