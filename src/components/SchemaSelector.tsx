import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Building } from "lucide-react";
import { SchemaOption, SCHEMA_OPTIONS } from "@/types/schema";

interface SchemaSelectorProps {
  value: SchemaOption | null;
  onChange: (value: SchemaOption | null) => void;
  excludeValues?: string[];
}

export function SchemaSelector({ value, onChange, excludeValues = [] }: SchemaSelectorProps) {
  const availableOptions = SCHEMA_OPTIONS.filter(
    (option) => !excludeValues.includes(option.value)
  );

  const userTraits = availableOptions.filter((opt) => opt.type === "user_trait");
  const groupTraits = availableOptions.filter((opt) => opt.type === "group_trait");

  const handleValueChange = (selectedValue: string) => {
    const selected = SCHEMA_OPTIONS.find((opt) => opt.value === selectedValue);
    onChange(selected || null);
  };

  return (
    <Select
      value={value?.value || ""}
      onValueChange={handleValueChange}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Add schema to segment" />
      </SelectTrigger>
      <SelectContent>
        {userTraits.length > 0 && (
          <SelectGroup>
            <SelectLabel className="flex items-center gap-2">
              <User className="h-4 w-4" />
              User Traits
            </SelectLabel>
            {userTraits.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  {option.label}
                </div>
              </SelectItem>
            ))}
          </SelectGroup>
        )}
        
        {groupTraits.length > 0 && (
          <SelectGroup>
            <SelectLabel className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              Group Traits
            </SelectLabel>
            {groupTraits.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  {option.label}
                </div>
              </SelectItem>
            ))}
          </SelectGroup>
        )}
        
        {availableOptions.length === 0 && (
          <div className="p-2 text-sm text-muted-foreground text-center">
            All schemas have been added
          </div>
        )}
      </SelectContent>
    </Select>
  );
}
