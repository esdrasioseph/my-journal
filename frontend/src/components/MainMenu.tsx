import {
  CircleUserRound,
  CircleX,
  FaceAngry,
  FaceGrinning,
  FaceNeutral,
  FaceSlightlyFrowning,
  HeartCrack,
  Loader2,
  LogOut,
  Pencil,
  PencilSparkles,
} from "lucide-react";
import type { MainMenuProps } from "../types/MainMenuProps";
import MyLogo from "./MyLogo";

const MainMenu = ({
  openModal,
  filteredRecords,
  onSelectRecord,
  onDeleteRecord,
  onSelectEmotion,
  onToggleProfile,
  onToggleLogout,
  onLoading,
}: MainMenuProps) => {
  return (
    <div>
      <div className="drawer lg:drawer-open">
        <input
          id="my-drawer-4"
          type="checkbox"
          className="drawer-toggle inline"
        />
        <div className="drawer-content">
          {/* Navbar */}
          <nav className="navbar w-full bg-base-300">
            <label
              htmlFor="my-drawer-4"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost drawer-button"
            >
              {/* Sidebar toggle icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2"
                fill="none"
                stroke="currentColor"
                className="my-1.5 inline-block size-4"
              >
                <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                <path d="M9 4v16"></path>
                <path d="M14 10l2 2l-2 2"></path>
              </svg>
            </label>
            <MyLogo />
            <div className="px-2 text-xl">My Journal</div>
          </nav>
          {/* Page content here */}
          {onLoading ? (
            <div className="flex justify-center items-center py-10">
              <Loader2 className="size-8 animate-spin text-sky-500" />
            </div>
          ) : (
            <div>
              {filteredRecords.length === 0 ? (
                <div className="p-4">No memories in this sea</div>
              ) : (
                <div className="flex flex-wrap items-start gap-6 p-8">
                  {filteredRecords.map((record) => (
                    <div
                      key={record._id}
                      className="grid gap-6 rounded-sm bg-[rgb(30,103,74)] max-w-2xs px-5 pt-6 pb-10 hover:-translate-y-1.5 
                  transition duration-300 shadow-lg"
                    >
                      <h1 className="text-2xl">
                        {" "}
                        {record.date
                          ? new Date(
                              `${record.date}T00:00:00`,
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "No date"}
                      </h1>
                      <p>{record.content}</p>
                      <div className="flex justify-between">
                        <div className="text-sm bg-white rounded-full px-4 py-1">
                          <p className="text-purple-500 font-bold">
                            #{record.emotion}
                          </p>
                        </div>
                        <div>
                          <span className="flex gap-3">
                            <CircleX
                              color="#d0cdd1"
                              className="hover:cursor-pointer"
                              onClick={() => onDeleteRecord(record._id)}
                              size={20}
                            />
                            <Pencil
                              color="#d0cdd1"
                              className="hover:cursor-pointer"
                              onClick={() => onSelectRecord(record)}
                              size={20}
                            />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="drawer-side is-drawer-close:overflow-visible">
          <label
            htmlFor="my-drawer-4"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
            {/* Sidebar content here */}
            <ul className="menu w-full grow *:pb-4 justify-between">
              {/* List item */}
              <div className="*:pb-3">
                <li>
                  <button
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Homepage"
                    onClick={() => onSelectEmotion("")}
                  >
                    {/* Home icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      fill="none"
                      stroke="currentColor"
                      className="my-1.5 inline-block size-5"
                    >
                      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    </svg>
                    <span className="is-drawer-close:hidden">Homepage</span>
                  </button>
                </li>

                {/* List item */}
                <li>
                  <button
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Create Record"
                    onClick={openModal}
                  >
                    {/* Record icon */}
                    <PencilSparkles size={20} />
                    <span className="is-drawer-close:hidden">
                      Create Record
                    </span>
                  </button>
                </li>

                <li>
                  <button
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Happy"
                    onClick={() => onSelectEmotion("Happy")}
                  >
                    {/* Happy icon */}
                    <FaceGrinning color="#ced7e0" size={22} />
                    <span className="is-drawer-close:hidden">Happy</span>
                  </button>
                </li>

                <li>
                  <button
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Okay"
                    onClick={() => onSelectEmotion("Okay")}
                  >
                    {/* Ok icon */}
                    <FaceNeutral color="#ced7e0" size={22} />
                    <span className="is-drawer-close:hidden">Okay</span>
                  </button>
                </li>

                <li>
                  <button
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Angry"
                    onClick={() => onSelectEmotion("Angry")}
                  >
                    {/* Angry icon */}
                    <FaceAngry color="#ced7e0" size={22} />
                    <span className="is-drawer-close:hidden">Angry</span>
                  </button>
                </li>

                <li>
                  <button
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Sad"
                    onClick={() => onSelectEmotion("Sad")}
                  >
                    {/* Sad icon */}
                    <FaceSlightlyFrowning color="#ced7e0" size={22} />
                    <span className="is-drawer-close:hidden">Sad</span>
                  </button>
                </li>

                <li>
                  <button
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Heartbroken"
                    onClick={() => onSelectEmotion("Heartbroken")}
                  >
                    {/* Heartbroken icon */}
                    <HeartCrack color="#ced7e0" size={23} />
                    <span className="is-drawer-close:hidden">Heartbroken</span>
                  </button>
                </li>
              </div>

              <div className="grid gap-4">
                <li>
                  <button
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Profile Settings"
                    onClick={() => onToggleProfile()}
                  >
                    {/* Profile icon */}
                    <CircleUserRound color="#d0cdd1" size={25} />
                    <span className="is-drawer-close:hidden">
                      Profile Settings
                    </span>
                  </button>
                </li>

                <li>
                  <button
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Logout"
                    onClick={() => onToggleLogout()}
                  >
                    {/* Logout icon */}
                    <LogOut color="#d0cdd1" size={22} />
                    <span className="is-drawer-close:hidden">Logout</span>
                  </button>
                </li>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MainMenu;
