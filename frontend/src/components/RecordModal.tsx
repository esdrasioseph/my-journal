import { useEffect, useRef, useState, type ChangeEvent } from "react";
import type { JournalRecord } from "../types/JournalRecord";
import type { RecordModalProps } from "../types/RecordModalProps";
import { Calendar1 } from "lucide-react";

const RecordModal = ({
  isVisible,
  changeVisibility,
  saveRecord,
  edit,
}: RecordModalProps) => {
  const [record, setRecord] = useState<JournalRecord>(
    edit
      ? edit
      : {
          content: "",
          date: "",
          emotion: "",
        },
  );

  const handleChange = (
    ev: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = ev.target;

    setRecord((prevData: JournalRecord) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pageClickEvent = (ev: MouseEvent) => {
      if (
        modalRef.current !== null &&
        !modalRef.current.contains(ev.target as Node) // O método contains precisa receber um nó do DOM
      ) {
        if (record.content.trim() !== "") {
          saveRecord(record);
        }
        changeVisibility(false);
      }
    };

    if (isVisible) {
      window.addEventListener("mousedown", pageClickEvent);
    }

    return () => {
      window.removeEventListener("mousedown", pageClickEvent);
    };
  }, [isVisible, changeVisibility, record, saveRecord]);

  return (
    <div className="fixed inset-0 z-50  flex items-center justify-center">
      <div
        className="grid gap-8 bg-gray-900/80 backdrop-blur-md px-8 pt-4 pb-8 rounded-lg w-4xl shadow-xl"
        ref={modalRef}
      >
        <div>
          <h1 className="text-2xl">{edit ? "Edit Record" : "New Record"}</h1>
          <p className="mt-2">
            "Remember your Creator in the days of your youth"
          </p>
        </div>

        <form onSubmit={(ev) => ev.preventDefault()} className="grid gap-6">
          <div>
            <textarea
              name="content"
              id="content"
              placeholder="Record your memories..."
              className="w-full h-32 p-2 border-gray-600 border-2 rounded-sm outline-none"
              value={record.content}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="flex gap-10">
            <div className="relative flex items-center w-fit ring-1 px-1 ring-gray-400 rounded-sm">
              <input
                type="date"
                id="date"
                name="date"
                className="rounded-lg outline-gray-600 [&::-webkit-calendar-picker-indicator]:absolute 
              [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full 
              [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer 
              [&::-webkit-calendar-picker-indicator]:opacity-0"
                value={record.date}
                onChange={handleChange}
              />
              <Calendar1 color="#ced7e0" size={18} />
            </div>

            <select
              name="emotion"
              id="emotion"
              className="p-1 outline-none ring-1 px-1 ring-gray-400 rounded-sm"
              value={record.emotion}
              onChange={handleChange}
            >
              <option value="" disabled>
                How i feel now...
              </option>
              <option value="Happy">Happy</option>
              <option value="Okay">Okay</option>
              <option value="Angry">Angry</option>
              <option value="Sad">Sad</option>
              <option value="Heartbroken">Heartbroken</option>
            </select>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecordModal;
