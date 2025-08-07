import { render, screen } from "@testing-library/react";

import Home from "./page";

// anonymous function () => {}
describe("Test home pag functionality", () => {
  test("That the three country button are rendered", () => {
    render(<Home />);
    const countryButtons = screen.getAllByRole("button");
    
    const filterCountries = countryButtons.filter((country) => country.textContent?.toLowerCase().includes("australia")
    );

    expect(countryButtons.length).toBe(3);
    //that is an html element
    expect(countryButtons[0]).toHaveTextContent(/australia/i);
    expect(countryButtons[1]).toHaveTextContent(/new zealand/i);
    expect(countryButtons[2]).toHaveTextContent(/fiji/i);
    console.log(filterCountries); // See what's actually in the array

    expect(filterCountries[0]).toBeInTheDocument();
  });
});
