import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche la page principale de la boulangerie", () => {
  render(<App />);
  expect(screen.getAllByText(/Boulangerie Dorée/i).length).toBeGreaterThan(0);
});
