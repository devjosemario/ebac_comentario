import { render, screen, fireEvent } from "@testing-library/react";
import Comments from "./Comments";

describe("Inserção de comentários", () => {
  it("deve inserir dois comentários na lista", () => {
    render(<Comments />);

    const input = screen.getByTestId("comment-input");
    const button = screen.getByTestId("comment-button");

    // Primeiro comentário
    fireEvent.change(input, {
      target: { value: "Primeiro comentário" },
    });
    fireEvent.click(button);

    // Segundo comentário
    fireEvent.change(input, {
      target: { value: "Segundo comentário" },
    });
    fireEvent.click(button);

    const items = screen.getAllByTestId("comment-item");

    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("Primeiro comentário");
    expect(items[1]).toHaveTextContent("Segundo comentário");
  });
});
