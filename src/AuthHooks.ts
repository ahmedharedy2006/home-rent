import { useNavigate } from "react-router-dom";
import type { LoginData } from "./types/Login";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import config from "./config";
import type { ApiError } from "./types/error";
import type { AuthResponse } from "./types/AuthRes";
import type { RegisterData } from "./types/RegisterData";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

const useLogin = () => {
  const nav = useNavigate();
  const { login } = useContext(AuthContext); // get login function from context

  return useMutation<AuthResponse, AxiosError<ApiError>, LoginData>({
    mutationFn: (loginData) =>
      axios.post(`${config.baseApiUrl}/api/Auth/login`, loginData).then(res => res.data),

    onSuccess: (data) => {
      // call context login to update token and claims dynamically
      login(data.token);
      nav("/houses");
    },
  });
};

const useRegister = () => {
  const navigate = useNavigate();

  return useMutation<void, AxiosError<ApiError>, RegisterData>({
    mutationFn: (data) =>
      axios.post(`${config.baseApiUrl}/api/Auth/register`, data).then(res => res.data),

    onSuccess: () => {
      alert("Registration successful! Please login.");
      navigate("/"); // redirect to login page
    },
  });
};
export { useLogin, useRegister };
