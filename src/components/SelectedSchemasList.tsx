import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Building, Minus } from "lucide-react";
import { Schema, SchemaOption, SCHEMA_OPTIONS } from "@/types/schema";

interface SelectedSchemasListProps {
  schemas: Schema[];
  onRemove: (index: number) => void;
  onUpdate: (index: number, newSchema: SchemaOption) => void;
  selectedValues: string[];
}

export function SelectedSchemasList({ schemas, onRemove, onUpdate, selectedValues }: SelectedSchemasListProps) {
  if (schemas.length === 0) {
    return null;
  }

  const getAvailableOptionsForIndex = (currentIndex: number) => {
    const currentValue = schemas[currentIndex].value;
    const otherSelectedValues = selectedValues.filter((_, i) => i !== currentIndex);
    return SCHEMA_OPTIONS.filter((opt) => !otherSelectedValues.includes(opt.value) || opt.value === currentValue);
  };

  return (
    <div className="bg-schema-box border border-schema-box-border rounded-md p-4 space-y-3">
      {schemas.map((schema, index) => {
        const availableOptions = getAvailableOptionsForIndex(index);
        const userTraits = availableOptions.filter((opt) => opt.type === "user_trait");
        const groupTraits = availableOptions.filter((opt) => opt.type === "group_trait");

        return (
          <div key={index} className="flex items-center gap-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              {schema.type === "user_trait" ? (
                <User className="h-4 w-4" />
              ) : (
                <Building className="h-4 w-4" />
              )}
            </div>
            
            <Select
              value={schema.value}
              onValueChange={(newValue) => {
                const newSchema = SCHEMA_OPTIONS.find((opt) => opt.value === newValue);
                if (newSchema) {
                  onUpdate(index, newSchema);
                }
              }}
            >
              <SelectTrigger className="flex-1 bg-background">
                <SelectValue />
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
              </SelectContent>
            </Select>

            <button
              onClick={() => onRemove(index)}
              className="p-2 hover:bg-destructive/10 rounded-md transition-colors"
              aria-label="Remove schema"
            >
              <Minus className="h-4 w-4 text-destructive" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
