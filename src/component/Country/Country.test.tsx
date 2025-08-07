import {render, screen } from '@testing-library/react'
import Country from './'

test("That the name prop is rendered inside a button element", () => {
    // should be an object has a name image and a function 
    const mockData= {
        name: "Hello test",
        updateFunction: () => {}
    }

    // render the component and passing mockdata
    render(<Country {...mockData} />)

    const element = screen.getByRole('button', {name: mockData.name})
    expect(element).toBeInTheDocument();
})