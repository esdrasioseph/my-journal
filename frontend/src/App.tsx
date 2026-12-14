import { Route, Routes } from "react-router";
import "./App.css";
import Login from "./pages/Login";
import Journal from "./pages/Journal";
import { PrivateRoute } from "./components/PrivateRoute";
import SingIn from "./pages/SingIn";

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<SingIn />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Journal />
          </PrivateRoute>
        }
      />
    </Routes>
  );
};

export default App;
