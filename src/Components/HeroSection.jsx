import {
  Box,
  Typography,
  Button,
} from "@mui/material";

// Categorías
const categorias = {
  Beef: "Carne",
  Chicken: "Pollo",
  Dessert: "Postres",
  Lamb: "Cordero",
  Miscellaneous: "Misceláneo",
  Pasta: "Pastas",
  Pork: "Cerdo",
  Seafood: "Mariscos",
  Vegetarian: "Vegetariano",
};

// Origenes
const origenes = {
  American: "Americana",
  British: "Británica",
  Canadian: "Canadiense",
  Chinese: "China",
  French: "Francesa",
  Indian: "India",
  Italian: "Italiana",
  Japanese: "Japonesa",
  Mexican: "Mexicana",
  Spanish: "Española",
  Thai: "Tailandesa",
};

export const HeroSection = ({
  meal,
  onShowDetails,
}) => {
  if (!meal) return null;

  return (
    <Box
      sx={{
        mt: 5,
        background: "#fff",
        borderRadius: 5,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        boxShadow: 3,
      }}
    >
      {/* Información */}
      <Box
        sx={{
          width: "50%",
          p: 5,
        }}
      >
        <Typography
          sx={{
            color: "#ff9800",
            fontWeight: "bold",
            mb: 2,
          }}
        >
          🍽 RECETA DEL DÍA
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            lineHeight: 1.2,
          }}
        >
          {meal.strMeal}
        </Typography>

        <Typography
          sx={{
            mt: 2,
            color: "#666",
          }}
        >
          Categoría:
          {" "}
          {categorias[
            meal.strCategory
          ] || meal.strCategory}
        </Typography>

        <Typography
          sx={{
            mt: 1,
            color: "#666",
          }}
        >
          Origen:
          {" "}
          {origenes[
            meal.strArea
          ] || meal.strArea}
        </Typography>

        <Button
          variant="contained"
          onClick={() =>
            onShowDetails(meal.idMeal)
          }
          sx={{
            mt: 4,
            background: "#ff7b00",
            borderRadius: 10,
            px: 4,

            "&:hover": {
              background: "#e66f00",
            },
          }}
        >
          Ver detalles
        </Button>
      </Box>

      {/* Imagen */}
      <Box
        component="img"
        src={meal.strMealThumb}
        alt={meal.strMeal}
        sx={{
          width: "50%",
          height: 350,
          objectFit: "cover",
        }}
      />
    </Box>
  );
};