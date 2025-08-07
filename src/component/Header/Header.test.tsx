import { render, screen } from "@testing-library/react";
import Header from "./";

//describe : just provides more information about something
// example:
describe("That the header component functions as expected", () => {
  it("Tests that the page title is shown on the screen", () => {
    render(<Header />);
    const pageTitle = screen.getByText(/flags of the world!/i);
    expect(pageTitle).toBeInTheDocument();
  }),
    it("Test that the page title is an h1", () => {
      render(<Header />);
      const pageTitle = screen.getByRole("heading", {
        level: 1,
        name: "Flags of the world!",
      }); //{is an object called levele} we can also give a name example
      // {level: 1,
      // name: "Flags of the world!"}
      expect(pageTitle).toBeInTheDocument();
    }),
    test("Header displays main and sub titles", () => {
      render(<Header />);

      expect(
        screen.getByRole("heading", { level: 1, name: /Flags of the world/i })
      ).toBeInTheDocument();

      expect(
        screen.getByRole("heading", { level: 3, name: /Guess the country/i })
      ).toBeInTheDocument();
    });
});

// test("That the page title is shown on the screen", () => {
//   render(<Header />);
//   const pageTitle = screen.getByText(/flags of the world/i);
// run the screen method
//   expect(pageTitle).toBeInTheDocument();

//  to test more element we use ARIA Roles so we run another test
//   it("Test that the page title is an h1")
// });
