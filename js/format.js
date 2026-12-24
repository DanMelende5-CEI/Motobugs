//PriceFormat es una sugerencia hecha por claude y MDN

export const PRICE_FORMAT = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
});


export const KM_FORMAT = new Intl.NumberFormat("en-GB", {
    style: "unit",
    unit: "kilometer",
    unitDisplay: "short"
});


export const calcMonthlyFee = price => price / 12;


