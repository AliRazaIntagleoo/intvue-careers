// components/ToastMessage.jsx
import { Snackbar, Alert } from "@mui/material";

const ToastMessage = ({ open, severity, message, onClose }) => (
  <Snackbar
    open={open}
    anchorOrigin={{ vertical: "top", horizontal: "right" }}
    autoHideDuration={6000}
    onClose={onClose}
  >
    <Alert
      onClose={onClose}
      severity={severity}
      variant="filled"
      sx={{ width: "100%" }}
    >
      {message}
    </Alert>
  </Snackbar>
);

export default ToastMessage;
