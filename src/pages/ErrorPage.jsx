import { Container, Typography, Box, Button } from "@mui/material";
import { useRouteError, useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError(); // gets error if router fails
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="80vh"
        textAlign="center"
      >
        <Typography variant="h2" fontWeight="bold" color="error" gutterBottom>
          Oops!
        </Typography>

        <Typography variant="h6" gutterBottom>
          Something went wrong while loading the page.
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={3}>
          {error?.statusText || error?.message || "Unexpected error occurred."}
        </Typography>

        <Button variant="contained" color="primary" onClick={() => navigate("/")}>
          Back to Home
        </Button>
      </Box>
    </Container>
  );
};

export default ErrorPage;
