"use client";

import React, { memo } from "react";
import { Button } from "@/components/ui/button";

interface SaveFooterProps {
  onCancel: () => void;
  onSave: () => void;
  canSave: boolean;
  hasChanges: boolean;
}

const SaveFooter = memo(
  ({ onCancel, onSave, canSave, hasChanges }: SaveFooterProps) => {
  return (
    <div className="sticky bottom-0 bg-[#1A1A1A] border-t border-[#333333] px-4 sm:px-6 py-4 mt-auto safe-area-inset-bottom">
      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={onSave}
          disabled={!canSave}
          className="w-full sm:w-auto bg-white text-[#1A1A1A] hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save {hasChanges ? "Changes" : ""}
        </Button>
      </div>
    </div>
  );
  }
);

SaveFooter.displayName = "SaveFooter";

export { SaveFooter };
