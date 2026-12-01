import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import CreateRecipe from "../pages/CreateRecipe";
import { createRecipe } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import { uploadImage } from "../services/images";
import { deleteImage } from "../services/images";

vi.mock("../services/recipes", () => ({
  createRecipe: vi.fn(),
}));

vi.mock("../services/images", () => ({
  uploadImage: vi.fn(),
}));

vi.mock("../services/images", () => ({
  uploadImage: vi.fn(),
  deleteImage: vi.fn(),
}));

describe("CreateRecipe page", () => {
  it("renders the recipe creation form", () => {
    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /create a recipe/i }),
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/recipe name/i)).toBeInTheDocument();
    expect(screen.getByText(/ingredients/i)).toBeInTheDocument();
    expect(screen.getByText(/method/i)).toBeInTheDocument();
    expect(screen.getByText(/nutrition/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/recipe name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/recipe name/i)).toBeRequired();
  });

  it("allows the user to add an ingredient", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: /add ingredient/i }));

    expect(screen.getAllByLabelText(/^ingredient$/i)).toHaveLength(2);
  });

  it("allows the user to remove an ingredient", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: /add ingredient/i }));

    const removeButtons = screen.getAllByRole("button", { name: /remove/i });

    await user.click(removeButtons[1]);

    expect(screen.getAllByLabelText(/^ingredient$/i)).toHaveLength(1);
  });

  it("allows the user to add a method step", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: /add step/i }));

    expect(screen.getByLabelText("Step 2")).toBeInTheDocument();
  });

  it("allows the user to remove a method step", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: /add step/i }));

    const removeButtons = screen.getAllByRole("button", { name: /remove/i });

    await user.click(removeButtons[1]);

    expect(screen.getByLabelText("Step 1")).toBeInTheDocument();
    expect(screen.queryByLabelText("Step 2")).not.toBeInTheDocument();
  });

  it("allows the user to add a tag", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.type(screen.getByPlaceholderText(/add a tag/i), "Vegetarian");

    await user.click(screen.getByRole("button", { name: /add tag/i }));

    expect(screen.getByText("Vegetarian")).toBeInTheDocument();
  });

  it("allows the user to remove a tag", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.type(screen.getByPlaceholderText(/add a tag/i), "Vegetarian");
    await user.click(screen.getByRole("button", { name: /add tag/i }));

    await user.click(screen.getByRole("button", { name: "Remove Vegetarian" }));

    expect(screen.queryByText("Vegetarian")).not.toBeInTheDocument();
  });

  it("prevents duplicate tags", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    const tagInput = screen.getByPlaceholderText(/add a tag/i);
    const addTagButton = screen.getByRole("button", { name: /add tag/i });

    await user.type(tagInput, "Vegetarian");
    await user.click(addTagButton);

    await user.type(tagInput, "vegetarian");
    await user.click(addTagButton);

    expect(screen.getAllByText("Vegetarian")).toHaveLength(1);
  });

  it("displays a preview when an image is uploaded", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    const file = new File(["image content"], "recipe.png", {
      type: "image/png",
    });

    await user.upload(screen.getByLabelText(/upload an image/i), file);

    expect(screen.getByAltText("Recipe preview")).toBeInTheDocument();
  });

  it("allows the user to remove an uploaded image", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    const file = new File(["image content"], "recipe.png", {
      type: "image/png",
    });

    await user.upload(screen.getByLabelText(/upload an image/i), file);

    await user.click(screen.getByRole("button", { name: /remove image/i }));

    expect(screen.queryByAltText("Recipe preview")).not.toBeInTheDocument();
  });

  it("submits a recipe without an image", async () => {
    const user = userEvent.setup();

    vi.mocked(createRecipe).mockResolvedValue({} as Recipe);

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/recipe name/i), "Chicken Curry");

    await user.click(screen.getByRole("button", { name: /save recipe/i }));

    expect(createRecipe).toHaveBeenCalled();
    expect(createRecipe).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Chicken Curry",
        image_path: null,
      }),
    );
    expect(
      await screen.findByText(/recipe created successfully/i),
    ).toBeInTheDocument();
  });
  it("uploads an image before creating the recipe", async () => {
    const user = userEvent.setup();

    const file = new File(["image content"], "recipe.png", {
      type: "image/png",
    });

    vi.mocked(uploadImage).mockResolvedValue({
      filename: "abc123.png",
      image_path: "abc123.png",
    });

    vi.mocked(createRecipe).mockResolvedValue({} as Recipe);

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/recipe name/i), "Chicken Curry");

    await user.upload(screen.getByLabelText(/upload an image/i), file);

    await user.click(screen.getByRole("button", { name: /save recipe/i }));

    expect(uploadImage).toHaveBeenCalledWith(file);

    expect(createRecipe).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Chicken Curry",
        image_path: "abc123.png",
      }),
    );
  });

  it("displays an error when recipe creation fails", async () => {
    const user = userEvent.setup();

    vi.mocked(createRecipe).mockRejectedValue(new Error("API error"));

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/recipe name/i), "Chicken Curry");

    await user.click(screen.getByRole("button", { name: /save recipe/i }));

    expect(
      await screen.findByRole("heading", { name: /something went wrong/i }),
    ).toBeInTheDocument();

    expect(
      screen.queryByText(/recipe created successfully/i),
    ).not.toBeInTheDocument();

    expect(screen.getByRole("button", { name: /save recipe/i })).toBeEnabled();
  });

  it("deletes the uploaded image if recipe creation fails", async () => {
    const user = userEvent.setup();

    const file = new File(["image content"], "recipe.png", {
      type: "image/png",
    });

    vi.mocked(uploadImage).mockResolvedValue({
      filename: "abc123.png",
      image_path: "abc123.png",
    });

    vi.mocked(createRecipe).mockRejectedValue(new Error("API error"));

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/recipe name/i), "Chicken Curry");
    await user.upload(screen.getByLabelText(/upload an image/i), file);
    await user.click(screen.getByRole("button", { name: /save recipe/i }));

    expect(
      await screen.findByRole("heading", { name: /something went wrong/i }),
    ).toBeInTheDocument();

    expect(deleteImage).toHaveBeenCalledWith("abc123.png");
  });

  it("displays an error if image upload fails", async () => {
    const user = userEvent.setup();

    const file = new File(["image content"], "recipe.png", {
      type: "image/png",
    });

    vi.mocked(uploadImage).mockRejectedValue(new Error("Upload failed"));

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/recipe name/i), "Chicken Curry");
    await user.upload(screen.getByLabelText(/upload an image/i), file);
    await user.click(screen.getByRole("button", { name: /save recipe/i }));

    expect(
      await screen.findByRole("heading", { name: /something went wrong/i }),
    ).toBeInTheDocument();

    expect(createRecipe).not.toHaveBeenCalled();
    expect(deleteImage).not.toHaveBeenCalled();
  });

  it("displays an error if image upload fails", async () => {
    const user = userEvent.setup();

    const file = new File(["image content"], "recipe.png", {
      type: "image/png",
    });

    vi.mocked(uploadImage).mockRejectedValue(new Error("Upload failed"));

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/recipe name/i), "Chicken Curry");
    await user.upload(screen.getByLabelText(/upload an image/i), file);
    await user.click(screen.getByRole("button", { name: /save recipe/i }));

    expect(
      await screen.findByRole("heading", { name: /something went wrong/i }),
    ).toBeInTheDocument();

    expect(createRecipe).not.toHaveBeenCalled();
    expect(deleteImage).not.toHaveBeenCalled();
  });

  it("prevents multiple submissions", async () => {
    const user = userEvent.setup();

    let resolveRequest!: (value: Recipe) => void;

    vi.mocked(createRecipe).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        }),
    );

    render(
      <MemoryRouter>
        <CreateRecipe />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/recipe name/i), "Chicken Curry");

    const saveButton = screen.getByRole("button", { name: /save recipe/i });

    await user.click(saveButton);

    expect(createRecipe).toHaveBeenCalledTimes(1);
    expect(saveButton).toBeDisabled();

    resolveRequest({} as Recipe);
  });
});
