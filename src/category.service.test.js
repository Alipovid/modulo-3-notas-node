import CategoryService from "./src/application/use-cases/category.service.js"; // ajusta si tu ruta cambia

describe("CategoryService - createCategory", () => {

    it("should create a category successfully", async () => {

        const mockCategoryRepository = {
            save: jest.fn()
        };

        const data = {
            name: "Tareas",
            description: "Cosas por hacer",
            userId: "user123"
        };

        const savedCategory = {
            id: "1",
            ...data
        };

        mockCategoryRepository.save.mockResolvedValue(savedCategory);

        const categoryService = new CategoryService(mockCategoryRepository);

        const result = await categoryService.createCategory(data);

        expect(mockCategoryRepository.save).toHaveBeenCalled();
        expect(result).toEqual(savedCategory);
    });

});