export interface OrdersPayload {
  // orderId: null | string,
  page: number,
  perPage: number,
  orderStatusIds: (string|number)[],
  // orderNo: null | number,
  // orderDate: null | string,
  // genieId: null | string,
  itemType: (string|number)[], // modified
  orderStatus: number
  startDate: string|Date; // new
  endDate: string|Date; // new
}

export interface OrderedGenies {
  genieName: string,
  genieId: string
}
