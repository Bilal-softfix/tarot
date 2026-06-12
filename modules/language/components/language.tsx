"use client";

import { useState } from "react";
import {
  useGetLanguagesQuery,
  useCreateLanguageMutation,
  useUpdateLanguageStatusMutation,
  useDeleteLanguageMutation,
} from "@/modules/language";
import { toast } from "react-hot-toast";
import { Plus, Edit2, Trash2, ToggleLeft, ToggleRight } from "lucide-react";
import type { Language } from "@/types/common.types";

export default function LanguagesPage() {
  const { data, isLoading, refetch } = useGetLanguagesQuery({});
  const [createLanguage] = useCreateLanguageMutation();
  const [updateStatus] = useUpdateLanguageStatusMutation();
  const [deleteLanguage] = useDeleteLanguageMutation();

  const [showModal, setShowModal] = useState(false);
  const [newLang, setNewLang] = useState({ name: "", code: "" });

  const languages = data?.data?.languages || [];

  const handleCreate = async () => {
    if (!newLang.name || !newLang.code) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await createLanguage(newLang).unwrap();
      toast.success("Language created successfully");
      setShowModal(false);
      setNewLang({ name: "", code: "" });
      refetch();
    } catch {
      toast.error("Failed to create language");
    }
  };

  const handleToggleStatus = async (lang: Language) => {
    try {
      await updateStatus({
        id: lang.id,
        data: { is_active: !lang.is_active },
      }).unwrap();
      toast.success(`Language ${lang.is_active ? "deactivated" : "activated"}`);
      refetch();
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this language?")) return;

    try {
      await deleteLanguage(id).unwrap();
      toast.success("Language deleted successfully");
      refetch();
    } catch {
      toast.error("Failed to delete language");
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Languages</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage platform languages and translations
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700"
        >
          <Plus className="h-4 w-4" />
          Add Language
        </button>
      </div>

      {/* Languages Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <div className="col-span-full flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
          </div>
        ) : (
          languages.map((lang) => (
            <div
              key={lang.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">{lang.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Code: {lang.code}
                  </p>
                </div>
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    lang.is_active
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {lang.is_active ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <button
                  onClick={() => handleToggleStatus(lang)}
                  className={`flex items-center gap-2 text-sm ${
                    lang.is_active ? "text-emerald-600" : "text-slate-400"
                  }`}
                >
                  {lang.is_active ? (
                    <ToggleRight className="h-5 w-5" />
                  ) : (
                    <ToggleLeft className="h-5 w-5" />
                  )}
                  {lang.is_active ? "Active" : "Inactive"}
                </button>

                <div className="flex gap-1">
                  <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(lang.id)}
                    className="rounded-lg p-2 text-red-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900">
              Add Language
            </h3>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Language Name
                </label>
                <input
                  type="text"
                  value={newLang.name}
                  onChange={(e) =>
                    setNewLang({ ...newLang, name: e.target.value })
                  }
                  placeholder="e.g., English"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Language Code
                </label>
                <input
                  type="text"
                  value={newLang.code}
                  onChange={(e) =>
                    setNewLang({
                      ...newLang,
                      code: e.target.value.toLowerCase(),
                    })
                  }
                  placeholder="e.g., en"
                  maxLength={5}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
