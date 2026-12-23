"use client";

import React, { useEffect, useState } from "react";
import {
  INTENSITY_LEVELS,
  INTENSITY_MAP,
  MEDIA_TYPES,
  WARNING_CATEGORIES,
} from "@/data/warnings";
import {
  IntensityLevel,
  MediaType,
  MediaWork,
  WarningEntry,
  WarningId,
} from "@/types/content";
import { EmojiBubble } from "./EmojiBubble";
import { Plus, RotateCcw, X } from "lucide-react";

interface AddWorkModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (work: MediaWork) => void;
}

const GRADIENT_BY_MEDIA: Record<MediaType, string> = {
  cine: "from-indigo-950 via-slate-900 to-cyan-950",
  series: "from-sky-950 via-slate-900 to-indigo-950",
  novelas: "from-amber-950 via-stone-900 to-slate-950",
  manga: "from-rose-950 via-zinc-900 to-fuchsia-950",
  comics: "from-violet-950 via-slate-900 to-purple-950",
};

const AGE_OPTIONS = ["TP", "+7", "+10", "+12", "+14", "+16", "+18"];

export function AddWorkModal({ open, onClose, onAdd }: AddWorkModalProps) {
  const [title, setTitle] = useState("");
  const [mediaType, setMediaType] = useState<MediaType>("cine");
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [creator, setCreator] = useState("");
  const [genre, setGenre] = useState("");
  const [ageGuidance, setAgeGuidance] = useState("+14");
  const [synopsis, setSynopsis] = useState("");
  const [levels, setLevels] = useState<Partial<Record<WarningId, IntensityLevel>>>(
    {}
  );
  const [notes, setNotes] = useState<Partial<Record<WarningId, string>>>({});
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const cycleWarning = (id: WarningId) => {
    setLevels((prev) => {
      const current = prev[id];
      const next = { ...prev };
      if (!current) next[id] = 1;
      else if (current < 4) next[id] = (current + 1) as IntensityLevel;
      else delete next[id];
      return next;
    });
  };

  const setExactLevel = (id: WarningId, lvl: IntensityLevel | 0) => {
    setLevels((prev) => {
      const next = { ...prev };
      if (lvl === 0) delete next[id];
      else next[id] = lvl;
      return next;
    });
  };

  const activeWarnings: WarningEntry[] = WARNING_CATEGORIES.filter(
    (cat) => levels[cat.id] !== undefined
  )
    .map((cat) => ({
      warningId: cat.id,
      intensity: levels[cat.id] as IntensityLevel,
      note: notes[cat.id]?.trim() || undefined,
    }))
    .sort((a, b) => b.intensity - a.intensity);

  const resetForm = () => {
    setTitle("");
    setCreator("");
    setGenre("");
    setSynopsis("");
    setLevels({});
    setNotes({});
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Escribe el título de la obra.");
      return;
    }

    const parsedYear = parseInt(year, 10);
    const newWork: MediaWork = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      mediaType,
      year: Number.isNaN(parsedYear) ? new Date().getFullYear() : parsedYear,
      creator: creator.trim() || "Autoría sin especificar",
      genre: genre.trim() || "General",
      ageGuidance,
      synopsis:
        synopsis.trim() ||
        "Obra clasificada manualmente mediante burbujas de advertencia.",
      accentGradient: GRADIENT_BY_MEDIA[mediaType],
      warnings: activeWarnings,
      isCustom: true,
    };

    onAdd(newWork);
    resetForm();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-work-title"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-slate-950 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 id="add-work-title" className="text-xl font-bold text-white">
              Clasificar nueva obra
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Pulsa cada emoji para encender su burbuja de color y ajustar la
              intensidad (Leve → Extrema).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario"
            className="rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Format selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Formato
            </label>
            <div className="flex flex-wrap gap-2">
              {MEDIA_TYPES.map((m) => {
                const selected = mediaType === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMediaType(m.id)}
                    className={[
                      "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer",
                      selected
                        ? "border-indigo-400 bg-indigo-500/25 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                        : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25 hover:text-white",
                    ].join(" ")}
                  >
                    <span>{m.emoji}</span>
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Basic info grid */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="work-title"
                className="block text-xs font-medium text-slate-300 mb-1"
              >
                Título *
              </label>
              <input
                id="work-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError("");
                }}
                placeholder="Ej. Dune, Attack on Titan, Akira..."
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="work-creator"
                className="block text-xs font-medium text-slate-300 mb-1"
              >
                Dirección / Autoría / Mangaka
              </label>
              <input
                id="work-creator"
                type="text"
                value={creator}
                onChange={(e) => setCreator(e.target.value)}
                placeholder="Ej. Denis Villeneuve, Katsuhiro Otomo..."
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="work-genre"
                className="block text-xs font-medium text-slate-300 mb-1"
              >
                Género
              </label>
              <input
                id="work-genre"
                type="text"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                placeholder="Ej. Sci-Fi, Thriller, Fantasía oscura..."
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="work-year"
                  className="block text-xs font-medium text-slate-300 mb-1"
                >
                  Año
                </label>
                <input
                  id="work-year"
                  type="number"
                  min={1850}
                  max={2100}
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-sm text-white focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="work-age"
                  className="block text-xs font-medium text-slate-300 mb-1"
                >
                  Edad orientativa
                </label>
                <select
                  id="work-age"
                  value={ageGuidance}
                  onChange={(e) => setAgeGuidance(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-sm text-white focus:border-indigo-400 focus:outline-none"
                >
                  {AGE_OPTIONS.map((age) => (
                    <option key={age} value={age}>
                      {age}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="work-synopsis"
              className="block text-xs font-medium text-slate-300 mb-1"
            >
              Sinopsis breve (sin spoilers)
            </label>
            <textarea
              id="work-synopsis"
              rows={2}
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              placeholder="Resumen corto de la trama..."
              className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
            />
          </div>

          {/* Interactive Emoji Bubble Selector */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Selector de burbujas de intensidad
                </h3>
                <p className="text-[11px] text-slate-400">
                  Haz clic en un emoji para subir su intensidad o elige el color
                  directamente.
                </p>
              </div>
              {activeWarnings.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setLevels({});
                    setNotes({});
                  }}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Limpiar
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {WARNING_CATEGORIES.map((cat) => {
                const activeLevel = levels[cat.id];
                return (
                  <div
                    key={cat.id}
                    className={[
                      "flex flex-col items-center rounded-2xl border p-3 transition",
                      activeLevel
                        ? "border-white/20 bg-slate-950/90"
                        : "border-white/5 bg-slate-950/40 hover:border-white/15",
                    ].join(" ")}
                  >
                    {activeLevel ? (
                      <EmojiBubble
                        warningId={cat.id}
                        intensity={activeLevel}
                        size="md"
                        showTooltip={false}
                        onClick={() => cycleWarning(cat.id)}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => cycleWarning(cat.id)}
                        aria-label={`Activar advertencia ${cat.label}`}
                        className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-white/20 bg-white/5 text-2xl opacity-55 transition hover:opacity-100 hover:scale-105 cursor-pointer"
                      >
                        {cat.emoji}
                      </button>
                    )}

                    <span className="mt-2 text-center text-[11px] font-medium text-slate-200">
                      {cat.shortLabel}
                    </span>

                    {/* Quick color intensity dots */}
                    <div className="mt-2 flex items-center gap-1.5">
                      {INTENSITY_LEVELS.map((lvl) => {
                        const isSelected = activeLevel === lvl.level;
                        return (
                          <button
                            key={lvl.level}
                            type="button"
                            title={`${lvl.label} (${lvl.level}/4)`}
                            onClick={() =>
                              setExactLevel(
                                cat.id,
                                isSelected ? 0 : lvl.level
                              )
                            }
                            className={[
                              "h-3.5 w-3.5 rounded-full transition cursor-pointer",
                              lvl.barColor,
                              isSelected
                                ? "scale-125 ring-2 ring-white"
                                : "opacity-35 hover:opacity-90",
                            ].join(" ")}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Optional contextual notes for selected warnings */}
            {activeWarnings.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                <span className="block text-[11px] font-medium text-slate-400">
                  Notas contextuales opcionales (sin spoilers):
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeWarnings.map((entry) => {
                    const cat = WARNING_CATEGORIES.find(
                      (c) => c.id === entry.warningId
                    )!;
                    const lvl = INTENSITY_MAP[entry.intensity];
                    return (
                      <div
                        key={entry.warningId}
                        className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-2.5 py-1.5"
                      >
                        <span className="text-base" title={cat.label}>
                          {cat.emoji}
                        </span>
                        <span
                          className={`text-[10px] font-semibold ${lvl.badgeText}`}
                        >
                          {lvl.label}
                        </span>
                        <input
                          type="text"
                          value={notes[entry.warningId] ?? ""}
                          onChange={(e) =>
                            setNotes((prev) => ({
                              ...prev,
                              [entry.warningId]: e.target.value,
                            }))
                          }
                          placeholder={`Motivo de ${cat.shortLabel.toLowerCase()}...`}
                          className="min-w-0 flex-1 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-400">{error}</p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Guardar clasificación
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
