import { Container, Card, CardMedia, CardContent, Typography, } from "@mui/material";

export const RandomMeal = ({ meal }) => {
    if (!meal) return null;

    return (
        <Container sx={{ mt: 4 }}>
            <Typography
                variant="h4"
                color="warning.main"
                fontWeight="bold"
                mb={2}
            >
                Sorpresa de Hoy
            </Typography>
            <Card elevation={4}>
                <CardMedia
                    component="img"
                    height="300"
                    image={meal.strMealThumb}
                />
                <CardContent>
                    <Typography variant="h5" fontWeight="bold">
                        {meal.strMeal}
                    </Typography>
                    <Typography color="text. secondary">
                        {meal.strCategory}
                    </Typography>
                </CardContent>
            </Card>
        </Container>
    );
};


