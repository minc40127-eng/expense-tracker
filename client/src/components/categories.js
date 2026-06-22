// 分類設定：每個分類對應一個簡短標籤符號與顏色，純前端顯示用
export const CATEGORIES = [
  { value: '餐飲', label: '餐飲', mark: '食' },
  { value: '交通', label: '交通', mark: '行' },
  { value: '娛樂', label: '娛樂', mark: '樂' },
  { value: '購物', label: '購物', mark: '購' },
  { value: '醫療', label: '醫療', mark: '醫' },
  { value: '薪資', label: '薪資', mark: '薪' },
  { value: '其他', label: '其他', mark: '他' },
];

export function getCategoryMark(value) {
  const found = CATEGORIES.find((c) => c.value === value);
  return found ? found.mark : '他';
}
