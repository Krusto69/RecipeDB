import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import CreateRecipe from "../pages/CreateRecipe";
import { getRecipe, updateRecipe, createRecipe } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import { uploadImage, deleteImage, getImageUrl } from "../services/images";

vi.mock("../services/recipes", () => ({
  createRecipe: vi.fn(),
  getRecipe: vi.fn(),
  updateRecipe: vi.fn(),
}));

vi.mock("../services/images", () => ({
  uploadImage: vi.fn(),
  deleteImage: vi.fn(),
  getImageUrl: vi.fn(),
}));

const mockRecipe: Recipe = {
  id: 1,
  name: "Chicken Teriyaki",
  difficulty: "Easy",
  description: "A delicious chicken teriyaki recipe.",
  prep_time: 10,
  cook_time: 20,
  servings: 2,
  calories: 450,
  protein: 35,
  carbs: 50,
  fat: 12,
  fibre: 3,
  saturates: 4,
  salt: 1.2,
  is_seeded: false,
  image_path: "chicken-teriyaki.jpg",
  tags: [{ id: 1, name: "Japanese" }],
  ingredients: [
    {
      id: 1,
      ingredient_name: "Chicken breast",
      quantity: 200,
      unit: "g",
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
      instruction: "Cook the chicken in a pan.",
    },
  ],
};

describe("Edit Recipe", () => {
  it("loads the existing recipe details", async () => {
    vi.mocked(getRecipe).mockResolvedValue(mockRecipe);
    vi.mocked(getImageUrl).mockReturnValue("/images/chicken-teriyaki.jpg");

    render(
      <MemoryRouter initialEntries={["/recipes/1/edit"]}>
        <Routes>
          <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByDisplayValue("Chicken Teriyaki"),
    ).toBeInTheDocument();
    expect(
      screen.getByDisplayValue("A delicious chicken teriyaki recipe."),
    ).toBeInTheDocument();
    expect(screen.getByDisplayValue("10")).toBeInTheDocument();
    expect(screen.getByDisplayValue("20")).toBeInTheDocument();
    expect(screen.getByDisplayValue("2")).toBeInTheDocument();

    expect(screen.getByDisplayValue("Chicken breast")).toBeInTheDocument();
    expect(
      screen.getByText("Cut the chicken into bite-sized pieces."),
    ).toBeInTheDocument();
    expect(screen.getByText("Japanese")).toBeInTheDocument();

    expect(screen.getByAltText("Recipe preview")).toHaveAttribute(
      "src",
      "/images/chicken-teriyaki.jpg",
    );
  });

  it("updates an existing recipe", async () => {
    const user = userEvent.setup();

    vi.mocked(getRecipe).mockResolvedValue(mockRecipe);
    vi.mocked(updateRecipe).mockResolvedValue(mockRecipe);

    render(
      <MemoryRouter initialEntries={["/recipes/1/edit"]}>
        <Routes>
          <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    const nameInput = await screen.findByDisplayValue("Chicken Teriyaki");

    await user.clear(nameInput);
    await user.type(nameInput, "Updated Chicken Teriyaki");

    await user.click(screen.getByRole("button", { name: "Save Changes" }));

    await waitFor(() => {
      expect(updateRecipe).toHaveBeenCalledWith(
        1,
        expect.objectContaining({
          name: "Updated Chicken Teriyaki",
        }),
      );
    });

    expect(createRecipe).not.toHaveBeenCalled();
  });

  it("preserves the existing image when no new image is selected", async () => {
    const user = userEvent.setup();

    vi.mocked(getRecipe).mockResolvedValue(mockRecipe);
    vi.mocked(updateRecipe).mockResolvedValue(mockRecipe);

    render(
      <MemoryRouter initialEntries={["/recipes/1/edit"]}>
        <Routes>
          <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByDisplayValue("Chicken Teriyaki");

    await user.click(screen.getByRole("button", { name: "Save Changes" }));

    await waitFor(() => {
      expect(updateRecipe).toHaveBeenCalledWith(
        1,
        expect.objectContaining({
          image_path: "chicken-teriyaki.jpg",
        }),
      );
    });

    expect(deleteImage).not.toHaveBeenCalled();
  });

  it("replaces the existing image when a new image is selected", async () => {
    const user = userEvent.setup();

    vi.mocked(getRecipe).mockResolvedValue(mockRecipe);
    vi.mocked(updateRecipe).mockResolvedValue(mockRecipe);
    vi.mocked(uploadImage).mockResolvedValue({
      filename: "new-image.jpg",
      image_path: "new-image.jpg",
    });

    render(
      <MemoryRouter initialEntries={["/recipes/1/edit"]}>
        <Routes>
          <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByDisplayValue("Chicken Teriyaki");

    const file = new File(["image content"], "new-image.jpg", {
      type: "image/jpeg",
    });

    await user.upload(screen.getByLabelText("Upload an image"), file);
    await user.click(screen.getByRole("button", { name: "Save Changes" }));

    await waitFor(() => {
      expect(uploadImage).toHaveBeenCalledWith(file);
      expect(updateRecipe).toHaveBeenCalledWith(
        1,
        expect.objectContaining({
          image_path: "new-image.jpg",
        }),
      );
      expect(deleteImage).toHaveBeenCalledWith("chicken-teriyaki.jpg");
    });
  });

  it("removes the existing image when the recipe is updated", async () => {
    const user = userEvent.setup();

    vi.mocked(getRecipe).mockResolvedValue(mockRecipe);
    vi.mocked(updateRecipe).mockResolvedValue(mockRecipe);

    render(
      <MemoryRouter initialEntries={["/recipes/1/edit"]}>
        <Routes>
          <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByDisplayValue("Chicken Teriyaki");

    await user.click(screen.getByRole("button", { name: "Remove image" }));
    await user.click(screen.getByRole("button", { name: "Save Changes" }));

    await waitFor(() => {
      expect(updateRecipe).toHaveBeenCalledWith(
        1,
        expect.objectContaining({
          image_path: null,
        }),
      );
    });

    expect(deleteImage).toHaveBeenCalledWith("chicken-teriyaki.jpg");
  });

  it("displays an error when loading a recipe fails", async () => {
    vi.mocked(getRecipe).mockRejectedValue(new Error("Failed to fetch"));

    render(
      <MemoryRouter initialEntries={["/recipes/1/edit"]}>
        <Routes>
          <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByText("Failed to load recipe. Please try again."),
    ).toBeInTheDocument();
  });

  it("displays an error when updating a recipe fails", async () => {
    const user = userEvent.setup();
    vi.mocked(getRecipe).mockResolvedValue(mockRecipe);
    vi.mocked(updateRecipe).mockRejectedValue(new Error("Update failed"));

    render(
      <MemoryRouter initialEntries={["/recipes/1/edit"]}>
        <Routes>
          <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByDisplayValue("Chicken Teriyaki");

    await user.click(screen.getByRole("button", { name: "Save Changes" }));

    expect(
      await screen.findByText(
        "Something went wrong while creating your recipe. Please try again.",
      ),
    ).toBeInTheDocument();
  });

  it("displays an error when uploading a replacement image fails", async () => {
    const user = userEvent.setup();
    vi.mocked(getRecipe).mockResolvedValue(mockRecipe);
    vi.mocked(uploadImage).mockRejectedValue(new Error("Upload failed"));

    render(
      <MemoryRouter initialEntries={["/recipes/1/edit"]}>
        <Routes>
          <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByDisplayValue("Chicken Teriyaki");

    const file = new File(["image"], "new-image.jpg", {
      type: "image/jpeg",
    });

    await user.upload(screen.getByLabelText(/image/i), file);
    await user.click(screen.getByRole("button", { name: "Save Changes" }));

    expect(
      await screen.findByText(
        "Something went wrong while creating your recipe. Please try again.",
      ),
    ).toBeInTheDocument();

    expect(updateRecipe).not.toHaveBeenCalled();
  });

  it("deletes a newly uploaded image when updating the recipe fails", async () => {
    const user = userEvent.setup();
    vi.mocked(getRecipe).mockResolvedValue(mockRecipe);
    vi.mocked(uploadImage).mockResolvedValue({
      filename: "new-image.jpg",
      image_path: "new-image.jpg",
    });
    vi.mocked(updateRecipe).mockRejectedValue(new Error("Update failed"));

    render(
      <MemoryRouter initialEntries={["/recipes/1/edit"]}>
        <Routes>
          <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByDisplayValue("Chicken Teriyaki");

    const file = new File(["image"], "new-image.jpg", {
      type: "image/jpeg",
    });

    await user.upload(screen.getByLabelText(/image/i), file);
    await user.click(screen.getByRole("button", { name: "Save Changes" }));

    expect(
      await screen.findByText(
        "Something went wrong while creating your recipe. Please try again.",
      ),
    ).toBeInTheDocument();

    expect(deleteImage).toHaveBeenCalledWith("new-image.jpg");
  });
});
