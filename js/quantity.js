// Funcion que maneja el incrementar productos. //Funcion creada gracias a claude
export const setupQuantity = (minusBtn, plusBtn, input, stock, onChange) => {
  plusBtn.addEventListener("click", () => {
    if (Number(input.value) < stock) {
      input.value = Number(input.value) + 1;
      if (onChange) onChange(Number(input.value));
    }
  });

  minusBtn.addEventListener("click", () => {
    if (Number(input.value) > 1) {
      input.value = Number(input.value) - 1;
      if (onChange) onChange(Number(input.value));
    }
  });
};
