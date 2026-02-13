import { CommonModule } from '@angular/common';
import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-search.component.html',
  styleUrls: ['./admin-search.component.scss'],
})
export class AdminSearchComponent implements OnInit {
  OrderSearch = '';
  @Input() orderNo: any;
  @Output() orderSearch = new EventEmitter<string>();

  ngOnInit() {
    if (this.orderNo) {
      this.OrderSearch = this.orderNo;
    }
  }
  get filterValue() {
    return this.OrderSearch.length === 0 ? false : true;
  }
  orderSearchFun() {
    this.orderSearch.emit(this.OrderSearch);
  }
}
