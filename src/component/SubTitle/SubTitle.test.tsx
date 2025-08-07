import {render, screen} from '@testing-library/react'
import SubTitle from '.'

test("The correct prop is rendered", () => {
    const mockText = "hej hej"
    render(<SubTitle titleText={mockText} />)
    
    const SubTitleElement =  screen.getByRole('heading', 
        {level: 3, //the level of the heading if it is h1, h2, h3, h4 etcs..
        name: mockText //is the text content
        })


        expect(SubTitleElement).toBeInTheDocument();
})