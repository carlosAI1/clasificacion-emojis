"use client";

import { useState } from "react";
import {
  EMOJI_CATEGORIES,
  EMOJI_CLUSTERS,
  MEDIA_TYPE_META,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import {
  EmojiGroupId,
  MediaItem,
  MediaType,
  MediaWarning,
  Severity,
} from "@/types/content";
import { Plus, X } from "lucide-react";

interface AddMediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (item: MediaItem) => void;
}

const SEVERITIES: Severity[] = ["leve", "moderado", "intenso", "extremo"];
const MEDIA_TYPES: MediaType[] = ["cine", "serie", "novela"];

export function AddMediaModal({ isOpen, onClose, onAdd }: AddMediaModalProps) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<MediaType>("cine");
  const [year, setYear] = useState("2024");
  const [creator, setCreator] = useState("");
  const [ageRating, setAgeRating] = useState("+16");
  const [genresText, setGenresText] = useState("");
  const [synopsis, setSynopsis] = useState("");
  const [selectedWarnings, setSelectedWarnings] = useState<
    Partial<Record<EmojiGroupId, { severity: Severity; summary: string }>>
  >({});
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const toggleCategory = (categoryId: EmojiGroupId) => {
    setSelectedWarnings((prev) => {
      const next = { ...prev };
      if (next[categoryId]) {
        delete next[categoryId];
      } else {
        next[categoryId] = { severity: "moderado", summary: "" };
      }
      return next;
    });
  };

  const updateWarning = (
    categoryId: EmojiGroupId,
    field: "severity" | "summary",
    value: string
  ) => {
    setSelectedWarnings((prev) => {
      const existing = prev[categoryId];
      if (!existing) return prev;
      return {
        ...prev,
        [categoryId]: {
          ...existing,
          [field]: value,
        },
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const warningEntries = Object.entries(selectedWarnings) as [
      EmojiGroupId,
      { severity: Severity; summary: string },
    ][];

    if (!title.trim() || !creator.trim()) {
      setError("Por favor completa el título y el director/autor.");
      return;
    }
    if (warningEntries.length === 0) {
      setError("Selecciona al menos un emoji de advertencia de contenido.");
      return;
    }

    const warnings: MediaWarning[] = warningEntries.map(
      ([categoryId, data]) => {
        const cat = EMOJI_CATEGORIES.find((c) => c.id === categoryId)!;
        return {
          categoryId,
          severity: data.severity,
          summary:
            data.summary.trim() ||
            `Contiene elementos de ${cat.label.toLowerCase()} de nivel ${SEVERITY_META[data.severity].label.toLowerCase()}.`,
        };
      }
    );

    const newItem: MediaItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      type,
      year: Number(year) || new Date().getFullYear(),
      creator: creator.trim(),
      ageRating: ageRating.trim() || "+16",
      genres: genresText
        .split(",")
        .map((g) => g.trim())
        .filter(Boolean),
      synopsis:
        synopsis.trim() ||
        "Obra añadida manualmente con advertencias clasificadas por emojis.",
      warnings,
      isCustom: true,
    };

    if (newItem.genres.length === 0) {
      newItem.genres = ["Drama"];
    }

    onAdd(newItem);
    // Reset
    setTitle("");
    setCreator("");
    setGenresText("");
    setSynopsis("");
    setSelectedWarnings({});
    setError("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-modal-title"
    >
      <div
        className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-zinc-800 bg-[#11141c] p-4 shadow-2xl shadow-black/70 sm:max-h-[90vh] sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2
              id="add-modal-title"
              className="text-xl font-bold text-white"
            >
              Clasificar nueva obra con emojis
            </h2>
            <p className="text-xs text-zinc-400">
              Agrega una película, serie o novela y se agrupará automáticamente
              en cada emoji seleccionado.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario"
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Medium selector */}
          <div>
            <label className="mb-2 block text-xs font-medium text-zinc-300">
              Tipo de obra
            </label>
            <div className="grid grid-cols-3 gap-2">
              {MEDIA_TYPES.map((m) => {
                const meta = MEDIA_TYPE_META[m];
                const active = type === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setType(m)}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? "border-amber-400/60 bg-amber-500/15 text-amber-200"
                        : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                    }`}
                  >
                    <span aria-hidden="true">{meta.emoji}</span>
                    {meta.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Basic info */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Título *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Dune, Dark, Rayuela..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Director / Creador / Autor *
              </label>
              <input
                type="text"
                value={creator}
                onChange={(e) => setCreator(e.target.value)}
                placeholder="Nombre del creador"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Año
              </label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Edad
              </label>
              <select
                value={ageRating}
                onChange={(e) => setAgeRating(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
              >
                <option value="TP">TP</option>
                <option value="+7">+7</option>
                <option value="+12">+12</option>
                <option value="+14">+14</option>
                <option value="+16">+16</option>
                <option value="+18">+18</option>
              </select>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Géneros (comas)
              </label>
              <input
                type="text"
                value={genresText}
                onChange={(e) => setGenresText(e.target.value)}
                placeholder="Drama, Sci-Fi"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">
              Sinopsis breve
            </label>
            <textarea
              rows={2}
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              placeholder="Descripción sin spoilers de la obra..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-amber-400/60 focus:outline-none"
            />
          </div>

          {/* Emoji warnings picker */}
          <div>
            <label className="mb-2 block text-xs font-medium text-zinc-300">
              Selecciona los emojis de advertencia *
            </label>
            <div className="space-y-3">
              {EMOJI_CLUSTERS.map((cluster) => {
                const clusterCats = EMOJI_CATEGORIES.filter(
                  (c) => c.clusterId === cluster.id
                );
                return (
                  <div key={cluster.id}>
                    <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      {cluster.label}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {clusterCats.map((cat) => {
                        const isSelected = Boolean(selectedWarnings[cat.id]);
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => toggleCategory(cat.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                              isSelected
                                ? `${cat.pillClasses} ring-1 ring-white/30`
                                : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                            }`}
                          >
                            <span
                              className="text-base leading-none"
                              aria-hidden="true"
                            >
                              {cat.emoji}
                            </span>
                            {cat.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Per-selected-emoji severity & note */}
            {Object.keys(selectedWarnings).length > 0 && (
              <div className="mt-4 space-y-3">
                {(Object.keys(selectedWarnings) as EmojiGroupId[]).map(
                  (catId) => {
                    const cat = EMOJI_CATEGORIES.find((c) => c.id === catId)!;
                    const data = selectedWarnings[catId]!;
                    return (
                      <div
                        key={catId}
                        className="rounded-2xl border border-zinc-800 bg-zinc-950/75 p-3.5"
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-100">
                            <span className="text-base">{cat.emoji}</span>
                            {cat.label}
                          </span>
                          <div className="flex items-center gap-1">
                            {SEVERITIES.map((sev) => (
                              <button
                                key={sev}
                                type="button"
                                onClick={() =>
                                  updateWarning(catId, "severity", sev)
                                }
                                className={`rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                  data.severity === sev
                                    ? "border-amber-400/50 bg-amber-500/20 text-amber-100"
                                    : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200"
                                }`}
                              >
                                {SEVERITY_META[sev].emoji}{" "}
                                {SEVERITY_META[sev].label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <input
                          type="text"
                          value={data.summary}
                          onChange={(e) =>
                            updateWarning(catId, "summary", e.target.value)
                          }
                          placeholder={`Nota breve sin spoilers sobre ${cat.shortLabel.toLowerCase()}...`}
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:border-amber-400/50 focus:outline-none"
                        />
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>

          {error && (
            <p className="rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2 text-xs text-red-300">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 border-t border-zinc-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Guardar obra
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
