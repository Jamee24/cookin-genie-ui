import { FileContentModel } from './filecontent-model';

export class MenuItemModel {
  constructor() {
    this.filemodel = new FileContentModel();
  }
  filemodel: FileContentModel;
  id: any = 0;
  chefid: any = 0;
  cusineid: any = 0;
  CusineName: any;
  menuitemname: any;
  description: any;
  Ingredients: any;
  price4: any;
  price8: any;
  PricePerPortion: any;
  geniefav: any = true;
}
