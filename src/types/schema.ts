export interface SchemaOption {
  value: string;
  label: string;
  type: "user_trait" | "group_trait";
}

export type Schema = SchemaOption;

export const SCHEMA_OPTIONS: SchemaOption[] = [
  { value: "first_name", label: "First Name", type: "user_trait" },
  { value: "last_name", label: "Last Name", type: "user_trait" },
  { value: "gender", label: "Gender", type: "user_trait" },
  { value: "age", label: "Age", type: "user_trait" },
  { value: "account_name", label: "Account Name", type: "group_trait" },
  { value: "city", label: "City", type: "group_trait" },
  { value: "state", label: "State", type: "group_trait" },
];
