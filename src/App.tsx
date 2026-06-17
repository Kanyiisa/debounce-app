import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  List,
  ListItem,
  Paper,
} from "@mui/material";

import { fruits } from "./data";

function App() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [results, setResults] = useState<string[]>([]);

  // Debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Search after debounce
  useEffect(() => {
    const filtered = fruits.filter((fruit) =>
      fruit.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    setResults(filtered);
  }, [debouncedSearch]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f7",
        color: "#111",
        padding: 5,
      }}
    >
      <Typography
        variant="h3"
        sx={{
        mb: 4,
       fontWeight: 700,
      color: "#111",
       }}
     >
      🍎 Debounce Search Demo
    </Typography>

      <TextField
        label="Search fruits..."
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
         width: 450,
          mb: 4,
          backgroundColor: "white",
          borderRadius: 3,
        }}
      />

      <Paper
        elevation={4}
        sx={{
       width: 450,
       borderRadius: 4,
       overflow: "hidden",
        }}
      >
        <List>
          {results.map((fruit, index) => (
            <ListItem key={index}>
              <Typography color="white">
                {fruit}
              </Typography>
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
}

export default App;