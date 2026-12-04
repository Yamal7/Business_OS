const zone = "Europe/Warsaw";

export function moneyPln(value: number): string {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(value);
}

export function moneyPlnExact(value: number): string {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    minimumFractionDigits: 2,
  }).format(value);
}

export function percent(value: number): string {
  return new Intl.NumberFormat("pl-PL", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value / 100);
}

export function dayLabel(date = new Date()): string {
  return new Intl.DateTimeFormat("pl-PL", {
    timeZone: zone,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

export function shortDate(isoDay: string): string {
  return new Intl.DateTimeFormat("pl-PL", {
    timeZone: zone,
    day: "numeric",
    month: "short",
  })
    .format(new Date(`${isoDay}T12:00:00Z`))
    .replace(".", "");
}

export function plural(
  n: number,
  one: string,
  few: string,
  many: string,
): string {
  if (n === 1) return one;
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}
