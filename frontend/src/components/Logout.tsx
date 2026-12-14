import type { LogoutProps } from "../types/LogoutProps";

const Logout = ({ onConfirm, onCancel }: LogoutProps) => {
  return (
    <div className="fixed inset-0 z-50  flex items-center justify-center">
      <div className="grid gap-8 bg-gray-900/80 backdrop-blur-md w-80 px-8 pt-4 pb-8 rounded-lg shadow-xl relative">
        <h2 className="text-2xl">Are you sure you want to leave?</h2>

        <div className="flex justify-around">
          <button
            className="py-1 px-4 bg-green-700 hover:bg-green-600 rounded-sm cursor-pointer"
            onClick={onConfirm}
          >
            Yes
          </button>
          <button
            className="py-1 px-4 bg-red-500 hover:bg-red-400 rounded-sm cursor-pointer"
            onClick={onCancel}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default Logout;
