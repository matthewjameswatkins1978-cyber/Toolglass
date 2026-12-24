const replay = events => {
  let available = 0;
  return events.map(([name, quantity]) => {
    if (name === "receipt") {
      available += quantity;
      return [name, "recorded", available];
    }
    if (quantity <= available) {
      available -= quantity;
      return [name, "accept", available];
    }
    return [name, "hold", available];
  });
};

const a = [["receipt",80],["A",50],["B",50]];
const b = [["receipt",80],["B",50],["A",50]];

const expected = [
  [["receipt","recorded",80],
   ["A","accept",30],
   ["B","hold",30]],
  [["receipt","recorded",80],
   ["B","accept",30],
   ["A","hold",30]]
];

const results = [replay(a), replay(b)];
if (JSON.stringify(results) !== JSON.stringify(expected)) {
  throw Error("Regression failed");
}
console.log(results);
