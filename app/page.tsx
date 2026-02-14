"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { IAgency, IAgencyPOC, agencySchema } from "@/lib/types";
import { loadAgenciesFromStorage, saveAgenciesToStorage } from "@/lib/storage";
import { AgencyList } from "@/components/agency/AgencyList";
import { AgencyManagementModal } from "@/components/agency/AgencyManagementModal";

// Main Component
export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [agencies, setAgencies] = useState<IAgency[]>([]);
  const [editingAgencyId, setEditingAgencyId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("0");
  const [activePocTab, setActivePocTab] = useState<Record<number, string>>({});

  const form = useForm<{ agencies: IAgency[] }>({
    resolver: zodResolver(
      z.object({
        agencies: z.array(agencySchema).refine(
          (agencies) => {
            const names = agencies.map((a) => a.agencyName);
            return new Set(names).size === names.length;
          },
          { message: "Agency names must be unique" }
        ),
      })
    ),
    defaultValues: { agencies: [] },
    mode: "onChange",
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: "agencies",
  });

  const currentAgencies = form.watch("agencies");

  useEffect(() => {
    loadAgencies();
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      const allAgencies = loadAgenciesFromStorage();
      if (editingAgencyId !== null && editingAgencyId !== undefined) {
        const agencyToEdit = allAgencies.find((a) => a.id === editingAgencyId);
        if (agencyToEdit) {
          form.reset({ agencies: [agencyToEdit] });
        } else {
          form.reset({ agencies: [] });
        }
      } else {
        form.reset({ agencies: allAgencies });
      }
    }
  }, [isModalOpen, editingAgencyId]);

  const loadAgencies = () => {
    const loadedAgencies = loadAgenciesFromStorage();
    setAgencies(loadedAgencies);
  };

  const getNextAgencyId = () => {
    const currentAgencies = form.getValues("agencies");
    const minId = currentAgencies.length > 0
      ? Math.min(...currentAgencies.map((a) => a.id))
      : 0;
    return minId - 1;
  };

  const getNextPOCId = (agencyIndex: number) => {
    const currentAgencies = form.getValues("agencies");
    const agency = currentAgencies[agencyIndex];
    if (!agency || !agency.pocs || agency.pocs.length === 0) return -1;
    const minId = Math.min(...agency.pocs.map((p) => p.id));
    return minId - 1;
  };

  const addAgency = () => {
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
    setTimeout(() => {
      const updatedAgencies = form.getValues("agencies");
      if (updatedAgencies.length > 0) {
        setActiveTab((updatedAgencies.length - 1).toString());
      }
    }, 0);
  };

  const removeAgency = (index: number) => {
    remove(index);
    if (activeTab === index.toString()) {
      const newIndex = index > 0 ? index - 1 : 0;
      setActiveTab(newIndex.toString());
    } else if (parseInt(activeTab) > index) {
      setActiveTab((parseInt(activeTab) - 1).toString());
    }
  };

  const addPOC = (agencyIndex: number) => {
    const newId = getNextPOCId(agencyIndex);
    const newPOC: IAgencyPOC = {
      id: newId,
      gender: "",
      name: "",
      email: "",
      countryCode: "+91",
      phoneNumber: undefined,
    };
    const currentAgencies = form.getValues("agencies");
    const updatedAgencies = [...currentAgencies];
    updatedAgencies[agencyIndex] = {
      ...updatedAgencies[agencyIndex],
      pocs: [...(updatedAgencies[agencyIndex].pocs || []), newPOC],
    };
    update(agencyIndex, updatedAgencies[agencyIndex]);
    setTimeout(() => {
      const updatedPocs = form.getValues(`agencies.${agencyIndex}.pocs`) || [];
      if (updatedPocs.length > 0) {
        setActivePocTab({ ...activePocTab, [agencyIndex]: (updatedPocs.length - 1).toString() });
      }
    }, 0);
  };

  const removePOC = (agencyIndex: number, pocIndex: number) => {
    const currentAgencies = form.getValues("agencies");
    const updatedAgencies = [...currentAgencies];
    updatedAgencies[agencyIndex] = {
      ...updatedAgencies[agencyIndex],
      pocs: updatedAgencies[agencyIndex].pocs.filter((_, idx) => idx !== pocIndex),
    };
    update(agencyIndex, updatedAgencies[agencyIndex]);
  };

  const handleSave = () => {
    form.handleSubmit((data) => {
      try {
        const existingAgencies = loadAgenciesFromStorage();
        const maxAgencyId = existingAgencies.length > 0
          ? Math.max(...existingAgencies.map((a) => a.id))
          : 0;
        let nextAgencyId = maxAgencyId + 1;
        const processedAgencies = data.agencies.map((agency) => {
          const isNewAgency = agency.id < 0;
          const newAgencyId = isNewAgency ? nextAgencyId++ : agency.id;
          let maxPocId = 0;
          if (agency.pocs && agency.pocs.length > 0) {
            existingAgencies.forEach((existingAgency) => {
              if (existingAgency.pocs) {
                existingAgency.pocs.forEach((poc) => {
                  if (poc.id > maxPocId) maxPocId = poc.id;
                });
              }
            });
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
        if (editingAgencyId !== null && editingAgencyId !== undefined) {
          const updatedAgencies = existingAgencies.map((agency) => {
            if (agency.id === editingAgencyId) {
              return processedAgencies[0];
            }
            return agency;
          });
          if (!updatedAgencies.find((a) => a.id === editingAgencyId)) {
            updatedAgencies.push(processedAgencies[0]);
          }
          saveAgenciesToStorage(updatedAgencies);
        } else {
          saveAgenciesToStorage(processedAgencies);
        }
        setIsModalOpen(false);
        setEditingAgencyId(null);
        loadAgencies();
      } catch (error) {
        console.error("Error saving:", error);
      }
    })();
  };

  const handleAddAgency = () => {
    setEditingAgencyId(null);
    setIsModalOpen(true);
  };

  const handleEditAgency = (agencyId: number) => {
    setEditingAgencyId(agencyId);
    setIsModalOpen(true);
  };

  const handleDeleteAgency = (agencyId: number) => {
    if (confirm("Are you sure you want to delete this agency?")) {
      const updatedAgencies = agencies.filter((a) => a.id !== agencyId);
      saveAgenciesToStorage(updatedAgencies);
      loadAgencies();
    }
  };

  const handleCloseModal = () => {
    form.reset();
    setIsModalOpen(false);
    setEditingAgencyId(null);
  };

  const handlePocTabChange = (agencyIndex: number, tab: string) => {
    setActivePocTab({ ...activePocTab, [agencyIndex]: tab });
  };

  const canSave = form.formState.isValid && currentAgencies.length > 0 &&
    currentAgencies.every((agency) => agency.pocs && agency.pocs.length > 0);

  return (
    <main className="min-h-screen p-8 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Agency Management
            </h1>
            <p className="text-sm sm:text-base text-gray-400">
              Manage your agencies and their points of contact
            </p>
          </div>
          <button
            onClick={handleAddAgency}
            className="bg-white text-[#1A1A1A] hover:bg-white/90 px-4 sm:px-6 py-2 rounded-md font-medium w-full sm:w-auto"
          >
            + Add Agency
          </button>
        </div>

        {/* Agency List */}
        <AgencyList
          agencies={agencies}
          onEdit={handleEditAgency}
          onDelete={handleDeleteAgency}
        />

        {/* Modal */}
        <AgencyManagementModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          form={form}
          fields={fields}
          activeTab={activeTab}
          activePocTab={activePocTab}
          onTabChange={setActiveTab}
          onPocTabChange={handlePocTabChange}
          onAddAgency={addAgency}
          onRemoveAgency={removeAgency}
          onAddPOC={addPOC}
          onRemovePOC={removePOC}
          onSave={handleSave}
          canSave={canSave}
        />
      </div>
    </main>
  );
}
