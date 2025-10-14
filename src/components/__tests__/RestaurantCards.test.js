import { render, screen } from "@testing-library/react";
import RestaurantCards from "../RestaurantCards";
import MOCK_DATA from "../mocks/resCardMock.json";
import "@testing-library/jest-dom";

it("Should render RestaurantCards component with props data", () => {
    render(<RestaurantCards resData={MOCK_DATA} />);
    const name = screen.getByText("Pizza Hut");
    expect(name).toBeInTheDocument();
});