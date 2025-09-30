// components/AdditionalInfo.jsx
import { Grid, TextField, Typography } from "@mui/material";

const AdditionalInfo = ({ value, error, onChange, required, placeholder }) => (
  <>
    <Grid item size={12} my={2}>
      <Typography component="h1" variant="h6" fontWeight="bold">
        Additional Information
      </Typography>
    </Grid>
    <Grid item size={12} my={2}>
      <TextField
        fullWidth
        required={required}
        value={value}
        onChange={onChange}
        multiline
        rows={4}
        variant="outlined"
        placeholder={placeholder}
        error={!!error}
        helperText={error}
        sx={{ "& .MuiOutlinedInput-root": { backgroundColor: "#FFFFFF" } }}
      />
    </Grid>
  </>
);

export default AdditionalInfo;
