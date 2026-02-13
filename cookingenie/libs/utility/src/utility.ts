/**
 * 
 * @param name - Genie Name
 * @returns Genie name formatted like 'first_name-last_name'
//  */
export const getFormattedGenieName = (name: string): string =>name.trim().toLowerCase().replace(/\s+/g, '-');

/**
 * 
 * @param percentage 
 * @param totalDishAmount 
 * @param serviceStyleAmount 
 * @returns tipAmount
 */
export const calucateTipAmount = (
  percentage: number,
  totalDishAmount: number,
  serviceStyleAmount: number
): number => {
  return ((totalDishAmount + serviceStyleAmount) * percentage) / 100;
};


/**
 * 
 * @param item The item to be cloned
 * @returns Cloned Item
 */
export const deepClone = (item: object | Array<object | number | string | boolean>) => {
  if (structuredClone) {
    return structuredClone(item);
  }
  return JSON.parse(JSON.stringify(item));
};
