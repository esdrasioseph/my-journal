import type { JournalRecord } from "./JournalRecord";

export type MainMenuProps = {
  openModal: () => void;
  filteredRecords: JournalRecord[];
  onSelectRecord: (record: JournalRecord) => void;
  onDeleteRecord: (id: string | undefined) => void;
  onSelectEmotion: (emotion: string) => void;
  onToggleProfile: () => void;
  onToggleLogout: () => void;
  onLoading: boolean;
};
