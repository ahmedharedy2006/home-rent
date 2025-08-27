import { jwtDecode } from "jwt-decode";

export const decodeToken = (token: string) => {
  try {
    return jwtDecode<unknown>(token); // decode JWT
  } catch (err) {
    console.error("Invalid token", err);
    return null;
  }
};
