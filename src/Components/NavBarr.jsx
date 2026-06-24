import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
    TextField,
    Container,
} from "@mui/material";

import { useState } from "react";

const letters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const NavBarr = ({
    onLetter,
    onSearch,
}) => {
    const [search, setSearch] =
        useState("");

    // Buscar receta
    const handleSubmit = (e) => {
        e.preventDefault();

        if (search.trim() !== "") {
            onSearch(search);
        }
    };

    return (
        <AppBar
            position="static"
            sx={{
                background: "#fff",
                color: "#333",
                boxShadow: 2,
                py: 2,
            }}
        >
            <Container maxWidth="lg">
                {/* Barra superior */}
                <Toolbar
                    sx={{
                        display: "flex",
                        justifyContent:
                            "space-between",
                        gap: 3,
                    }}
                >
                    {/* Logo */}
                    <Box>
                        <Typography
                            variant="h4"
                            sx={{
                                color: "#ff7b00",
                                fontWeight: "bold",
                            }}
                        >
                            🍲 Recetario
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                color: "#666",
                            }}
                        >
                            Cocina. Descubre.
                            Disfruta.
                        </Typography>
                    </Box>

                    {/* Buscador */}
                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        sx={{
                            width: "45%",
                        }}
                    >
                        <TextField
                            fullWidth
                            placeholder="Buscar receta..."
                            size="small"
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            sx={{
                                background: "#f5f5f5",
                                borderRadius: 10,
                            }}
                        />
                    </Box>
                </Toolbar>

                {/* Letras */}
                <Box
                    sx={{
                        mt: 3,
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                        justifyContent:
                            "center",
                    }}
                >
                    {letters.map((letter) => (
                        <Button
                            key={letter}
                            variant="outlined"
                            onClick={async () => {
                                console.log(
                                    "Letra seleccionada:",
                                    letter
                                );

                                await onLetter(letter);
                            }}
                            sx={{
                                borderRadius: 10,
                                minWidth: 45,
                                color: "#666",
                                borderColor: "#ddd",

                                "&:hover": {
                                    background: "#ffedd5",
                                },
                            }}
                        >
                            {letter}
                        </Button>
                    ))}
                </Box>
            </Container>
        </AppBar>
    );
};