import type { JournalRecord } from "./JournalRecord";

export type RecordModalProps = {
  edit?: JournalRecord | null;
  isVisible: boolean;
  changeVisibility: (value: boolean) => void;
  saveRecord: (record: JournalRecord) => void;
};
