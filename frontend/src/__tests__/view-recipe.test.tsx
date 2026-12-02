import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import ViewRecipe from "../pages/ViewRecipe";
import { getRecipe } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import { MemoryRouter, Routes, Route } from "react-router-dom";

vi.mock("../services/recipes", () => ({
  getRecipe: vi.fn(),
}));

const mockGetRecipe = vi.mocked(getRecipe);

const mockRecipe: Recipe = {
  id: 1,
  name: "Chicken Teriyaki",
  difficulty: "Easy",
  description: "A Japanese chicken dish",
  prep_time: 10,
  cook_time: 20,
  servings: 2,
  calories: 450,
  protein: 35,
  carbs: 40,
  fat: 15,
  fibre: 3,
  saturates: 4,
  salt: 1.2,
  is_seeded: false,
  image_path: null,
  tags: [],
  ingredients: [
    {
      id: 1,
      ingredient_name: "Chicken",
      quantity: 200,
      unit: "g",
    },
    {
      id: 2,
      ingredient_name: "Soy sauce",
      quantity: 2,
      unit: "tbsp",
    },
  ],
  steps: [
    {
      id: 1,
      step_number: 1,
      instruction: "Cut the chicken into bite-sized pieces.",
    },
    {
      id: 2,
      step_number: 2,
      instruction: "Mix the soy sauce with the other ingredients.",
    },
  ],
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("ViewRecipe", () => {
  it("fetches the recipe when the component mounts", async () => {
    mockGetRecipe.mockResolvedValue(mockRecipe);

    render(
      <MemoryRouter initialEntries={["/recipes/1"]}>
        <Routes>
          <Route path="/recipes/:recipeId" element={<ViewRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(mockGetRecipe).toHaveBeenCalledWith(1);
    });
  });

  it("displays a loading message while fetching the recipe", () => {
    mockGetRecipe.mockReturnValue(new Promise(() => {}));

    render(
      <MemoryRouter initialEntries={["/recipes/1"]}>
        <Routes>
          <Route path="/recipes/:recipeId" element={<ViewRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Loading recipe...")).toBeInTheDocument();
  });

  it("displays an error message when fetching the recipe fails", async () => {
    mockGetRecipe.mockRejectedValue(new Error("API error"));

    render(
      <MemoryRouter initialEntries={["/recipes/1"]}>
        <Routes>
          <Route path="/recipes/:recipeId" element={<ViewRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByText("Recipe not found or something went wrong."),
    ).toBeInTheDocument();
  });

  it("displays an error message when the recipe does not exist", async () => {
    mockGetRecipe.mockResolvedValue(null as unknown as Recipe);

    render(
      <MemoryRouter initialEntries={["/recipes/999"]}>
        <Routes>
          <Route path="/recipes/:recipeId" element={<ViewRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByText("Recipe not found or something went wrong."),
    ).toBeInTheDocument();
  });

  it("displays recipe details when fetching succeeds", async () => {
    mockGetRecipe.mockResolvedValue(mockRecipe);

    render(
      <MemoryRouter initialEntries={["/recipes/1"]}>
        <Routes>
          <Route path="/recipes/:recipeId" element={<ViewRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: "Chicken Teriyaki" }),
    ).toBeInTheDocument();

    expect(screen.getByText("A Japanese chicken dish")).toBeInTheDocument();
    expect(screen.getByText("Difficulty: Easy")).toBeInTheDocument();
    expect(screen.getByText("Prep time: 10 minutes")).toBeInTheDocument();
    expect(screen.getByText("Cook time: 20 minutes")).toBeInTheDocument();
    expect(screen.getByText("Servings: 2")).toBeInTheDocument();
  });

  it("displays ingredients and instructions", async () => {
    mockGetRecipe.mockResolvedValue(mockRecipe);

    render(
      <MemoryRouter initialEntries={["/recipes/1"]}>
        <Routes>
          <Route path="/recipes/:recipeId" element={<ViewRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText("200 g Chicken")).toBeInTheDocument();
    expect(screen.getByText("2 tbsp Soy sauce")).toBeInTheDocument();

    expect(
      screen.getByText("Cut the chicken into bite-sized pieces."),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Mix the soy sauce with the other ingredients."),
    ).toBeInTheDocument();
  });

  it("displays nutrition information", async () => {
    mockGetRecipe.mockResolvedValue(mockRecipe);

    render(
      <MemoryRouter initialEntries={["/recipes/1"]}>
        <Routes>
          <Route path="/recipes/:recipeId" element={<ViewRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText("Calories: 450 kcal")).toBeInTheDocument();
    expect(screen.getByText("Protein: 35 g")).toBeInTheDocument();
    expect(screen.getByText("Carbs: 40 g")).toBeInTheDocument();
    expect(screen.getByText("Fat: 15 g")).toBeInTheDocument();
    expect(screen.getByText("Fibre: 3 g")).toBeInTheDocument();
    expect(screen.getByText("Saturates: 4 g")).toBeInTheDocument();
    expect(screen.getByText("Salt: 1.2 g")).toBeInTheDocument();
  });
});
