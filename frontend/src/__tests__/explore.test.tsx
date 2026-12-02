import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Explore from "../pages/Explore";
import { getRecipes } from "../services/recipes";
import { getTags } from "../services/tags";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

vi.mock("../services/recipes", () => ({
  getRecipes: vi.fn(),
}));

vi.mock("../services/tags", () => ({
  getTags: vi.fn(),
}));

describe("Explore page", () => {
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

    vi.mocked(getTags).mockResolvedValue([]);

    render(
      <MemoryRouter>
        <Explore />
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

    vi.mocked(getTags).mockResolvedValue([]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByPlaceholderText("Search recipes..."),
      "chicken",
    );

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

    vi.mocked(getTags).mockResolvedValue([]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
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

    vi.mocked(getTags).mockResolvedValue([]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByPlaceholderText("Search recipes..."),
      "Chicken breast",
    );

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.queryByText("Pancakes")).not.toBeInTheDocument();
  });
  it("filters recipes by difficulty", async () => {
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
        difficulty: "Medium",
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

    vi.mocked(getTags).mockResolvedValue([]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Filters" }));

    await user.click(screen.getByLabelText("Easy"));

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.queryByText("Pancakes")).not.toBeInTheDocument();
  });
  it("filters recipes by preparation time", async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      {
        id: 1,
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
      {
        id: 2,
        name: "Chicken Teriyaki",
        difficulty: "Easy",
        description: "A Japanese chicken dish",
        prep_time: 20,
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

    vi.mocked(getTags).mockResolvedValue([]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Filters" }));
    await user.click(screen.getByLabelText("Under 15 min"));

    expect(screen.getByText("Pancakes")).toBeInTheDocument();
    expect(screen.queryByText("Chicken Teriyaki")).not.toBeInTheDocument();
  });
  it("filters recipes by total cooking time", async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      {
        id: 1,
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
      {
        id: 2,
        name: "Chicken Teriyaki",
        difficulty: "Easy",
        description: "A Japanese chicken dish",
        prep_time: 20,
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

    vi.mocked(getTags).mockResolvedValue([]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Filters" }));
    await user.click(screen.getByLabelText("Under 30 min"));

    expect(screen.getByText("Pancakes")).toBeInTheDocument();
    expect(screen.queryByText("Chicken Teriyaki")).not.toBeInTheDocument();
  });

  it("filters recipes by servings", async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      {
        id: 1,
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
      {
        id: 2,
        name: "Chicken Teriyaki",
        difficulty: "Easy",
        description: "A Japanese chicken dish",
        prep_time: 20,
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

    vi.mocked(getTags).mockResolvedValue([]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Filters" }));
    await user.click(screen.getByLabelText("3-4"));

    expect(screen.getByText("Pancakes")).toBeInTheDocument();
    expect(screen.queryByText("Chicken Teriyaki")).not.toBeInTheDocument();
  });

  it("filters recipes by tag", async () => {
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
        tags: [{ id: 1, name: "Japanese" }],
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
        tags: [{ id: 2, name: "Breakfast" }],
        ingredients: [],
      },
    ]);

    vi.mocked(getTags).mockResolvedValue([
      { id: 1, name: "Japanese" },
      { id: 2, name: "Breakfast" },
    ]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Filters" }));
    await user.click(screen.getByLabelText("Japanese"));

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.queryByText("Pancakes")).not.toBeInTheDocument();
  });

  it("filters available tags by tag search", async () => {
    vi.mocked(getRecipes).mockResolvedValue([]);

    vi.mocked(getTags).mockResolvedValue([
      { id: 1, name: "Japanese" },
      { id: 2, name: "Breakfast" },
    ]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Filters" }));

    await user.type(screen.getByPlaceholderText("Search tags..."), "Japan");

    expect(screen.getByLabelText("Japanese")).toBeInTheDocument();
    expect(screen.queryByLabelText("Breakfast")).not.toBeInTheDocument();
  });

  it("removes a selected difficulty filter when clicked", async () => {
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
        difficulty: "Medium",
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

    vi.mocked(getTags).mockResolvedValue([]);

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Explore />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Filters" }));
    await user.click(screen.getByLabelText("Easy"));

    expect(screen.queryByText("Pancakes")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Easy x" }));

    expect(screen.getByText("Chicken Teriyaki")).toBeInTheDocument();
    expect(screen.getByText("Pancakes")).toBeInTheDocument();
  });
});
