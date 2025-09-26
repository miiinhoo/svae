// 테이블 배열 다루는 곳 > TableArrays.jsx

export const SubArray = [
  { id: 1, clmn: "poNo", input: "text",content: "발주번호" },
  { id: 2, clmn: "buyerComp", input: "text", content: "구매처명" },
  { id: 3, clmn: "partName", input: "text", content: "부품명" },
  { id: 4, clmn: "poQty", input: "number", content: "구매수량" },
  { id: 5, clmn: "poPrice", input: "number", content: "구매단가" },
  { id: 6, clmn: "poState", content: "구매상태" },
  { id: 7, clmn: "poDate", input: "date", content: "구매일자" },
  { id: 8, clmn: "buyerAddr", input: "text", content: "구매처주소" }
];


// 공통 초기 폼 데이터
export const initForms = {
  partOrder: {
    poNo: "",
    buyerComp: "",
    partName: "",
    poQty: "",
    poPrice: "",
    poState: "입고대기",
    poDate: "",
    buyerAddr: ""
  },

  customer: {   // 예시 폼데이터
    customerId: "",
    name: "",
    phone: "",
    email: ""
  },

  product: {  // 예시
    productId: "",
    name: "",
    price: "",
    stock: ""
  }
};