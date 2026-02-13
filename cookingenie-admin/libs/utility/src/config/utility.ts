/**
 *
 * @param name - Genie Name
 * @returns Genie name formatted like 'first_name-last_name'
 */
export const getFormattedGenieName = (name: string): string =>
  name.toLowerCase().split(' ').join('-');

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
// export const deepClone = (item: object | Array<object | number | string | boolean>) => {
//   if (structuredClone) {
//     return structuredClone(item);
//   }
//   return JSON.parse(JSON.stringify(item));
// };

export const formatTimeTo12Hour = (timeString: string) => {
  const [hourString, minute] = timeString.split(':');
  const hour = +hourString % 24;
  return (hour % 12 || 12) + ':' + minute + (hour < 12 ? ' AM' : ' PM');
};

export const covertDateToYYYMMDD = (date: Date) => {
  const yearNumber = date.toLocaleString('default', { year: 'numeric' });
  const monthNumber = date.toLocaleString('default', { month: '2-digit' });
  const dayNumber = date.toLocaleString('default', { day: '2-digit' });
  return yearNumber + '-' + monthNumber + '-' + dayNumber;
};
