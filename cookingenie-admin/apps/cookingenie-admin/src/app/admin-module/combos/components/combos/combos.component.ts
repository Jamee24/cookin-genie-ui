import { Component, OnInit } from '@angular/core';
import { ComboService } from '@cookingenie/utility';

@Component({
  selector: 'app-combos',
  templateUrl: './combos.component.html',
  styleUrls: ['./combos.component.scss'],
})
export class CombosComponent implements OnInit {
  constructor(private comboService: ComboService) {}

  ngOnInit(): void {}
}
