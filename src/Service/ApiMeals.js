import axios from "axios";

// Obtener categorías
export const getAllCategories = async () => {
  try {
    const response = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );

    return response.data.categories || [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Obtener recetas por categoría
export const getByCategory = async (
  categoria
) => {
  try {
    const response = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/filter.php?c=" +
        categoria
    );

    return response.data.meals || [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Obtener detalles
export const getDetails = async (
  idMeal
) => {
  try {
    const response = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/lookup.php?i=" +
        idMeal
    );

    return response.data.meals[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};

// Receta aleatoria
export const getRandom = async () => {
  try {
    const response = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/random.php"
    );

    return response.data.meals[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};

// Buscar por letra
export const getByLetter = async (
  letter
) => {
  try {
    const response = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php?f=" +
        letter
    );

    return response.data.meals || [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Buscar recetas por nombre
export const searchMeals = async (
  name
) => {
  try {
    const response = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php?s=" +
        name
    );

    return response.data.meals || [];
  } catch (error) {
    console.log(error);
    return [];
  }
};