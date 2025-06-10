import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { UserForm } from "../components/userForm";
import { useState } from "react";
import { Alert, Snackbar } from "@mui/material";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleSubmit = async ({ name, password }) => {
    try {
      await api.post("/user", { name, password, gameList: [] });
      setSnackbar({
        open: true,
        message: "Usuário criado com sucesso!",
        severity: "success",
      });
      navigate("/login");
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.error || err.message,
        severity: "error",
      });
    }
  };

  return (
    <>
    <UserForm
      title="Criar Conta"
      onSubmit={handleSubmit}
      submitText="Cadastrar"
      showConfirmPassword
      onError={(msg) =>
        setSnackbar({ open: true, message: msg, severity: "error" })
      }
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
