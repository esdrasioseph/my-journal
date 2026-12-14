import { CircleX } from "lucide-react";
import { type ProfileModalProps } from "../types/ProfileModalProps";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import api from "../services/api";
import axios from "axios";

const ProfileModal = ({ onToggleProfile, placeholder }: ProfileModalProps) => {
  const [newName, setName] = useState("");
  const [newPassword, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [statusMessage, setMessage] = useState("");

  const newNameChange = (ev: ChangeEvent<HTMLInputElement>) => {
    setName(ev.target.value);
  };

  const newPasswordChange = (ev: ChangeEvent<HTMLInputElement>) => {
    setPassword(ev.target.value);
  };

  const submitUpdate = async (ev: SubmitEvent) => {
    ev.preventDefault();

    setMessage("");
    setErrorMessage("");
    try {
      await api.patch("/profile", { name: newName, password: newPassword });
      setMessage("Update complete");
      setName("");
      setPassword("");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiMessage = error.response?.data?.message;
        setErrorMessage(apiMessage || "error while update");
      } else {
        setErrorMessage("Unexpected error");
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50  flex items-center justify-center">
      <div className="grid gap-8 bg-gray-900/80 backdrop-blur-md w-80 px-8 pt-4 pb-8 rounded-lg shadow-xl relative">
        <h2 className="text-2xl">Edit Profile</h2>

        <form className="grid gap-6" onSubmit={submitUpdate}>
          <input
            type="text"
            id="newName"
            name="newName"
            value={newName}
            placeholder={placeholder}
            className="p-1 outline-none ring-gray-400 focus:ring-1 rounded-sm"
            onChange={newNameChange}
          />

          <input
            type="password"
            id="newPassword"
            value={newPassword}
            name="newPassword"
            placeholder="New Password"
            className="p-1 outline-none ring-gray-400 focus:ring-1 rounded-sm"
            onChange={newPasswordChange}
          />

          {errorMessage && (
            <p className="text-red-400 text-sm">{errorMessage}</p>
          )}

          {statusMessage && (
            <p className="text-green-400 text-sm">{statusMessage}</p>
          )}

          <button className="bg-cyan-900 py-1 px-2 rounded-sm justify-self-end cursor-pointer hover:bg-cyan-700">
            Submit
          </button>
        </form>

        <span
          className="absolute top-4 right-4 cursor-pointer"
          onClick={onToggleProfile}
        >
          <CircleX color="#e83838" />
        </span>
      </div>
    </div>
  );
};

export default ProfileModal;
