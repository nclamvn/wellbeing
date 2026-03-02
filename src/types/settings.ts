export type ResponseStyle = "gentle" | "direct" | "coaching";

export interface AppSettings {
  id?: number;
  responseStyle: ResponseStyle;
  passcodeHash?: string;
  reminderEnabled: boolean;
  reminderTime?: string;    // HH:mm
  createdAt: Date;
  updatedAt: Date;
}
