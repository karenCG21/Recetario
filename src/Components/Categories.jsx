import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";

// Traducción de categorías
const traducciones = {
  Beef: "Carne",
  Chicken: "Pollo",
  Dessert: "Postres",
  Lamb: "Cordero",
  Miscellaneous: "Misceláneo",
  Pasta: "Pastas",
  Pork: "Cerdo",
  Seafood: "Mariscos",
  Side: "Acompañamientos",
  Starter: "Entradas",
  Vegan: "Vegano",
  Vegetarian: "Vegetariano",
  Breakfast: "Desayunos",
  Goat: "Cabra",
};

export const Categories = ({
  categories,
  onSelectCategory,
}) => {
  return (
    <Container sx={{ mt: 6 }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 4,
          color: "#222",
        }}
      >
        Categorías
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 3,
        }}
      >
        {categories?.map((category) => (
          <Card
            key={category.idCategory}
            onClick={() =>
              onSelectCategory(category.strCategory)
            }
            sx={{
              borderRadius: 5,
              cursor: "pointer",
              transition: "0.3s",
              boxShadow: 2,
              overflow: "hidden",

              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: 6,
              },
            }}
          >
            <CardMedia
              component="img"
              height="140"
              image={category.strCategoryThumb}
              alt={category.strCategory}
            />

            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  textAlign: "center",
                }}
              >
                {traducciones[
                  category.strCategory
                ] || category.strCategory}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  mt: 1,
                  color: "#666",
                  textAlign: "center",
                }}
              >
                Explora deliciosas recetas
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
};