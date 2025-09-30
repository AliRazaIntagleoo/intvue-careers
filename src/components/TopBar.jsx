import { Box, Container } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import { Link } from "react-router-dom";

const TopBar = () => {
  return (
    <Box py={2} sx={{ backgroundColor: "#F9FAFB" }}>
      <Container
        maxWidth="xl"
        sx={{
          display: "flex",
          alignItems: "center", // Vertical centering

        }}
      >
        TopBar
        <Link to="/">
          <HomeOutlinedIcon />
        </Link>
      </Container>{" "}
    </Box>
  );
};

export default TopBar;
