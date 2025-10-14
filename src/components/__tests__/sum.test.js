import { sum } from "../sum";

test("Sum of the two numbers: ", () => {
  const res = sum(4, 5);

//   Assertion
  expect(res).toBe(9);
//   expect(res).toBe(6);
});
