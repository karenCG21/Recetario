import {
  Container,
  Typography,
  Box,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";

// Traducción de recetas
const recetasTraducidas = {
  "Beef and Mustard Pie":
    "Pastel de carne con mostaza",

  "Beef Wellington":
    "Carne Wellington",

  "Chicken Handi":
    "Pollo Handi",

  "Tandoori chicken":
    "Pollo Tandoori",

  "Fish pie":
    "Pastel de pescado",

  "French Omelette":
    "Omelette francés",

  Hamburger:
    "Hamburguesa",

  "Banana Pancakes":
    "Hotcakes de plátano",

  "Chicken Alfredo Primavera":
    "Pollo Alfredo Primavera",

  "Beef Lo Mein":
    "Carne Lo Mein",
};

export const MealList = ({
  meals,
  onSelectMeal,
}) => {
  return (
    <Container sx={{ mt: 8 }}>
      {/* Título */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 4,
        }}
      >
        Recetas
      </Typography>

      {/* Mensaje si no hay recetas */}
      {meals.length === 0 && (
        <Typography
          sx={{
            textAlign: "center",
            fontSize: "1.2rem",
            color: "#777",
            mt: 5,
          }}
        >
          No se encontraron recetas
        </Typography>
      )}

      {/* Grid recetas */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 4,
        }}
      >
        {meals?.map((meal) => (
          <Card
            key={meal.idMeal}
            onClick={() =>
              onSelectMeal(
                meal.idMeal
              )
            }
            sx={{
              borderRadius: 5,
              overflow: "hidden",
              cursor: "pointer",
              transition: "0.3s",
              boxShadow: 2,

              "&:hover": {
                transform:
                  "translateY(-8px)",
                boxShadow: 6,
              },
            }}
          >
            {/* Imagen */}
            <CardMedia
              component="img"
              height="220"
              image={meal.strMealThumb}
              alt={meal.strMeal}
            />

            {/* Contenido */}
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                }}
              >
                {recetasTraducidas[
                  meal.strMeal
                ] || meal.strMeal}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
};