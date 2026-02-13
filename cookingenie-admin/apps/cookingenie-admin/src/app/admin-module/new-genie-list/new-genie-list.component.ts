import { Component, OnInit } from '@angular/core';
import { NewGenieListService } from '@cookingenie/utility';

@Component({
  selector: 'app-new-genie-list',
  templateUrl: './new-genie-list.component.html',
  styleUrls: ['./new-genie-list.component.scss'],
})
export class NewGenieListComponent implements OnInit {
  genieList = null;
  constructor(private _newGenieListService: NewGenieListService) {}

  ngOnInit() {
    this.getGenieListData();
  }

  getGenieListData() {
    this._newGenieListService.list().subscribe((result) => {
      if (result.data.length > 0) {
        this.genieList = result.data;
      } else {
        this.genieList = [];
      }
    });
  }

  approve(id) {
    this._newGenieListService.approved(id).subscribe((result) => {
      if (result.data > 0) {
        this.getGenieListData();
      }
    });
  }

  deny(id) {
    this._newGenieListService.deny(id).subscribe((result) => {
      if (result.data > 0) {
        this.getGenieListData();
      }
    });
  }
}
