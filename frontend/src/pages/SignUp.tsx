import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { type UserData } from "../types/UserData";
import api from "../services/api";
import { useNavigate } from "react-router";
import axios from "axios";

const SingIn = () => {
  const [userData, setUserData] = useState<UserData>({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleChange = (ev: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = ev.target;

    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (ev: SubmitEvent) => {
    ev.preventDefault();

    setMessage("");
    try {
      const response = await api.post("/signup", userData);
      localStorage.setItem("token", response.data);
      navigate("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiMessage = error.response?.data?.message;
        setMessage(apiMessage || "Error while sing in");
      } else {
        setMessage("Unexpected error");
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-6 w-72 bg-sky-800 items-center p-4 rounded-lg"
      >
        <h2 className="text-3xl text-center mb-2">Sign up</h2>

        <div className="flex gap-2">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            value={userData.name}
            onChange={handleChange}
            id="name"
            name="name"
            className="flex-1 shrink-0 bg-white rounded-md outline-none focus:ring-2 ring-sky-300 text-black"
          />
        </div>

        <div className="flex gap-2">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            value={userData.email}
            onChange={handleChange}
            id="email"
            name="email"
            className="flex-1 shrink-0 bg-white rounded-md outline-none focus:ring-2 ring-sky-300 text-black"
          />
        </div>

        <div className="flex gap-2">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            value={userData.password}
            onChange={handleChange}
            id="password"
            name="password"
            className="flex-1 shrink-0 bg-white rounded-md outline-none focus:ring-2 ring-sky-300 text-black"
          />
        </div>

        {message !== "" && (
          <p className="text-red-400 text-sm mt-1.5">{message}</p>
        )}

        <button className="bg-sky-950 mt-4 max-w-fit py-1.5 px-2 rounded-md cursor-pointer hover:bg-sky-900 ">
          Create account
        </button>
      </form>
    </div>
  );
};

export default SingIn;
