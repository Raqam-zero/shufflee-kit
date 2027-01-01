"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import {
  ChevronDown,
  ChevronUp,
  Film,
  Image as ImageIcon,
  Link2,
  ListChecks,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Type,
  Upload,
} from "lucide-react";
import {
  CATEGORY_LABELS,
  getSectionById,
} from "@/registry/sectionRegistry";
import {
  GROUP_LABELS,
  SchemaField,
  SchemaItemField,
  getSectionSchema,
} from "@/lib/sectionSchemas";
import {
  BUILT_IN_IMAGES,
  BUILT_IN_VIDEOS,
  isDirectVideoSource,
  parseYouTubeVideoId,
  readImageFileAsDataUrl,
  readVideoFileAsSource,
} from "@/lib/mediaLibrary";
import {
  EditorThemeMode,
  InspectorFocusGroup,
  PageSectionInstance,
} from "@/types/shufflekit";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface SectionContentInspectorProps {
  theme: EditorThemeMode;
  instance: PageSectionInstance;
  focusGroup: InspectorFocusGroup;
  focusSignal: number;
  onUpdateData: (uid: string, patch: Record<string, unknown>) => void;
  onResetData: (uid: string) => void;
  onSwitchToStyles: () => void;
}

type GroupKey = Exclude<InspectorFocusGroup, "all">;
const GROUP_ORDER: GroupKey[] = ["text", "media", "buttons", "links", "items"];

function GroupIcon({ group }: { group: GroupKey }) {
  if (group === "text") return <Type className="h-3.5 w-3.5 shrink-0" />;
  if (group === "media") return <Film className="h-3.5 w-3.5 shrink-0" />;
  if (group === "buttons") return <Sparkles className="h-3.5 w-3.5 shrink-0" />;
  if (group === "links") return <Link2 className="h-3.5 w-3.5 shrink-0" />;
  return <ListChecks className="h-3.5 w-3.5 shrink-0" />;
}

function ImageFieldControl({
  isDark,
  label,
  value,
  hint,
  onChange,
}: {
  isDark: boolean;
  label: string;
  value: string;
  hint?: string;
  onChange: (next: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      onChange(dataUrl);
    } catch {
      // Ignore invalid image files
    } finally {
      setUploading(false);
    }
  };

  const inputCls = isDark
    ? "border-[#333333] bg-[#242424] text-white placeholder:text-[#737373]"
    : "border-[#E4EAEE] bg-white text-[#161E2E] placeholder:text-[#94A3B8]";

  const btnCls = isDark
    ? "border-[#333333] bg-[#242424] text-[#D4D4D4] hover:border-[#4B5563] hover:text-white"
    : "border-[#E4EAEE] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1] hover:bg-white";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
          {label}
        </span>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-[10.5px] font-semibold text-[#64748B] hover:text-[#EF4444]"
          >
            Clear
          </button>
        )}
      </div>

      {value && (
        <div
          className={`relative h-20 w-full overflow-hidden rounded-lg border ${
            isDark ? "border-[#333333] bg-[#141414]" : "border-[#E4EAEE] bg-[#F1F5F9]"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt={label} className="h-full w-full object-cover" />
        </div>
      )}

      <input
        type="text"
        value={value.startsWith("data:") ? "" : value}
        placeholder={value.startsWith("data:") ? "Uploaded image (paste URL to replace)" : "/images/... or https://..."}
        onChange={(e) => onChange(e.target.value)}
        className={`h-[32px] w-full rounded-lg border px-2.5 text-[11.5px] focus:border-[#3758F9] focus:outline-none ${inputCls}`}
      />

      <div className="grid grid-cols-2 gap-1.5">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className={`inline-flex h-[30px] items-center justify-center gap-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${btnCls}`}
        >
          <Upload className="h-3 w-3" />
          <span>{uploading ? "Loading..." : "Upload Image"}</span>
        </button>

        <Popover.Root open={galleryOpen} onOpenChange={setGalleryOpen}>
          <Popover.Trigger asChild>
            <button
              type="button"
              className={`inline-flex h-[30px] items-center justify-center gap-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${btnCls}`}
            >
              <ImageIcon className="h-3 w-3" />
              <span>Gallery</span>
            </button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              data-keep-selection="true"
              side="left"
              align="start"
              sideOffset={10}
              className={`z-[120] w-[300px] max-h-[380px] overflow-y-auto rounded-xl border p-3 shadow-2xl ${
                isDark
                  ? "border-[#333333] bg-[#1D1D1D] text-white"
                  : "border-[#E4EAEE] bg-white text-[#161E2E]"
              }`}
            >
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider opacity-70">
                Built-in Media Library
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {BUILT_IN_IMAGES.map((item) => (
                  <button
                    key={item.src}
                    type="button"
                    title={item.label}
                    onClick={() => {
                      onChange(item.src);
                      setGalleryOpen(false);
                    }}
                    className={`group relative aspect-square overflow-hidden rounded-md border transition-all ${
                      value === item.src
                        ? "border-[#3758F9] ring-2 ring-[#3758F9]"
                        : isDark
                          ? "border-[#333333] hover:border-[#3758F9]"
                          : "border-[#E4EAEE] hover:border-[#3758F9]"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt={item.label}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>

      {hint && (
        <p className={`text-[10.5px] leading-snug ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
          {hint}
        </p>
      )}
    </div>
  );
}

function VideoFieldControl({
  isDark,
  label,
  value,
  hint,
  onChange,
}: {
  isDark: boolean;
  label: string;
  value: string;
  hint?: string;
  onChange: (next: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [presetsOpen, setPresetsOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  const ytId = parseYouTubeVideoId(value);
  const direct = isDirectVideoSource(value);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const src = await readVideoFileAsSource(file);
      onChange(src);
    } catch {
      // Ignore
    } finally {
      setUploading(false);
    }
  };

  const inputCls = isDark
    ? "border-[#333333] bg-[#242424] text-white placeholder:text-[#737373]"
    : "border-[#E4EAEE] bg-white text-[#161E2E] placeholder:text-[#94A3B8]";

  const btnCls = isDark
    ? "border-[#333333] bg-[#242424] text-[#D4D4D4] hover:border-[#4B5563] hover:text-white"
    : "border-[#E4EAEE] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1] hover:bg-white";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
          {label}
        </span>
        {ytId ? (
          <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#3758F9]">
            YouTube: {ytId}
          </span>
        ) : direct ? (
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-500">
            Video File
          </span>
        ) : null}
      </div>

      <input
        type="text"
        value={value.startsWith("data:") ? "" : value}
        placeholder={value.startsWith("data:") ? "Uploaded video active (paste URL to replace)" : "YouTube URL/ID or .mp4/.webm URL"}
        onChange={(e) => onChange(e.target.value)}
        className={`h-[34px] w-full rounded-lg border px-2.5 text-[11.5px] focus:border-[#3758F9] focus:outline-none ${inputCls}`}
      />

      <div className="grid grid-cols-2 gap-1.5">
        <input
          ref={fileRef}
          type="file"
          accept="video/mp4,video/webm,video/ogg,video/quicktime"
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className={`inline-flex h-[30px] items-center justify-center gap-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${btnCls}`}
        >
          <Upload className="h-3 w-3" />
          <span>{uploading ? "Loading..." : "Upload Video"}</span>
        </button>

        <Popover.Root open={presetsOpen} onOpenChange={setPresetsOpen}>
          <Popover.Trigger asChild>
            <button
              type="button"
              className={`inline-flex h-[30px] items-center justify-center gap-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${btnCls}`}
            >
              <Film className="h-3 w-3" />
              <span>Presets</span>
            </button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              data-keep-selection="true"
              side="left"
              align="start"
              sideOffset={10}
              className={`z-[120] w-[260px] rounded-xl border p-2 shadow-2xl ${
                isDark
                  ? "border-[#333333] bg-[#1D1D1D] text-white"
                  : "border-[#E4EAEE] bg-white text-[#161E2E]"
              }`}
            >
              <p className="px-2 py-1 text-[10.5px] font-bold uppercase tracking-wider opacity-70">
                Built-in Videos
              </p>
              <div className="mt-1 space-y-1">
                {BUILT_IN_VIDEOS.map((vid) => (
                  <button
                    key={vid.src}
                    type="button"
                    onClick={() => {
                      onChange(vid.src);
                      setPresetsOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[11.5px] font-medium transition-colors ${
                      value === vid.src
                        ? "bg-[#3758F9] text-white"
                        : isDark
                          ? "hover:bg-[#2A2A2A]"
                          : "hover:bg-[#F1F5F9]"
                    }`}
                  >
                    <span className="truncate">{vid.label}</span>
                  </button>
                ))}
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>

      {hint && (
        <p className={`text-[10.5px] leading-snug ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
          {hint}
        </p>
      )}
    </div>
  );
}

function PrimitiveField({
  isDark,
  field,
  value,
  onChange,
}: {
  isDark: boolean;
  field: SchemaField | SchemaItemField;
  value: unknown;
  onChange: (next: unknown) => void;
}) {
  const inputCls = isDark
    ? "border-[#333333] bg-[#242424] text-white placeholder:text-[#737373]"
    : "border-[#E4EAEE] bg-white text-[#161E2E] placeholder:text-[#94A3B8]";

  if (field.type === "image") {
    return (
      <ImageFieldControl
        isDark={isDark}
        label={field.label}
        value={typeof value === "string" ? value : ""}
        hint={"hint" in field ? field.hint : undefined}
        onChange={onChange}
      />
    );
  }

  if (field.type === "video") {
    return (
      <VideoFieldControl
        isDark={isDark}
        label={field.label}
        value={typeof value === "string" ? value : ""}
        hint={"hint" in field ? field.hint : undefined}
        onChange={onChange}
      />
    );
  }

  if (field.type === "toggle") {
    const checked = Boolean(value);
    return (
      <label className="flex cursor-pointer items-center justify-between gap-2 py-0.5">
        <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
          {field.label}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
            checked ? "bg-[#3758F9]" : isDark ? "bg-[#333333]" : "bg-[#CBD5E1]"
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
              checked ? "translate-x-[18px]" : "translate-x-[3px]"
            }`}
          />
        </button>
      </label>
    );
  }

  if (field.type === "number") {
    return (
      <div className="space-y-1">
        <label className={`block text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
          {field.label}
        </label>
        <input
          type="number"
          value={typeof value === "number" ? value : Number(value || 0)}
          onChange={(e) => onChange(Number(e.target.value || 0))}
          className={`h-[34px] w-full rounded-lg border px-2.5 text-[12px] tabular-nums focus:border-[#3758F9] focus:outline-none ${inputCls}`}
        />
      </div>
    );
  }

  if (field.type === "textarea") {
    return (
      <div className="space-y-1">
        <label className={`block text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
          {field.label}
        </label>
        <textarea
          rows={3}
          value={typeof value === "string" ? value : ""}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full resize-y rounded-lg border px-2.5 py-2 text-[12px] leading-relaxed focus:border-[#3758F9] focus:outline-none ${inputCls}`}
        />
      </div>
    );
  }

  if (field.type === "stringList") {
    const arr = Array.isArray(value) ? value.map(String) : [];
    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
            {field.label}
          </label>
          <span className="text-[10px] opacity-60">{arr.length} lines</span>
        </div>
        <textarea
          rows={4}
          value={arr.join("\n")}
          onChange={(e) =>
            onChange(
              e.target.value
                .split("\n")
                .map((l) => l.trimEnd())
                .filter((l, idx, all) => l.length > 0 || idx < all.length - 1)
            )
          }
          className={`w-full resize-y rounded-lg border px-2.5 py-2 text-[11.5px] leading-relaxed focus:border-[#3758F9] focus:outline-none ${inputCls}`}
        />
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <label className={`block text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
        {field.label}
      </label>
      <input
        type="text"
        value={typeof value === "string" ? value : ""}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`h-[34px] w-full rounded-lg border px-2.5 text-[12px] focus:border-[#3758F9] focus:outline-none ${inputCls}`}
      />
    </div>
  );
}

function ListFieldEditor({
  isDark,
  field,
  items,
  onChange,
}: {
  isDark: boolean;
  field: SchemaField;
  items: Record<string, unknown>[];
  onChange: (next: Record<string, unknown>[]) => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const itemFields = field.itemFields ?? [];

  const updateItem = (idx: number, patch: Record<string, unknown>) => {
    const next = items.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    onChange(next);
  };

  const removeItem = (idx: number) => {
    const next = items.filter((_, i) => i !== idx);
    onChange(next);
    if (openIdx === idx) setOpenIdx(null);
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    onChange(next);
    setOpenIdx(target);
  };

  const addItem = () => {
    const tpl = field.itemTemplate ? JSON.parse(JSON.stringify(field.itemTemplate)) : {};
    const next = [...items, tpl];
    onChange(next);
    setOpenIdx(next.length - 1);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
          {field.label}
        </span>
        <span
          className={`rounded px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
            isDark ? "bg-[#2A2A2A] text-[#A3A3A3]" : "bg-[#EEF2F6] text-[#64748B]"
          }`}
        >
          {items.length}
        </span>
      </div>

      <div className="space-y-1.5">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          const rawTitle = field.itemLabelKey ? item[field.itemLabelKey] : undefined;
          const itemTitle =
            typeof rawTitle === "string" && rawTitle.trim()
              ? rawTitle.trim()
              : `Item ${idx + 1}`;

          return (
            <div
              key={idx}
              className={`overflow-hidden rounded-lg border ${
                isDark ? "border-[#303030] bg-[#222222]" : "border-[#E4EAEE] bg-[#F8FAFC]"
              }`}
            >
              <div className="flex items-center justify-between gap-1 px-2.5 py-2">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <span className="shrink-0 text-[10px] font-bold opacity-55">
                    #{idx + 1}
                  </span>
                  <span className="truncate text-[11.5px] font-semibold">{itemTitle}</span>
                </button>

                <div className="flex shrink-0 items-center gap-0.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    aria-label="Move item up"
                    className="rounded p-1 opacity-70 hover:bg-black/10 hover:opacity-100 disabled:opacity-25"
                  >
                    <ChevronUp className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    aria-label="Move item down"
                    className="rounded p-1 opacity-70 hover:bg-black/10 hover:opacity-100 disabled:opacity-25"
                  >
                    <ChevronDown className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    aria-label="Delete item"
                    className="rounded p-1 text-[#EF4444]/80 hover:bg-[#EF4444]/15 hover:text-[#EF4444]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {isOpen && (
                <div
                  className={`space-y-2.5 border-t px-2.5 py-2.5 ${
                    isDark ? "border-[#303030] bg-[#1B1B1B]" : "border-[#E4EAEE] bg-white"
                  }`}
                >
                  {itemFields.map((sf) => (
                    <PrimitiveField
                      key={sf.key}
                      isDark={isDark}
                      field={sf}
                      value={item[sf.key]}
                      onChange={(nextVal) => updateItem(idx, { [sf.key]: nextVal })}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={addItem}
        className={`flex h-[32px] w-full items-center justify-center gap-1.5 rounded-lg border border-dashed text-[11.5px] font-semibold transition-colors ${
          isDark
            ? "border-[#3A3A3A] text-[#A3A3A3] hover:border-[#3758F9] hover:text-white"
            : "border-[#CBD5E1] text-[#475569] hover:border-[#3758F9] hover:text-[#3758F9]"
        }`}
      >
        <Plus className="h-3.5 w-3.5" />
        <span>{field.addItemLabel ?? "Add Item"}</span>
      </button>
    </div>
  );
}

export function SectionContentInspector({
  theme,
  instance,
  focusGroup,
  focusSignal,
  onUpdateData,
  onResetData,
  onSwitchToStyles,
}: SectionContentInspectorProps) {
  const isDark = theme === "dark";
  const entry = getSectionById(instance.sectionId);
  const schema = useMemo(() => getSectionSchema(instance.sectionId), [instance.sectionId]);
  const data = instance.data ?? {};
  const hasCustomData = Boolean(instance.data && Object.keys(instance.data).length > 0);

  const groupedFields = useMemo(() => {
    if (!schema) return [];
    return GROUP_ORDER.map((group) => ({
      group,
      label: GROUP_LABELS[group],
      fields: schema.fields.filter((f) => f.group === group),
    })).filter((g) => g.fields.length > 0);
  }, [schema]);

  const [openGroup, setOpenGroup] = useState<string>(() => {
    if (focusGroup !== "all" && groupedFields.some((g) => g.group === focusGroup)) {
      return focusGroup;
    }
    return groupedFields[0]?.group ?? "text";
  });
  const [highlightedGroup, setHighlightedGroup] = useState<string | null>(null);
  const groupRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (focusGroup !== "all" && groupedFields.some((g) => g.group === focusGroup)) {
      setOpenGroup(focusGroup);
      setHighlightedGroup(focusGroup);
      const raf = requestAnimationFrame(() => {
        groupRefs.current[focusGroup]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      const timer = window.setTimeout(() => setHighlightedGroup(null), 1100);
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }
    setOpenGroup((prev) =>
      groupedFields.length > 0 && !groupedFields.some((g) => g.group === prev)
        ? groupedFields[0].group
        : prev
    );
    return undefined;
  }, [instance.uid, focusGroup, focusSignal, groupedFields]);

  if (!entry || !schema) {
    return (
      <div className="p-4 text-[12px] opacity-70">
        No editable fields configured for this section yet.
      </div>
    );
  }

  const itemBorderCls = isDark ? "border-[#262626]" : "border-[#EEF1F4]";
  const triggerCls = isDark
    ? "text-[#E5E5E5] hover:bg-[#242424]/70"
    : "text-[#161E2E] hover:bg-[#F8FAFC]";

  return (
    <div className="flex flex-col">
      {/* Selected Section Banner */}
      <div
        className={`border-b px-4 py-3 ${
          isDark ? "border-[#262626] bg-[#222222]/60" : "border-[#EEF1F4] bg-[#F8FAFC]"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="inline-block rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#3758F9]">
              {CATEGORY_LABELS[entry.category]}
            </span>
            <h3 className="mt-1 truncate text-[13px] font-bold">{schema.title}</h3>
            <p className={`text-[11px] leading-snug ${isDark ? "text-[#9CA3AF]" : "text-[#64748B]"}`}>
              {schema.subtitle}
            </p>
          </div>
          {hasCustomData && (
            <button
              type="button"
              onClick={() => onResetData(instance.uid)}
              title="Reset section content to defaults"
              className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-semibold text-[#3758F9] hover:bg-[#3758F9]/12"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Grouped Editable Fields */}
      <Accordion
        type="single"
        collapsible
        value={openGroup}
        onValueChange={setOpenGroup}
      >
        {groupedFields.map(({ group, label, fields }) => {
          const isHighlighted = highlightedGroup === group;
          return (
            <div
              key={group}
              ref={(el) => {
                groupRefs.current[group] = el;
              }}
              className={`transition-shadow duration-300 ${
                isHighlighted ? "ring-2 ring-inset ring-[#3758F9]" : ""
              }`}
            >
              <AccordionItem value={group} className={itemBorderCls}>
                <AccordionTrigger className={triggerCls}>
                  <GroupIcon group={group} />
                  <span className="truncate">{label}</span>
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  {fields.map((field) => {
                    const currentValue =
                      data[field.key] !== undefined ? data[field.key] : field.defaultValue;

                    if (field.type === "list") {
                      const listItems = Array.isArray(currentValue)
                        ? (currentValue as Record<string, unknown>[])
                        : [];
                      return (
                        <ListFieldEditor
                          key={field.key}
                          isDark={isDark}
                          field={field}
                          items={listItems}
                          onChange={(nextItems) =>
                            onUpdateData(instance.uid, { [field.key]: nextItems })
                          }
                        />
                      );
                    }

                    return (
                      <PrimitiveField
                        key={field.key}
                        isDark={isDark}
                        field={field}
                        value={currentValue}
                        onChange={(nextVal) =>
                          onUpdateData(instance.uid, { [field.key]: nextVal })
                        }
                      />
                    );
                  })}
                </AccordionContent>
              </AccordionItem>
            </div>
          );
        })}
      </Accordion>

      {/* Footer Quick Action */}
      <div className={`border-t px-4 py-3 ${itemBorderCls}`}>
        <button
          type="button"
          onClick={onSwitchToStyles}
          className={`flex h-[32px] w-full items-center justify-center rounded-lg border text-[11.5px] font-semibold transition-colors ${
            isDark
              ? "border-[#303030] bg-[#242424] text-[#D4D4D4] hover:text-white"
              : "border-[#E4EAEE] bg-[#F8FAFC] text-[#475569] hover:text-[#161E2E]"
          }`}
        >
          Back to Site Styles
        </button>
      </div>
    </div>
  );
}
