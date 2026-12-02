import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "../pages/Home";
import { getRecipes } from "../services/recipes";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

vi.mock("../services/recipes", () => ({
  getRecipes: vi.fn(),
}));

describe("Home page", () => {
  it("displays recipes fetched from the API", async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      {
        id: 1,
        name: "Chicken Teriyaki",
        difficulty: "Easy",
        description: "A Japanese chicken dish",
        prep_time: 15,
        cook_time: 20,
        servings: 2,
        calories: 450,
        protein: 35,
        carbs: 40,
        fat: 15,
        fibre: 2,
        saturates: 4,
        salt: 1,
        image_path: "chicken-teriyaki.jpg",
        is_seeded: true,
        tags: [],
        ingredients: [],
      },
    ]);

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(await screen.findByText("Chicken Teriyaki")).toBeInTheDocument();
  });

  it("filters recipes by name", async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      {
        id: 1,
        name: "Chicken Teriyaki",
        difficulty: "Easy",
        description: "A Japanese chicken dish",
        prep_time: 15,
        cook_time: 20,
        servings: 2,
        calories: 450,
        protein: 35,
        carbs: 40,
        fat: 15,
        fibre: 2,
        saturates: 4,
        salt: 1,
        image_path: "chicken-teriyaki.jpg",
        is_seeded: true,
        tags: [],
        ingredients: [],
      },
      {
        id: 2,
        name: "Pancakes",
        difficulty: "Easy",
        description: "Fluffy breakfast pancakes",
        prep_time: 10,
        cook_time: 15,
        servings: 4,
        calories: 300,
        protein: 8,
        carbs: 45,
        fat: 10,
        fibre: 2,
        saturates: 3,
        salt: 1,
        image_path: null,
        is_seeded: true,
        tags: [],
        ingredients: [],
      },
    ]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    const searchInput = screen.getByPlaceholderText("Search recipes...");

    await user.type(searchInput, "chicken");

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.queryByText("Pancakes")).not.toBeInTheDocument();
  });

  it("filters recipes by description", async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      {
        id: 1,
        name: "Chicken Teriyaki",
        difficulty: "Easy",
        description: "A Japanese chicken dish",
        prep_time: 15,
        cook_time: 20,
        servings: 2,
        calories: 450,
        protein: 35,
        carbs: 40,
        fat: 15,
        fibre: 2,
        saturates: 4,
        salt: 1,
        image_path: "chicken-teriyaki.jpg",
        is_seeded: true,
        tags: [],
        ingredients: [],
      },
      {
        id: 2,
        name: "Pancakes",
        difficulty: "Easy",
        description: "Fluffy breakfast pancakes",
        prep_time: 10,
        cook_time: 15,
        servings: 4,
        calories: 300,
        protein: 8,
        carbs: 45,
        fat: 10,
        fibre: 2,
        saturates: 3,
        salt: 1,
        image_path: null,
        is_seeded: true,
        tags: [],
        ingredients: [],
      },
    ]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByPlaceholderText("Search recipes..."),
      "Japanese",
    );

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.queryByText("Pancakes")).not.toBeInTheDocument();
  });

  it("filters recipes by ingredient", async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      {
        id: 1,
        name: "Chicken Teriyaki",
        difficulty: "Easy",
        description: "A Japanese chicken dish",
        prep_time: 15,
        cook_time: 20,
        servings: 2,
        calories: 450,
        protein: 35,
        carbs: 40,
        fat: 15,
        fibre: 2,
        saturates: 4,
        salt: 1,
        image_path: "chicken-teriyaki.jpg",
        is_seeded: true,
        tags: [],
        ingredients: [
          {
            id: 1,
            ingredient_name: "Chicken breast",
            quantity: 200,
            unit: "g",
          },
        ],
      },
      {
        id: 2,
        name: "Pancakes",
        difficulty: "Easy",
        description: "Fluffy breakfast pancakes",
        prep_time: 10,
        cook_time: 15,
        servings: 4,
        calories: 300,
        protein: 8,
        carbs: 45,
        fat: 10,
        fibre: 2,
        saturates: 3,
        salt: 1,
        image_path: null,
        is_seeded: true,
        tags: [],
        ingredients: [],
      },
    ]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByPlaceholderText("Search recipes..."),
      "Chicken breast",
    );

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.queryByText("Pancakes")).not.toBeInTheDocument();
  });

  it("performs case-insensitive searches", async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      {
        id: 1,
        name: "Chicken Teriyaki",
        difficulty: "Easy",
        description: "A Japanese chicken dish",
        prep_time: 15,
        cook_time: 20,
        servings: 2,
        calories: 450,
        protein: 35,
        carbs: 40,
        fat: 15,
        fibre: 2,
        saturates: 4,
        salt: 1,
        image_path: "chicken-teriyaki.jpg",
        is_seeded: true,
        tags: [],
        ingredients: [],
      },
    ]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByPlaceholderText("Search recipes..."),
      "CHICKEN",
    );

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
  });

  it("handles recipes with null descriptions", async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      {
        id: 1,
        name: "Pancakes",
        difficulty: "Easy",
        description: null,
        prep_time: 10,
        cook_time: 15,
        servings: 4,
        calories: 300,
        protein: 8,
        carbs: 45,
        fat: 10,
        fibre: 2,
        saturates: 3,
        salt: 1,
        image_path: null,
        is_seeded: true,
        tags: [],
        ingredients: [],
      },
    ]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByPlaceholderText("Search recipes..."),
      "Pancakes",
    );

    expect(screen.getByText("Pancakes")).toBeInTheDocument();
  });
});
