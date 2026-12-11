export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function formatFractionLatex(num: number, den: number): string {
  if (den === 0) {
    throw new Error('Denominator cannot be zero');
  }
  if (num === 0) {
    return '0';
  }
  const sign = (num < 0) !== (den < 0) ? '-' : '';
  const absNum = Math.abs(num);
  const absDen = Math.abs(den);
  const divisor = gcd(absNum, absDen);
  const n = absNum / divisor;
  const d = absDen / divisor;
  if (d === 1) {
    return `${sign}${n}`;
  }
  return `${sign}\\frac{${n}}{${d}}`;
}

export function simplifyRadical(n: number): { outside: number; inside: number } {
  const intN = Math.trunc(n);
  if (intN < 0) {
    throw new Error('Cannot simplify square root of a negative integer in real mode');
  }
  if (intN === 0) {
    return { outside: 0, inside: 0 };
  }
  let outside = 1;
  let inside = intN;
  for (let factor = 2; factor * factor <= inside; factor += 1) {
    while (inside % (factor * factor) === 0) {
      outside *= factor;
      inside /= factor * factor;
    }
  }
  return { outside, inside };
}

export function formatRadicalLatex(outside: number, inside: number): string {
  if (inside === 0 || outside === 0) {
    return '0';
  }
  if (inside === 1) {
    return String(outside);
  }
  if (outside === 1) {
    return `\\sqrt{${inside}}`;
  }
  if (outside === -1) {
    return `-\\sqrt{${inside}}`;
  }
  return `${outside}\\sqrt{${inside}}`;
}

export function formatSignedTerm(
  coeff: number,
  variable: string,
  isLeading = false,
): string {
  if (coeff === 0) {
    return '';
  }
  const abs = Math.abs(coeff);
  const mag = abs === 1 ? variable : `${abs}${variable}`;
  if (isLeading) {
    return coeff < 0 ? `-${mag}` : mag;
  }
  return coeff < 0 ? `- ${mag}` : `+ ${mag}`;
}

export function formatSignedConst(val: number, isLeading = false): string {
  if (val === 0) {
    return '';
  }
  if (isLeading) {
    return String(val);
  }
  return val < 0 ? `- ${Math.abs(val)}` : `+ ${val}`;
}

export function roundSigFigs(value: number, sigFigs = 3): number {
  if (value === 0) {
    return 0;
  }
  const sign = value < 0 ? -1 : 1;
  const abs = Math.abs(value);
  const order = Math.floor(Math.log10(abs));
  const decimals = sigFigs - 1 - order;
  if (decimals >= 0) {
    const factor = 10 ** decimals;
    return sign * (Math.round(abs * factor + 1e-12) / factor);
  }
  const divisor = 10 ** -decimals;
  return sign * (Math.round(abs / divisor + 1e-12) * divisor);
}

export function formatSigFigs(value: number, sigFigs = 3): string {
  if (value === 0) {
    return '0';
  }
  const rounded = roundSigFigs(value, sigFigs);
  const sign = rounded < 0 ? '-' : '';
  const abs = Math.abs(rounded);
  const order = Math.floor(Math.log10(abs));
  const decimals = Math.max(0, sigFigs - 1 - order);
  return `${sign}${abs.toFixed(decimals)}`;
}
