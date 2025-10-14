import { render, screen } from "@testing-library/react";
import Contact from "../Contact";
import "@testing-library/jest-dom";

// describe() is used to create different groups of some testcases
describe("Contact Us Page Testcases", () => {

  // beforeAll(() => {
  //   console.log("This function runs before all the tests");
  // })

  // beforeEach(() => {
  //   console.log("This function runs before each test");
  // })

  // afterAll(() => {
  //   console.log("This function runs after all the tests");
  // })

  // afterEach(() => {
  //   console.log("This function runs after each test");
  // })

  test("Is contact us component loaded: ", () => {
    render(<Contact />);
    const heading = screen.getByRole("heading");

    //   Assertion
    expect(heading).toBeInTheDocument();
  });

  test("Is button inside contact us component loaded: ", () => {
    render(<Contact />);
    const button = screen.getByRole("button");

    expect(button).toBeInTheDocument();
  });

  test("Is button inside contact us component loaded: ", () => {
    render(<Contact />);
    const text = screen.getByText("Submit");

    expect(text).toBeInTheDocument();
  });

//   we can either name the function - 'test' or 'it'
  it("Is inputMessage inside contact us component loaded: ", () => {
    render(<Contact />);
    const inputMessage = screen.getByPlaceholderText("Enter your message");

    expect(inputMessage).toBeInTheDocument();
  });

  it("Are 2 input boxes inside contact us component loaded: ", () => {
    //   1) Render onto jsdom
    render(<Contact />);

    //   2) Querying
    const inputBoxes = screen.getAllByRole("textbox"); // returns an array of JSX/React_elements
    //   console.log(inputBoxes);

    //   3) Assertion
    expect(inputBoxes.length).toBe(2);
    //   expect(inputBoxes.length).not.toBe(3);
  });
});
