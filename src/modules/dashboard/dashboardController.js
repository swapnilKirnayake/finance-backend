const recordService = require("../record/recordService");

const getSummary = (req, res) => {
  const records = recordService.records;

  let income = 0;
  let expense = 0;

  records.forEach((r) => {
    if (r.type === "INCOME") income += r.amount;
    else expense += r.amount;
  });

  res.json({
    totalIncome: income,
    totalExpense: expense,
    netBalance: income - expense,
  });
};

module.exports = { getSummary };