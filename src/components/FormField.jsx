// components/FormField.jsx
import { Grid, TextField, Typography } from "@mui/material";

const FormField = ({
  field,
  value,
  error,
  onChange,
  required = false,
  placeholder,
}) => (
  <Grid item size={12} my={2}>
    <Grid container alignItems="center" spacing={2}>
      <Grid item size={{ xs: 12, md: 3 }}>
        <Typography variant="subtitle1" component="label" htmlFor={field.key}>
          {field.label}
          {required && <span style={{ color: "red" }}>*</span>}
        </Typography>
      </Grid>
      <Grid item size={{ xs: 12, md: 9 }}>
        <TextField
          id={field.key}
          fullWidth
          required={required}
          placeholder={placeholder || "---"}
          value={value || ""}
          onChange={onChange}
          error={!!error}
          helperText={error}
          type={field.type || "text"}
          sx={{ "& .MuiOutlinedInput-root": { backgroundColor: "#FFFFFF" } }}
        />
      </Grid>
    </Grid>
  </Grid>
);

export default FormField;
