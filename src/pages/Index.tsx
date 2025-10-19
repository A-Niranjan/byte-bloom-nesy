import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentBuilderModal } from "@/components/SegmentBuilderModal";
import { Toaster } from "@/components/ui/toaster";

const Index = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground mb-8">View Audience</h1>
        <Button 
          onClick={() => setIsModalOpen(true)}
          size="lg"
          className="px-8"
        >
          Save segment
        </Button>
      </div>
      
      <SegmentBuilderModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen} 
      />
      <Toaster />
    </div>
  );
};

export default Index;
