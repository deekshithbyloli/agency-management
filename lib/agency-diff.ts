import { IAgency } from "./validators";

export interface AgencyDiff {
  agenciesToAdd: IAgency[];
  agenciesToUpdate: Array<{ id: number; data: Partial<IAgency> }>;
  agenciesToRemove: number[];
}

export const computeAgencyDiff = (
  originalAgencies: IAgency[],
  editedAgencies: IAgency[]
): AgencyDiff => {
  const originalMap = new Map(originalAgencies.map((a) => [a.id, a]));
  const editedMap = new Map(editedAgencies.map((a) => [a.id, a]));

  const agenciesToAdd: IAgency[] = [];
  const agenciesToUpdate: Array<{ id: number; data: Partial<IAgency> }> = [];
  const agenciesToRemove: number[] = [];

  // Find new agencies (negative IDs indicate new)
  editedAgencies.forEach((edited) => {
    if (edited.id < 0 && !originalMap.has(edited.id)) {
      agenciesToAdd.push(edited);
    }
  });

  // Find removed agencies
  originalAgencies.forEach((original) => {
    if (!editedMap.has(original.id)) {
      agenciesToRemove.push(original.id);
    }
  });

  // Find updated agencies (partial diff)
  editedAgencies.forEach((edited) => {
    const original = originalMap.get(edited.id);
    if (original && edited.id >= 0) {
      const changes: Partial<IAgency> = {};
      let hasChanges = false;

      if (original.agencyName !== edited.agencyName) {
        changes.agencyName = edited.agencyName;
        hasChanges = true;
      }
      if (original.agencyType !== edited.agencyType) {
        changes.agencyType = edited.agencyType;
        hasChanges = true;
      }
      if (original.completionDate !== edited.completionDate) {
        changes.completionDate = edited.completionDate;
        hasChanges = true;
      }
      if (original.notes !== edited.notes) {
        changes.notes = edited.notes;
        hasChanges = true;
      }
      if (JSON.stringify(original.pocs) !== JSON.stringify(edited.pocs)) {
        changes.pocs = edited.pocs;
        hasChanges = true;
      }

      if (hasChanges) {
        agenciesToUpdate.push({ id: edited.id, data: changes });
      }
    }
  });

  return {
    agenciesToAdd,
    agenciesToUpdate,
    agenciesToRemove,
  };
};

export const hasChanges = (diff: AgencyDiff): boolean => {
  return (
    diff.agenciesToAdd.length > 0 ||
    diff.agenciesToUpdate.length > 0 ||
    diff.agenciesToRemove.length > 0
  );
};
