import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import * as _ from 'lodash-es';
import { ToastrService } from 'ngx-toastr';
import { ComboService } from '@cookingenie/utility';
import * as clone from 'lodash-es';
import { forEach } from 'lodash-es';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-combo-menus',
  templateUrl: './combo-menus.component.html',
  styleUrls: ['./combo-menus.component.scss'],
})
export class ComboMenusComponent implements OnInit {
  private minPortion: number;
  public searchTextModel: any = '';
  private maxPortion: number;
  @Output() emitCloseEvent = new EventEmitter();
  @Input() maindata: any = null;
  public data: any = null;
  @Input() model: any = null;
  private emitObj = { apiCalled: false, data: null };
  private tempData = [];
  public numberOfMenus = 1;
  public categoryDishCollections = [];
  public portion = [];
  public cloneObject: any;
  public dishdata: any;

  constructor(
    private alertService: ToastrService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    //if (this.model.comboType == "1") {

    //}
    this.maindata.comboDishes.forEach((currentValue, index) => {
      if (currentValue.relativeOrder == null) {
        currentValue.relativeOrder = index + 1;
      }
    });
    if (this.maindata.noOfItem == 0) {
      this.maindata.noOfItem = 1;
    }
    this.data = _.cloneDeep(this.maindata);
    this.data.additionalPerCost =
      this.data.additionalPerCost == null ||
      this.data.additionalPerCost == '' ||
      isNaN(this.data.additionalPerCost) == true
        ? ''
        : this.data.additionalPerCost?.toFixed(2);
    //this.data.comboDishes = _.cloneDeep([...this.maindata.comboDishes, ...this.maindata.comboNotExistsDish]);

    this.getPortionSize();
  }

  getPortionSize(): void {
    const totalDishes = [
      ...this.data.comboDishes,
      ...this.data.comboNotExistsDish,
    ];
    for (var i = 1; i <= totalDishes.length; i++) {
      var model = {
        text: i,
        value: i,
      };
      this.portion.push(model);
    }
    this.minPortion = 1;
    this.maxPortion = this.portion[this.portion.length - 1].value;
  }
  closeComponent(): void {
    //if (!this.emitObj.apiCalled) {
    //  this.cloneObject.comboDishes = this.cloneObject.comboDishes.filter(x => x.isExists == true);
    //  this.emitObj.data = this.cloneObject
    //}
    this.emitCloseEvent.emit(this.emitObj);
  }
  decreasePortion(): void {
    let min = this.minPortion;
    if (this.data.noOfItem > min) {
      this.data.noOfItem = this.data.noOfItem - 1;
    }
  }

  increasePortion(): void {
    let max = this.maxPortion;
    if (this.data.noOfItem < max) {
      this.data.noOfItem = this.data.noOfItem + 1;
    }
  }

  searchModelChange(text: string) {}
  checkboxEvent(event, category, dishId) {
    //const checked = event.target.checked;
    //if (checked) {
    //  this.data.comboDishes.push(category);
    //  this.data.comboNotExistsDish = this.data.comboNotExistsDish.filter(x => x != category);
    //}
    //else {
    //  this.data.comboNotExistsDish.push(category);
    //  this.data.comboDishes = this.data.comboDishes.filter(x => x != category);
    //}
    //this.cdr.detectChanges();
  }
  onSubmit(): void {
    if (!this.data.courseName) {
      this.alertService.error('Please enter course name');
      return;
    }
    const notcomboDishChecked = this.data.comboDishes.filter(
      (x) => !x.isExists
    );
    const comboDishchecked = this.data.comboDishes.filter((x) => x.isExists);

    const notcomboNotExistDishChecked = this.data.comboNotExistsDish.filter(
      (x) => !x.isExists
    );
    const comboNotExistDishchecked = this.data.comboNotExistsDish.filter(
      (x) => x.isExists
    );

    const comboDishes = [...comboDishchecked, ...comboNotExistDishchecked];
    const comboNotExistsDish = [
      ...notcomboDishChecked,
      ...notcomboNotExistDishChecked,
    ];
    if (comboDishes.length < this.data.noOfItem) {
      this.alertService.error('Please select atleast ' + this.data.noOfItem);
      return;
    }
    if (
      comboDishes.length > this.data.noOfItem &&
      this.data.additionalPerCost == null
    ) {
      this.alertService.error('Please enter additional price');
      return;
    }
    if (
      comboDishes.length == this.data.noOfItem &&
      this.data.additionalPerCost != null &&
      this.data.additionalPerCost > 0
    ) {
      this.alertService.error('Additional price not required');
      return;
    }
    this.data.comboDishes = comboDishes;
    this.data.comboNotExistsDish = comboNotExistsDish;
    this.data.additionalPerCost = Number(this.data.additionalPerCost);

    this.emitObj.apiCalled = true;
    this.emitObj.data = this.data;

    this.emitCloseEvent.emit(this.emitObj);
  }
}
