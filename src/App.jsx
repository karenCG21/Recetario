import { useEffect, useState } from "react";

import { NavBarr } from "./Components/NavBarr";
import { Categories } from "./Components/Categories";
import { MealList } from "./Components/MealList";
import { MealDetail } from "./Components/MealDetail";
import { HeroSection } from "./Components/HeroSection";

import {
  Container,
  CssBaseline,
  createTheme,
} from "@mui/material";

import { ThemeProvider } from "@emotion/react";

import { theme } from "./Theme/theme";

import {
  getAllCategories,
  getByCategory,
  getByLetter,
  getDetails,
  getRandom,
  searchMeals,
} from "./Service/ApiMeals";

function App() {
  // Categorías
  const [categories, setCategories] =
    useState([]);

  // Receta sorpresa
  const [randomMeal, setRandomMeal] =
    useState(null);

  // Lista recetas
  const [meals, setMeals] =
    useState([]);

  // Detalles receta
  const [detailMeal, setDetailMeal] =
    useState(null);

  // Cargar datos
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const categoriesData =
        await getAllCategories();

      const randomData =
        await getRandom();

      const mealsData =
        await getByCategory("Beef");

      setCategories(categoriesData || []);
      setRandomMeal(randomData);
      setMeals(mealsData || []);

      console.log(
        "Recetas iniciales:",
        mealsData
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Categorías
  const handleCategory = async (
    category
  ) => {
    try {
      const data =
        await getByCategory(category);

      console.log(
        "Categoría:",
        category
      );

      console.log(
        "Recetas:",
        data
      );

      setMeals(data || []);
      setDetailMeal(null);
    } catch (error) {
      console.log(error);
    }
  };

  // Letras
  const handleLetter = async (
    letter
  ) => {
    try {
      const data =
        await getByLetter(letter);

      console.log(
        "Letra seleccionada:",
        letter
      );

      console.log(
        "Recetas encontradas:",
        data
      );

      if (
        data &&
        Array.isArray(data)
      ) {
        setMeals([...data]);
      } else {
        setMeals([]);
      }

      setDetailMeal(null);
    } catch (error) {
      console.log(error);
    }
  };

  // Buscar
  const handleSearch = async (
    value
  ) => {
    try {
      if (!value.trim()) return;

      const data =
        await searchMeals(value);

      console.log(
        "Búsqueda:",
        value
      );

      console.log(
        "Resultados:",
        data
      );

      setMeals(data || []);
      setDetailMeal(null);
    } catch (error) {
      console.log(error);
    }
  };

  // Mostrar detalles
  const handleDetail = async (id) => {
    try {
      const data =
        await getDetails(id);

      setDetailMeal(data);
    } catch (error) {
      console.log(error);
    }
  };

  const appTheme =
    createTheme(theme);

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />

      {/* Navbar */}
      <NavBarr
        onLetter={handleLetter}
        onSearch={handleSearch}
      />

      <Container maxWidth="lg">
        {/* Hero */}
        <HeroSection
          meal={randomMeal}
          onShowDetails={
            handleDetail
          }
        />

        {/* Categorías */}
        <Categories
          categories={categories}
          onSelectCategory={
            handleCategory
          }
        />

        {/* Recetas */}
        <MealList
          meals={meals}
          onSelectMeal={
            handleDetail
          }
        />

        {/* Modal */}
        <MealDetail
          meal={detailMeal}
        />
      </Container>
    </ThemeProvider>
  );
}

export default App;