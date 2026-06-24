import {
  Dialog,
  DialogContent,
  Typography,
  Box,
  Chip,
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

export const MealDetail = ({
  meal,
}) => {
  if (!meal) return null;

  // Ingredientes
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient =
      meal[`strIngredient${i}`];

    if (
      ingredient &&
      ingredient.trim() !== ""
    ) {
      ingredients.push(ingredient);
    }
  }

  return (
    <Dialog
      open={Boolean(meal)}
      maxWidth="md"
      fullWidth
    >
      <DialogContent>
        {/* Imagen */}
        <Box
          component="img"
          src={meal.strMealThumb}
          alt={meal.strMeal}
          sx={{
            width: "100%",
            borderRadius: 4,
            mb: 3,
          }}
        />

        {/* Nombre */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            mb: 2,
          }}
        >
          {meal.strMeal}
        </Typography>

        {/* Categoría */}
        <Typography sx={{ mb: 1 }}>
          <strong>Categoría:</strong>
          {" "}
          {categorias[
            meal.strCategory
          ] || meal.strCategory}
        </Typography>

        {/* Origen */}
        <Typography sx={{ mb: 3 }}>
          <strong>Origen:</strong>
          {" "}
          {origenes[
            meal.strArea
          ] || meal.strArea}
        </Typography>

        {/* Ingredientes */}
        <Typography
          variant="h6"
          sx={{ mb: 2 }}
        >
          Ingredientes
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            mb: 4,
          }}
        >
          {ingredients.map(
            (ingredient, index) => (
              <Chip
                key={index}
                label={ingredient}
                color="warning"
              />
            )
          )}
        </Box>

        {/* Preparación */}
        <Typography
          variant="h6"
          sx={{ mb: 2 }}
        >
          Preparación
        </Typography>

        <Typography
          sx={{
            lineHeight: 1.8,
            color: "#555",
          }}
        >
          {meal.strInstructions}
        </Typography>

        {/* Botones */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            mt: 4,
          }}
        >
          {/* Video */}
          {meal.strYoutube && (
            <Button
              variant="contained"
              href={meal.strYoutube}
              target="_blank"
              sx={{
                background: "#ff0000",
              }}
            >
              Ver video
            </Button>
          )}

          {/* Cerrar */}
          <Button
            variant="outlined"
            onClick={() =>
              window.location.reload()
            }
          >
            Cerrar
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};