"use strict";

const form = document.getElementById("quote-form");
const result = document.getElementById("result");
const message = document.getElementById("message");
const status = document.getElementById("status");

const model = document.getElementById("model");
form.addEventListener("input", () => {
  model.setCustomValidity("");
  result.hidden = true;
  status.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = new FormData(form);
  const product = values.get("model").trim();
  if (!product) {
    model.setCustomValidity("모델명이나 사양을 입력해 주세요.");
    model.reportValidity();
    return;
  }

  const details = [
    ["품목", values.get("category")],
    ["모델명 또는 사양", product],
    ["수량", values.get("qty")],
    ["지역", values.get("district").trim()],
    ["작동 상태와 구성품", values.get("condition").trim()]
  ];
  message.value = [
    "안녕하세요. 중고 제품 출장 매입 견적을 문의드립니다.",
    ...details.filter(([, value]) => value).map(([label, value]) => label + ": " + value),
    "매입 가능 여부와 예상 견적, 방문 가능한 일정을 알려주세요."
  ].join("\n");
  result.hidden = false;
  message.focus();
  status.textContent = "문의 문구가 만들어졌습니다.";
});

document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = "문의 문구를 복사했습니다.";
  } catch {
    message.focus();
    message.select();
    status.textContent = "선택한 문구를 복사해 주세요.";
  }
});

