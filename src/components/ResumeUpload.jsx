// components/ResumeUpload.jsx
import { Button, FormControl, FormHelperText } from "@mui/material";
import AttachFileIcon from "@mui/icons-material/AttachFile";

const ResumeUpload = ({ file, error, onChange }) => {
  return (
    <FormControl fullWidth error={!!error}>
      <Button
        component="label"
        variant="outlined"
        endIcon={<AttachFileIcon />}
        sx={{
          justifyContent: "space-between",
          textTransform: "none",
          p: 2,
          borderWidth: 3,
          borderStyle: "dashed",
          borderColor: error ? "#d32f2f" : "rgb(101,171,235)",
          borderRadius: 2,
          "&:hover": {
            borderWidth: 3,
            borderStyle: "dashed",
            borderColor: error ? "#d32f2f" : "rgba(39, 149, 252, 1)",
          },
        }}
      >
        {file ? file.name : "Upload File"}
        <input
          type="file"
          hidden
          accept=".pdf,.doc,.docx"
          onChange={onChange}
        />
      </Button>
      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
};

export default ResumeUpload;
