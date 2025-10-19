import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { SchemaSelector } from "@/components/SchemaSelector";
import { SelectedSchemasList } from "@/components/SelectedSchemasList";
import { Schema, SchemaOption } from "@/types/schema";
import { useToast } from "@/hooks/use-toast";

interface SegmentBuilderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SegmentBuilderModal({ open, onOpenChange }: SegmentBuilderModalProps) {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState<Schema[]>([]);
  const [currentSelection, setCurrentSelection] = useState<SchemaOption | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleAddSchema = () => {
    if (currentSelection) {
      setSelectedSchemas([...selectedSchemas, { ...currentSelection }]);
      setCurrentSelection(null);
    }
  };

  const handleRemoveSchema = (index: number) => {
    setSelectedSchemas(selectedSchemas.filter((_, i) => i !== index));
  };

  const handleUpdateSchema = (index: number, newSchema: SchemaOption) => {
    const updated = [...selectedSchemas];
    updated[index] = newSchema;
    setSelectedSchemas(updated);
  };

  const handleSaveSegment = async () => {
    if (!segmentName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a segment name",
        variant: "destructive",
      });
      return;
    }

    if (selectedSchemas.length === 0) {
      toast({
        title: "Error",
        description: "Please add at least one schema",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);

    // Format data as required
    const payload = {
      segment_name: segmentName,
      schema: selectedSchemas.map((schema) => ({
        [schema.value]: schema.label,
      })),
    };

    try {
      // Using webhook.site for testing - replace with your actual webhook URL
      const webhookUrl = "/api/webhook";
      
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Segment saved successfully!",
        });
        console.log("Sent data:", payload);
        
        // Reset form
        setSegmentName("");
        setSelectedSchemas([]);
        setCurrentSelection(null);
        onOpenChange(false);
      } else {
        toast({
          title: "Error",
          description: "Failed to save segment",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error saving segment:", error);
      toast({
        title: "Data Prepared (Offline)",
        description: "Check the browser console for the payload.",
      });
      console.log("Prepared data:", payload);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setSegmentName("");
    setSelectedSchemas([]);
    setCurrentSelection(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Saving Segment</DialogTitle>
          <DialogDescription>
            To save your segment, you need to add the schemas to build the query.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="segment-name">Enter the Name of the Segment</Label>
            <Input
              id="segment-name"
              placeholder="Name of the segment"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            <SelectedSchemasList
              schemas={selectedSchemas}
              onRemove={handleRemoveSchema}
              onUpdate={handleUpdateSchema}
              selectedValues={selectedSchemas.map((s) => s.value)}
            />

            <div className="space-y-2">
              <SchemaSelector
                value={currentSelection}
                onChange={setCurrentSelection}
                excludeValues={selectedSchemas.map((s) => s.value)}
              />
              
              <button
                onClick={handleAddSchema}
                disabled={!currentSelection}
                className="text-primary text-sm hover:underline disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
              >
                <span className="text-lg">+</span> Add new schema
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleSaveSegment}
              disabled={isSaving}
              className="bg-accent hover:bg-accent/90"
            >
              {isSaving ? "Saving..." : "Save the Segment"}
            </Button>
            <Button
              onClick={handleCancel}
              variant="outline"
              disabled={isSaving}
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
