// import { Navigate } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../Context/AuthContext";
// import { ClipLoader } from "react-spinners";

// const ProtectedRoute = ({ children, redirectTo = "/login", activateRedirectTo, requiredRole }) => {
//   const { user, loading } = useContext(AuthContext);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <ClipLoader color="#36d7b7" size={50} />
//       </div>
//     );
//   }

//   if (!user) {
//     return <Navigate to={redirectTo} />;
//   }

//   if (user?.status === false && activateRedirectTo) {
//     return <Navigate to={activateRedirectTo} />;
//   }

//   if (requiredRole && user?.role !== requiredRole) {
//     return <Navigate to="/unauthorized" />;
//   }

//   return children;
// };

// export default ProtectedRoute;

import { Navigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { useState, useEffect } from "react";

const ProtectedRoute = ({ 
  children, 
  redirectTo = "/login", 
  activateRedirectTo, 
  requiredRole 
}) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Simulate fetching user data (e.g., from localStorage or API)
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <ClipLoader color="#36d7b7" size={50} />
      </div>
    );
  }

  if (!user) {
    return <Navigate to={redirectTo} />;
  }

  if (user?.status === false && activateRedirectTo) {
    return <Navigate to={activateRedirectTo} />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;
