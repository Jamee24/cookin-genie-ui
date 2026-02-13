export interface OrderFilterState {
  orderStatus: IOrderStatus[],
  orderType: IOrderType[],
  orderDate: IOrderDate[]
}

export interface IOrderStatus {
  label: string;
  value: number;
  checked: boolean;
  disable: boolean;
}
  
export interface IOrderType {
  label: string,
  value: number,
  checked: boolean,
  disable: boolean
}
  
export interface IOrderDate {
  label: string;
  value: number;
  type: string;
  checked: boolean;
  disable: boolean
}