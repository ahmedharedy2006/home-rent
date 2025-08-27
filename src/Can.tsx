import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

type CanProps = {
  permission: string;
  children: React.ReactNode;
};

const Can = ({ permission, children }: CanProps) => {
  const { claims } = useContext(AuthContext);

  if (claims.includes(permission)) {
    return <>{children}</>;
  }

  return null; // hide UI if permission missing
};

export default Can;
