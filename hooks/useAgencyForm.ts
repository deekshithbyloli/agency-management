"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMemo, useCallback, useEffect } from "react";
import { IAgency, IAgencyPOC, agencySchema, validateAgencyNameUniqueness } from "@/lib/validators";
import { loadAgenciesFromStorage, saveAgenciesToStorage } from "@/lib/agency-storage";
import { computeAgencyDiff, hasChanges } from "@/lib/agency-diff";

interface UseAgencyFormProps {
  isOpen: boolean;
  onClose: () => void;
  editingAgencyId?: number | null;
}

export const useAgencyForm = ({ isOpen, onClose, editingAgencyId = null }: UseAgencyFormProps) => {
  const form = useForm<{ agencies: IAgency[] }>({
    resolver: zodResolver(
      z.object({
        agencies: z.array(agencySchema).refine(
          (agencies) => {
            const names = agencies.map((a) => a.agencyName);
            return new Set(names).size === names.length;
          },
          {
            message: "Agency names must be unique",
          }
        ),
      })
    ),
    defaultValues: {
      agencies: [],
    },
    mode: "onChange",
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: "agencies",
  });

  const originalAgenciesRef = useMemo(() => {
    return loadAgenciesFromStorage();
  }, []);

  // Load agencies when modal opens
  useEffect(() => {
    if (isOpen) {
      const allAgencies = loadAgenciesFromStorage();
      
      if (editingAgencyId !== null && editingAgencyId !== undefined) {
        // Edit mode: load only the specific agency
        const agencyToEdit = allAgencies.find((a) => a.id === editingAgencyId);
        if (agencyToEdit) {
          form.reset({ agencies: [agencyToEdit] });
        } else {
          // Agency not found, reset to empty
          form.reset({ agencies: [] });
        }
      } else {
        // Add mode: load all agencies (or empty if adding new)
        form.reset({ agencies: allAgencies });
      }
    }
  }, [isOpen, editingAgencyId, form]);

  // Generate next negative ID for new agencies
  const getNextAgencyId = useCallback(() => {
    const currentAgencies = form.getValues("agencies");
    const minId = currentAgencies.length > 0 
      ? Math.min(...currentAgencies.map((a) => a.id))
      : 0;
    return minId - 1;
  }, [form]);

  // Generate next negative ID for new POCs
  const getNextPOCId = useCallback((agencyIndex: number) => {
    const currentAgencies = form.getValues("agencies");
    const agency = currentAgencies[agencyIndex];
    if (!agency || !agency.pocs || agency.pocs.length === 0) return -1;
    const minId = Math.min(...agency.pocs.map((p) => p.id));
    return minId - 1;
  }, [form]);

  const addAgency = useCallback(() => {
    const newId = getNextAgencyId();
    const newAgency: IAgency = {
      id: newId,
      agencyName: "",
      agencyType: "AOR",
      completionDate: new Date().toISOString().slice(0, 7),
      notes: "",
      pocs: [],
    };
    append(newAgency);
  }, [append, getNextAgencyId]);

  const removeAgency = useCallback(
    (index: number) => {
      remove(index);
    },
    [remove]
  );

  const addPOC = useCallback(
    (agencyIndex: number) => {
      const newId = getNextPOCId(agencyIndex);
      const newPOC: IAgencyPOC = {
        id: newId,
        gender: "",
        name: "",
        email: "",
        countryCode: "+91", // Default to India
        phoneNumber: undefined,
      };
      const currentAgencies = form.getValues("agencies");
      const updatedAgencies = [...currentAgencies];
      updatedAgencies[agencyIndex] = {
        ...updatedAgencies[agencyIndex],
        pocs: [...(updatedAgencies[agencyIndex].pocs || []), newPOC],
      };
      update(agencyIndex, updatedAgencies[agencyIndex]);
      // Trigger validation after adding POC
      setTimeout(() => {
        form.trigger(`agencies.${agencyIndex}.pocs`);
        form.trigger(`agencies.${agencyIndex}`);
        form.trigger(); // Trigger full form validation
      }, 100);
    },
    [form, update, getNextPOCId]
  );

  const removePOC = useCallback(
    (agencyIndex: number, pocIndex: number) => {
      const currentAgencies = form.getValues("agencies");
      const updatedAgencies = [...currentAgencies];
      updatedAgencies[agencyIndex] = {
        ...updatedAgencies[agencyIndex],
        pocs: updatedAgencies[agencyIndex].pocs.filter(
          (_, idx) => idx !== pocIndex
        ),
      };
      update(agencyIndex, updatedAgencies[agencyIndex]);
      // Trigger validation after removing POC
      setTimeout(() => {
        form.trigger(`agencies.${agencyIndex}.pocs`);
        form.trigger(`agencies.${agencyIndex}`);
        form.trigger(); // Trigger full form validation
      }, 100);
    },
    [form, update]
  );

  const handleSave = useCallback(() => {
    form.handleSubmit((data) => {
      try {
        const existingAgencies = loadAgenciesFromStorage();
        const maxAgencyId = existingAgencies.length > 0
          ? Math.max(...existingAgencies.map((a) => a.id))
          : 0;
        
        let nextAgencyId = maxAgencyId + 1;
        
        // Process agencies from form
        const processedAgencies = data.agencies.map((agency) => {
          const isNewAgency = agency.id < 0;
          const newAgencyId = isNewAgency ? nextAgencyId++ : agency.id;
          
          // Handle POC IDs
          let maxPocId = 0;
          if (agency.pocs && agency.pocs.length > 0) {
            // Find max POC ID from existing agencies
            existingAgencies.forEach((existingAgency) => {
              if (existingAgency.pocs) {
                existingAgency.pocs.forEach((poc) => {
                  if (poc.id > maxPocId) maxPocId = poc.id;
                });
              }
            });
            // Also check current agencies being saved
            data.agencies.forEach((a) => {
              if (a.pocs) {
                a.pocs.forEach((poc) => {
                  if (poc.id > 0 && poc.id > maxPocId) maxPocId = poc.id;
                });
              }
            });
            
            let nextPocId = maxPocId + 1;
            const updatedPocs = agency.pocs.map((poc) => {
              if (poc.id < 0) {
                return { ...poc, id: nextPocId++ };
              }
              return poc;
            });
            
            return { ...agency, id: newAgencyId, pocs: updatedPocs };
          }
          
          return { ...agency, id: newAgencyId };
        });
        
        // If editing a specific agency, merge it back into the full list
        if (editingAgencyId !== null && editingAgencyId !== undefined) {
          const updatedAgencies = existingAgencies.map((agency) => {
            if (agency.id === editingAgencyId) {
              return processedAgencies[0]; // Replace with edited version
            }
            return agency;
          });
          // If agency wasn't found (shouldn't happen), add it
          if (!updatedAgencies.find((a) => a.id === editingAgencyId)) {
            updatedAgencies.push(processedAgencies[0]);
          }
          saveAgenciesToStorage(updatedAgencies);
        } else {
          // Normal mode: save all agencies
          saveAgenciesToStorage(processedAgencies);
        }
        
        onClose();
      } catch (error) {
        console.error("Error saving agencies:", error);
      }
    })();
  }, [form, onClose, editingAgencyId]);

  const currentAgencies = form.watch("agencies");
  const formErrors = form.formState.errors;
  const formState = form.formState;
  
  // Watch form state to ensure reactivity
  form.watch();
  
  // Watch for POC changes to trigger validation
  const pocCounts = currentAgencies.map(a => a.pocs?.length || 0).join(',');
  const pocData = currentAgencies.map(a => 
    a.pocs?.map(p => `${p.gender}-${p.name}`).join(',') || ''
  ).join('|');
  
  useEffect(() => {
    if (isOpen && currentAgencies.length > 0) {
      // Trigger validation for all agencies and their POCs
      currentAgencies.forEach((agency, index) => {
        if (agency.pocs && agency.pocs.length > 0) {
          form.trigger(`agencies.${index}.pocs`);
        }
        form.trigger(`agencies.${index}`);
      });
      // Trigger full form validation
      form.trigger();
    }
  }, [isOpen, pocCounts, pocData, form]);

  const diff = useMemo(() => {
    if (!isOpen) return null;
    
    // If editing a specific agency, compare only that agency
    if (editingAgencyId !== null && editingAgencyId !== undefined) {
      const originalAgency = originalAgenciesRef.find((a) => a.id === editingAgencyId);
      const editedAgency = currentAgencies[0];
      
      if (!originalAgency || !editedAgency) {
        return { agenciesToAdd: [], agenciesToUpdate: [], agenciesToRemove: [] };
      }
      
      return computeAgencyDiff([originalAgency], [editedAgency]);
    }
    
    // Normal mode: compare all agencies
    return computeAgencyDiff(originalAgenciesRef, currentAgencies);
  }, [isOpen, originalAgenciesRef, currentAgencies, editingAgencyId]);

  const hasUnsavedChanges = useMemo(() => {
    if (!diff) return false;
    return hasChanges(diff);
  }, [diff]);

  // Enhanced validation: check if form is valid AND each agency has at least 1 POC
  // Use formState directly to ensure reactivity
  const isValid = useMemo(() => {
    // First check if form reports as valid
    if (!formState.isValid) return false;
    
    // Also manually check for errors to be thorough
    const errors = formState.errors;
    if (errors.agencies) {
      const hasErrors = errors.agencies.some((agencyError) => {
        if (!agencyError) return false;
        // Check agency-level errors
        if (agencyError.agencyName || agencyError.agencyType || 
            agencyError.completionDate || agencyError.notes) {
          return true;
        }
        // Check POC errors
        if (agencyError.pocs) {
          // Check if it's a POC array error
          if (typeof agencyError.pocs === 'object' && 'message' in agencyError.pocs) {
            return true;
          }
          // Check individual POC errors
          if (Array.isArray(agencyError.pocs)) {
            return agencyError.pocs.some((pocError) => {
              return !!(pocError && (pocError.gender || pocError.name || pocError.email || pocError.phoneNumber));
            });
          }
        }
        return false;
      });
      if (hasErrors) return false;
    }
    
    return true;
  }, [formState.isValid, formState.errors]);
  
  const hasValidPOCs = useMemo(() => {
    if (currentAgencies.length === 0) return false;
    
    return currentAgencies.every((agency) => {
      // Each agency must have at least 1 POC
      if (!agency.pocs || agency.pocs.length === 0) {
        return false;
      }
      // Each POC must have required fields (gender/title and name)
      return agency.pocs.every((poc) => {
        return !!(poc.gender && poc.gender.trim().length > 0 && poc.name && poc.name.trim().length > 0);
      });
    });
  }, [currentAgencies]);

  // Check for POC validation errors from Zod
  const hasPOCErrors = useMemo(() => {
    const errors = formState.errors;
    if (!errors.agencies) return false;
    
    return errors.agencies.some((agencyError) => {
      if (!agencyError) return false;
      // Check if POC array has errors
      if (agencyError.pocs) {
        // Check if it's an array error (min length, refine error)
        if (typeof agencyError.pocs === 'object' && 'message' in agencyError.pocs) {
          return true;
        }
        // Check individual POC errors
        if (Array.isArray(agencyError.pocs)) {
          return agencyError.pocs.some((pocError) => {
            return !!(pocError && (pocError.gender || pocError.name || pocError.email || pocError.phoneNumber));
          });
        }
      }
      return false;
    });
  }, [formState.errors]);

  const canSave = useMemo(() => {
    if (!hasUnsavedChanges) return false;
    if (currentAgencies.length === 0) return false;
    if (!isValid) return false;
    if (!hasValidPOCs) return false;
    if (hasPOCErrors) return false;
    return true;
  }, [hasUnsavedChanges, currentAgencies.length, isValid, hasValidPOCs, hasPOCErrors]);

  // Custom validation for agency name uniqueness
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name?.startsWith("agencies") && name.includes("agencyName")) {
        const agencies = value.agencies || [];
        agencies.forEach((agency, index) => {
          if (agency?.agencyName) {
            const isUnique = validateAgencyNameUniqueness(
              agencies,
              agency.id,
              agency.agencyName
            );
            if (!isUnique) {
              form.setError(`agencies.${index}.agencyName`, {
                type: "manual",
                message: "Agency name must be unique",
              });
            }
          }
        });
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  return {
    form,
    fields,
    addAgency,
    removeAgency,
    addPOC,
    removePOC,
    handleSave,
    hasUnsavedChanges,
    canSave,
    isValid,
    formErrors,
    currentAgencies,
  };
};
