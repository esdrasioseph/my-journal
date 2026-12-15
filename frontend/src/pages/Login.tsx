import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { NavLink, useNavigate } from "react-router";
import api from "../services/api";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errorMessage, setMessage] = useState("");

  const emailChange = (ev: ChangeEvent<HTMLInputElement>) => {
    setEmail(ev.target.value);
  };

  const passwordChange = (ev: ChangeEvent<HTMLInputElement>) => {
    setPassword(ev.target.value);
  };

  const navigate = useNavigate();

  const handleLogin = async (ev: SubmitEvent) => {
    ev.preventDefault();

    setMessage("");
    try {
      const response = await api.post("/login", { email, password });
      localStorage.setItem("token", response.data);
      navigate("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiMessage = error.response?.data?.message;
        setMessage(apiMessage || "error while logging in");
      } else {
        setMessage("Unexpected error");
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="grid grid-cols-1 gap-6 w-72 bg-sky-800 items-center p-4 rounded-lg"
      >
        <h2 className="text-3xl text-center mb-2">Login</h2>

        <div className="flex gap-2">
          <label htmlFor="email">Email: </label>
          <input
            type="text"
            id="email"
            value={email}
            name="email"
            className="flex-1 shrink-0 bg-white rounded-md outline-none focus:ring-2 ring-sky-300 text-black"
            onChange={(ev) => emailChange(ev)}
          />
        </div>

        <div className="flex gap-2">
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            id="password"
            value={password}
            name="password"
            className="flex-1 shrink-0 bg-white rounded-md outline-none focus:ring-2 ring-sky-300 text-black"
            onChange={(ev) => passwordChange(ev)}
          />
        </div>

        {errorMessage !== "" && (
          <p className="text-red-400 text-sm mt-1.5">{errorMessage}</p>
        )}

        <div className="flex justify-between">
          <button className="bg-sky-950 max-w-16 py-1.5 px-2 rounded-md cursor-pointer hover:bg-sky-900 ">
            Log in
          </button>

          <NavLink
            to={"/signin"}
            className="underline hover:text-blue-500 cursor-pointer"
          >
            Sign up
          </NavLink>
        </div>
      </form>
    </div>
  );
};

export default Login;
