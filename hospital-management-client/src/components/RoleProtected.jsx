import { Navigate }
from "react-router-dom";

const RoleProtected = ({
  children,
  allowedRoles
}) => {

  const role =
    localStorage.getItem("role");

  if (
    !allowedRoles.includes(role)
  ) {

    return <Navigate to="/" />;

  }

  return children;
};

export default RoleProtected;