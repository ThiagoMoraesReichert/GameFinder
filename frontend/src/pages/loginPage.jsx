import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import { UserForm } from "../components/userForm";
import { useState } from "react";
import { Alert, Snackbar } from "@mui/material";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleSubmit = async ({ name, password }) => {
    try{
      await login(name, password);
      navigate("/");
    } catch(err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.error || err.message,
        severity: "error",
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <>
    <UserForm
      title="Login"
      onSubmit={handleSubmit}
      submitText="Entrar"
    />
    <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
    </Snackbar>
    </>
  );
}