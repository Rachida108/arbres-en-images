import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import Logout from "./pages/Logout.jsx";
import TreeSpecies from "./pages/TreeSpecies.jsx";

import AdminDashboard from "./pages/AdminDashboard.jsx";
import UserDashboard from "./pages/UserDashboard.jsx";

import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";

import Layout from "./layout/Layout.jsx";
import AdminRoute from "./components/AdminRoute.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Ces composants s'affichent dans <Outlet /> de Layout */}
          <Route index element={<Home />} />
          <Route path="signup" element={<Signup />} />
          <Route path="login" element={<Login />} />
          <Route path="species/:id" element={<TreeSpecies />} />
          <Route path="contact" element={<Contact />} />
          
          {/* <Route path="admin" element={<AdminDashboard />} /> */}
          <Route path="admin" element={<AdminRoute />}>
            <Route index element={<AdminDashboard />} />
          </Route>
          
          {/* logged user protected route */}
          <Route element={<PrivateRoute />}>
            <Route path="user" element={<UserDashboard />} />
          </Route>

          <Route path="privacy" element={<Privacy />} />
          <Route path="logout" element={<Logout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
