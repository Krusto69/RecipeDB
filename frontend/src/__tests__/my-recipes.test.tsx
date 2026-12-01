import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MyRecipes from "../pages/MyRecipes";
import { getRecipes } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import { MemoryRouter } from "react-router-dom";

vi.mock("../services/recipes", () => ({
  getRecipes: vi.fn(),
}));

vi.mock("../components/RecipeCard", () => ({
  default: ({ recipe }: { recipe: Recipe }) => <div>{recipe.name}</div>,
}));

vi.mock("../components/RecipeCard", () => ({
  default: ({
    recipe,
    onDelete,
  }: {
    recipe: Recipe;
    onDelete: (recipeId: number) => void;
  }) => (
    <div>
      <span>{recipe.name}</span>
      <button onClick={() => onDelete(recipe.id)}>Delete</button>
    </div>
  ),
}));

const mockGetRecipes = vi.mocked(getRecipes);

beforeEach(() => {
  vi.clearAllMocks();
  mockGetRecipes.mockResolvedValue([]);
});

const mockRecipes: Recipe[] = [
  {
    id: 1,
    name: "Chicken Teriyaki",
    difficulty: "Easy",
    description: "A Japanese chicken dish",
    prep_time: 10,
    cook_time: 20,
    servings: 2,
    calories: null,
    protein: null,
    carbs: null,
    fat: null,
    fibre: null,
    saturates: null,
    salt: null,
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
    steps: [],
  },
  {
    id: 2,
    name: "Vegetable Stir Fry",
    difficulty: "Medium",
    description: "A quick vegetable dish",
    prep_time: 15,
    cook_time: 10,
    servings: 2,
    calories: null,
    protein: null,
    carbs: null,
    fat: null,
    fibre: null,
    saturates: null,
    salt: null,
    is_seeded: false,
    image_path: null,
    tags: [],
    ingredients: [
      {
        id: 3,
        ingredient_name: "Broccoli",
        quantity: 100,
        unit: "g",
      },
    ],
    steps: [],
  },
];

describe("MyRecipes", () => {
  it("fetches recipes when the component mounts", async () => {
    render(
      <MemoryRouter>
        <MyRecipes />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(mockGetRecipes).toHaveBeenCalledWith(false);
    });
  });

  it("displays the recipes returned by the API", async () => {
    mockGetRecipes.mockResolvedValue(mockRecipes);

    render(
      <MemoryRouter>
        <MyRecipes />
      </MemoryRouter>,
    );

    expect(await screen.findByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.getByText("Vegetable Stir Fry")).toBeInTheDocument();
  });

  it("displays the empty state when the user has no recipes", async () => {
    render(
      <MemoryRouter>
        <MyRecipes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByText("You haven't created any recipes yet"),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Create your first recipe" }),
    ).toHaveAttribute("href", "/create-recipe");
  });

  it("filters recipes by name", async () => {
    const user = userEvent.setup();
    mockGetRecipes.mockResolvedValue(mockRecipes);

    render(
      <MemoryRouter>
        <MyRecipes />
      </MemoryRouter>,
    );

    await screen.findByText("Chicken Teriyaki");

    await user.type(
      screen.getByPlaceholderText("Search your recipes..."),
      "chicken",
    );

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.queryByText("Vegetable Stir Fry")).not.toBeInTheDocument();
  });

  it("filters recipes by description", async () => {
    const user = userEvent.setup();
    mockGetRecipes.mockResolvedValue(mockRecipes);

    render(
      <MemoryRouter>
        <MyRecipes />
      </MemoryRouter>,
    );

    await screen.findByText("Chicken Teriyaki");

    await user.type(
      screen.getByPlaceholderText("Search your recipes..."),
      "japanese",
    );

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.queryByText("Vegetable Stir Fry")).not.toBeInTheDocument();
  });

  it("filters recipes by ingredient name", async () => {
    const user = userEvent.setup();
    mockGetRecipes.mockResolvedValue(mockRecipes);

    render(
      <MemoryRouter>
        <MyRecipes />
      </MemoryRouter>,
    );

    await screen.findByText("Chicken Teriyaki");

    await user.type(
      screen.getByPlaceholderText("Search your recipes..."),
      "broccoli",
    );

    expect(screen.getByText("Vegetable Stir Fry")).toBeInTheDocument();
    expect(screen.queryByText("Chicken Teriyaki")).not.toBeInTheDocument();
  });

  it("displays a message when no recipes match the search", async () => {
    const user = userEvent.setup();
    mockGetRecipes.mockResolvedValue(mockRecipes);

    render(
      <MemoryRouter>
        <MyRecipes />
      </MemoryRouter>,
    );

    await screen.findByText("Chicken Teriyaki");

    await user.type(
      screen.getByPlaceholderText("Search your recipes..."),
      "pizza",
    );

    expect(screen.getByText("No recipes found")).toBeInTheDocument();
    expect(
      screen.getByText("Try searching for something else."),
    ).toBeInTheDocument();
  });

  it("removes a recipe from the list when it is deleted", async () => {
    const user = userEvent.setup();
    mockGetRecipes.mockResolvedValue(mockRecipes);

    render(
      <MemoryRouter>
        <MyRecipes />
      </MemoryRouter>,
    );

    await screen.findByText("Chicken Teriyaki");

    const deleteButtons = screen.getAllByRole("button", { name: "Delete" });

    await user.click(deleteButtons[0]);

    expect(screen.queryByText("Chicken Teriyaki")).not.toBeInTheDocument();
    expect(screen.getByText("Vegetable Stir Fry")).toBeInTheDocument();
  });

  it("displays an error message when fetching recipes fails", async () => {
    mockGetRecipes.mockRejectedValue(new Error("API error"));

    render(
      <MemoryRouter>
        <MyRecipes />
      </MemoryRouter>,
    );

    expect(await screen.findByText("Something went wrong")).toBeInTheDocument();

    expect(
      screen.getByText(
        "We couldn't load your recipes. Please try again later.",
      ),
    ).toBeInTheDocument();
  });
});
