import { useEffect, useState } from "react";
import MainMenu from "../components/MainMenu";
import RecordModal from "../components/RecordModal";
import type { JournalRecord } from "../types/JournalRecord";
import api from "../services/api";
import ProfileModal from "../components/ProfileModal";
import Logout from "../components/Logout";
import { useNavigate } from "react-router";

function Journal() {
  const [isLoading, setIsLoading] = useState(true);

  const [records, setRecords] = useState<JournalRecord[]>([]);

  const getRecords = async () => {
    return await api.get("/records");
  };

  useEffect(() => {
    getRecords().then((res) => {
      setRecords(res.data);
      setIsLoading(false);
    });
  }, []);

  const [emotion, setEmotion] = useState("");

  const emotionFilter = (emotion: string) => {
    setEmotion(emotion);
  };

  const [editingRecord, setEdit] = useState<JournalRecord | null>(null);

  const selectRecord = (record: JournalRecord) => {
    setEdit(record);
    setModalVisibility(true);
  };

  const saveRecord = async (record: JournalRecord) => {
    if (editingRecord !== null) {
      const editedRecord = { ...record };

      await api.put(`/records/${editedRecord._id}`, editedRecord);
      setRecords((prevRecords) => {
        return prevRecords.map((item) =>
          item._id === editingRecord?._id ? editedRecord : item,
        );
      });
    } else {
      const newRecord = await api
        .post("/records", record)
        .then((res) => res.data);
      setRecords((prevRecords) => [...prevRecords, newRecord]);
    }

    setEdit(null);
  };

  // useEffect(() => {
  //   localStorage.setItem("records", JSON.stringify(records));
  // }, [records]);

  const deleteRecord = async (recordId: string | undefined) => {
    await api.delete(`/records/${recordId}`);
    setRecords((prevRecords) =>
      prevRecords.filter((item) => item._id !== recordId),
    );
  };

  const [isModalVisible, setModalVisibility] = useState(false);

  const showModal = () => {
    setEdit(null);
    setModalVisibility(true);
  };

  const filteredRecords =
    // Derivated State: aqui, por meio do estado "emotion", definimos quais registros serão exibidos em Main Menu
    emotion === ""
      ? records
      : records.filter((item) => item.emotion === emotion);

  const [profileOpen, setProfileOpen] = useState(false);
  const [namePlaceholder, setNamePlaceholder] = useState("");

  // Busca o nome do usuário para usar como placeholder no modal de edição do perfil
  const getName = async () => {
    return await api.get("profile");
  };
  useEffect(() => {
    getName().then((res) => setNamePlaceholder(res.data.name));
  }, []);

  const [logoutOpen, setLogoutOpen] = useState(false);

  const toggleProfileSettings = () => {
    setProfileOpen(!profileOpen);
  };

  const toggleLogout = () => {
    setLogoutOpen(!logoutOpen);
  };

  const navigate = useNavigate();

  const confirmExit = () => {
    setLogoutOpen(!logoutOpen);
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <>
      {logoutOpen && <Logout onCancel={toggleLogout} onConfirm={confirmExit} />}
      {profileOpen && (
        <ProfileModal
          onToggleProfile={toggleProfileSettings}
          placeholder={namePlaceholder}
        />
      )}
      <MainMenu
        openModal={showModal}
        filteredRecords={filteredRecords}
        onSelectRecord={selectRecord}
        onDeleteRecord={deleteRecord}
        onSelectEmotion={emotionFilter}
        onToggleProfile={toggleProfileSettings}
        onToggleLogout={toggleLogout}
        onLoading={isLoading}
      />
      {isModalVisible && (
        <RecordModal
          edit={editingRecord}
          isVisible={isModalVisible}
          changeVisibility={setModalVisibility}
          saveRecord={saveRecord}
        />
      )}
    </>
  );
}

export default Journal;
