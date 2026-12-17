// Accrue interest each month. Only interest credited by the previous
// compounding date can earn more interest, even across a partial final year.
export function projectGrowth({ initial, deposit, rate, months, frequency }) {
  const annualRate = rate / 100;
  const monthlyRate = annualRate / 12;
  const daily = frequency === 365;
  // Use equal-length months for daily compounding.
  const effectiveRate = daily
    ? Math.expm1((365 / 12) * Math.log1p(annualRate / 365))
    : monthlyRate;
  const rows = [
    { month: 0, principal: initial, simple: 0, compound: 0, balance: initial },
  ];
  let credited = 0;
  let simple = 0;
  let compound = 0;
  for (let month = 1; month <= months; month++) {
    const opening = rows[month - 1].principal;
    simple += opening * monthlyRate;
    compound +=
      credited * effectiveRate + opening * (effectiveRate - monthlyRate);
    if (daily || month % (12 / frequency) === 0) credited = simple + compound;
    const principal = initial + deposit * month;
    rows.push({
      month,
      principal,
      simple,
      compound,
      balance: principal + simple + compound,
    });
  }
  return rows;
}
