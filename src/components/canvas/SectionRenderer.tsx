"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useDraggable } from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
  rectSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CanvasSection, DevicePreset, EditableNode, StyleThemeConfig } from "@/types/editor";
import {
  FlexBurgerIcon,
  GridDeleteIcon,
  GridDuplicateIcon,
} from "@/components/icons/ShuffleIcons";

interface SectionRendererProps {
  section: CanvasSection;
  device: DevicePreset;
  selectedNodeId: string | null;
  dragModeEnabled?: boolean;
  styleTheme: StyleThemeConfig;
  readOnly?: boolean;
  onSelectNode?: (nodeId: string) => void;
  onUpdateNodeText?: (nodeId: string, text: string) => void;
  onDuplicateNode?: (nodeId: string) => void;
  onDeleteNode?: (nodeId: string) => void;
}

function buildNodeInlineStyle(
  node?: EditableNode,
  extra?: React.CSSProperties,
  dragDelta?: { x: number; y: number } | null
): React.CSSProperties {
  const cs = node?.customStyles;
  const tx = (cs?.tx ?? 0) + (dragDelta?.x ?? 0);
  const ty = (cs?.ty ?? 0) + (dragDelta?.y ?? 0);
  return {
    ...(extra ?? {}),
    ...(cs?.fontSize ? { fontSize: cs.fontSize } : {}),
    ...(cs?.fontWeight ? { fontWeight: cs.fontWeight } : {}),
    ...(cs?.lineHeight ? { lineHeight: cs.lineHeight } : {}),
    ...(cs?.letterSpacing ? { letterSpacing: cs.letterSpacing } : {}),
    ...(cs?.textAlign ? { textAlign: cs.textAlign } : {}),
    ...(cs?.color ? { color: cs.color } : {}),
    ...(cs?.backgroundColor ? { backgroundColor: cs.backgroundColor } : {}),
    ...(cs?.display ? { display: cs.display } : {}),
    ...(cs?.width ? { width: cs.width } : {}),
    ...(cs?.height ? { height: cs.height } : {}),
    ...(cs?.padding ? { padding: cs.padding } : {}),
    ...(cs?.margin ? { margin: cs.margin } : {}),
    ...(cs?.position ? { position: cs.position } : {}),
    ...(cs?.borderRadius ? { borderRadius: cs.borderRadius } : {}),
    ...(cs?.borderWidth ? { borderWidth: cs.borderWidth, borderStyle: "solid" } : {}),
    ...(cs?.borderColor ? { borderColor: cs.borderColor } : {}),
    ...(cs?.opacity ? { opacity: Number(cs.opacity) } : {}),
    ...(cs?.boxShadow ? { boxShadow: cs.boxShadow } : {}),
    ...(cs?.zIndex ? { zIndex: Number(cs.zIndex) } : {}),
    ...(tx !== 0 || ty !== 0
      ? { transform: `translate3d(${tx}px, ${ty}px, 0)`, position: cs?.position ?? "relative" }
      : {}),
    ...(node?.hidden ? { display: "none" } : {}),
  };
}

interface DraggableNodeProps {
  id: string;
  disabled: boolean;
  className?: string;
  children: (dragTransform: { x: number; y: number } | null) => React.ReactNode;
}

function DraggableNode({ id, disabled, className, children }: DraggableNodeProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    disabled,
  });

  return (
    <div
      ref={setNodeRef}
      {...(disabled ? {} : { ...attributes, ...listeners })}
      className={`${className ?? ""} ${disabled ? "" : "cursor-grab active:cursor-grabbing"} ${
        isDragging ? "z-30 opacity-85" : ""
      }`}
    >
      {children(transform ? { x: transform.x, y: transform.y } : null)}
    </div>
  );
}

interface SortableInnerItemProps {
  id: string;
  enabled: boolean;
  className?: string;
  children: React.ReactNode;
}

function SortableInnerItem({ id, enabled, className, children }: SortableInnerItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !enabled,
  });

  const style: React.CSSProperties = enabled
    ? {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }
    : {};

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(enabled ? { ...attributes, ...listeners } : {})}
      className={`${className ?? ""} ${
        enabled ? "cursor-grab active:cursor-grabbing" : ""
      }`}
    >
      {children}
    </div>
  );
}

export function SectionRenderer({
  section,
  device,
  selectedNodeId,
  dragModeEnabled = false,
  styleTheme,
  readOnly = false,
  onSelectNode,
  onUpdateNodeText,
  onDuplicateNode,
  onDeleteNode,
}: SectionRendererProps) {
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);

  const isDarkVariant = section.variant === "dark" || section.variant === "dark-wave";
  const isGrayVariant = section.variant === "gray" || section.variant === "gray-wave";
  const isMobile = device === "mobile";
  const isTablet = device === "tablet";
  const compact = isMobile || isTablet;

  const variantMatch = section.componentId.match(/_0(\d)/);
  const styleVariant = variantMatch ? Number(variantMatch[1]) : 1;

  const sectionBgStyle: React.CSSProperties = {
    backgroundColor: isDarkVariant
      ? "#2A3342"
      : isGrayVariant
        ? "#F7F8F9"
        : styleTheme.backgroundHex || "#FFFFFF",
    color: isDarkVariant ? "#FFFFFF" : styleTheme.textHex || "#2A3342",
    fontFamily:
      styleTheme.bodyFont === "Poppins"
        ? "var(--font-poppins), sans-serif"
        : `${styleTheme.bodyFont}, sans-serif`,
    ...(section.pattern
      ? {
          backgroundImage: isDarkVariant
            ? "url('/flex-ui-assets/elements/pattern-dark2.svg')"
            : "url('/flex-ui-assets/elements/pattern-white.svg')",
          backgroundPosition: "center",
        }
      : {}),
  };

  const accentBgStyle: React.CSSProperties = {
    backgroundColor: styleTheme.accentHex,
    borderRadius: styleTheme.buttonRadius,
  };

  // Auto-shown Duplicate & Delete floating toolbar when element is clicked/selected
  const renderBadgeIcon = (nodeId: string) => {
    if (readOnly || selectedNodeId !== nodeId || editingNodeId === nodeId) return null;
    return (
      <div
        role="toolbar"
        aria-label="Element actions"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className="pointer-events-auto absolute -top-9 left-0 z-40 flex items-center gap-1 rounded-lg border border-[#E4EAEE] bg-white px-1.5 py-1 text-[#161E2E] shadow-lg animate-dropdown-in"
      >
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-[#22C55E]">
          <Image src="/assets/editor/cog.svg" alt="" width={11} height={11} unoptimized />
        </span>
        <button
          type="button"
          onClick={() => onDuplicateNode?.(nodeId)}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11.5px] font-medium text-[#161E2E] transition-colors hover:bg-[#F4F5F7]"
        >
          <GridDuplicateIcon width={12} height={12} className="text-[#536387]" />
          <span>Duplicate</span>
        </button>
        <button
          type="button"
          onClick={() => onDeleteNode?.(nodeId)}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11.5px] font-medium text-[#DF3C4B] transition-colors hover:bg-[#DF3C4B]/10"
        >
          <GridDeleteIcon width={12} height={12} />
          <span>Delete</span>
        </button>
      </div>
    );
  };

  const selectableProps = (nodeId: string, baseClasses: string, canInlineEdit = true) => {
    if (readOnly) {
      return { className: baseClasses };
    }
    const isEditing = editingNodeId === nodeId;
    return {
      contentEditable: canInlineEdit && isEditing,
      suppressContentEditableWarning: true,
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onSelectNode?.(nodeId);
      },
      onDoubleClick: (e: React.MouseEvent) => {
        if (!canInlineEdit) return;
        e.preventDefault();
        e.stopPropagation();
        onSelectNode?.(nodeId);
        setEditingNodeId(nodeId);
      },
      onBlur: (e: React.FocusEvent<HTMLElement>) => {
        if (isEditing) {
          onUpdateNodeText?.(nodeId, e.currentTarget.textContent ?? "");
          setEditingNodeId(null);
        }
      },
      onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
        if (isEditing && e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          e.currentTarget.blur();
        }
      },
      className: `${baseClasses} canvas-selectable ${
        isEditing ? "cursor-text outline-2 outline-[#3758F9]" : "cursor-grab active:cursor-grabbing"
      } ${selectedNodeId === nodeId ? "canvas-selected" : ""}`,
    };
  };

  const n = section.nodes;
  const navOrder = section.groupOrders?.navLinks ?? ["nav1", "nav2", "nav3", "nav4"];
  const heroBtnOrder = section.groupOrders?.heroButtons ?? ["ctaPrimary", "ctaSecondary"];
  const featureOrder = section.groupOrders?.featureCards ?? ["card1", "card2", "card3"];
  const stepOrder = section.groupOrders?.stepCards ?? ["step1", "step2", "step3"];
  const pricingOrder = section.groupOrders?.pricingCards ?? ["tier1", "tier2", "tier3"];

  if (section.templateKey === "flex-header-hero" || section.templateKey === "flex-header-dark") {
    const h1SizeClass =
      styleTheme.headingScale === "display"
        ? compact
          ? "text-[40px]"
          : "text-[68px]"
        : styleTheme.headingScale === "compact"
          ? compact
            ? "text-[32px]"
            : "text-[48px]"
          : compact
            ? "text-[36px]"
            : "text-[60px]";

    const isCenteredHero = styleVariant === 3;
    const hasVideoPlay = styleVariant === 2;
    const hasChecklist = styleVariant === 4;

    return (
      <section className="flex-canvas relative overflow-hidden" style={sectionBgStyle}>
        {/* Top Flex Navbar */}
        <nav className={`flex items-center justify-between ${compact ? "px-6 py-5" : "px-8 py-6"}`}>
          <div className="flex w-full items-center justify-between">
            <div className={compact ? "" : "w-1/3"}>
              <Image
                src="/flex-ui-assets/logos/flex-ui-green-light.svg"
                alt="Flex"
                width={95}
                height={32}
                unoptimized
                className={`h-8 w-auto ${isDarkVariant ? "brightness-200" : ""}`}
              />
            </div>

            {!compact && (
              <div className="w-1/3">
                <SortableContext
                  items={navOrder.map((k) => `${section.uid}::navLinks::${k}`)}
                  strategy={horizontalListSortingStrategy}
                >
                  <ul className="flex items-center justify-center gap-10 text-[16px]">
                    {navOrder.map((key) => {
                      const node = n[key];
                      if (!node || node.hidden) return null;
                      return (
                        <li key={key}>
                          <SortableInnerItem
                            id={`${section.uid}::navLinks::${key}`}
                            enabled={!readOnly && editingNodeId !== key}
                          >
                            <span
                              {...selectableProps(
                                key,
                                `inline-block px-1 font-medium transition-colors ${
                                  isDarkVariant
                                    ? "text-coolGray-300 hover:text-white"
                                    : "text-coolGray-500 hover:text-coolGray-900"
                                }`
                              )}
                              style={buildNodeInlineStyle(node)}
                            >
                              {renderBadgeIcon(key)}
                              {node.text}
                            </span>
                          </SortableInnerItem>
                        </li>
                      );
                    })}
                  </ul>
                </SortableContext>
              </div>
            )}

            {!compact ? (
              <div className="flex w-1/3 items-center justify-end gap-2 text-[15px]">
                {n.login && !n.login.hidden && (
                  <DraggableNode
                    id={`dragnode::${section.uid}::login`}
                    disabled={readOnly || editingNodeId === "login"}
                  >
                    {(dt) => (
                      <span
                        {...selectableProps(
                          "login",
                          `inline-block py-2 px-4 leading-5 font-medium rounded-md ${
                            isDarkVariant ? "text-coolGray-200" : "text-coolGray-500 hover:text-coolGray-900"
                          }`
                        )}
                        style={buildNodeInlineStyle(n.login, undefined, dt)}
                      >
                        {renderBadgeIcon("login")}
                        {n.login.text}
                      </span>
                    )}
                  </DraggableNode>
                )}
                {n.signup && !n.signup.hidden && (
                  <DraggableNode
                    id={`dragnode::${section.uid}::signup`}
                    disabled={readOnly || editingNodeId === "signup"}
                  >
                    {(dt) => (
                      <span
                        {...selectableProps(
                          "signup",
                          "inline-block py-2.5 px-5 text-[14px] leading-5 text-white font-medium shadow-sm"
                        )}
                        style={buildNodeInlineStyle(n.signup, accentBgStyle, dt)}
                      >
                        {renderBadgeIcon("signup")}
                        {n.signup.text}
                      </span>
                    )}
                  </DraggableNode>
                )}
              </div>
            ) : (
              <button type="button" aria-label="Toggle mobile navigation" className="p-0.5">
                <FlexBurgerIcon />
              </button>
            )}
          </div>
        </nav>

        {/* Hero Body */}
        <div className={compact ? "px-6 pb-16 pt-8" : "px-8 pb-24 pt-20"}>
          <div
            className={`mx-auto grid items-center ${
              isCenteredHero || compact ? "grid-cols-1 gap-10" : "grid-cols-12 gap-12"
            }`}
            style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}
          >
            {/* Copy Column */}
            <div className={isCenteredHero ? "mx-auto max-w-[780px] text-center" : compact ? "" : "col-span-6 pr-6"}>
              {n.badge && !n.badge.hidden && (
                <DraggableNode
                  id={`dragnode::${section.uid}::badge`}
                  disabled={readOnly || editingNodeId === "badge"}
                  className="mb-4"
                >
                  {(dt) => (
                    <span
                      {...selectableProps(
                        "badge",
                        "inline-block py-0.5 px-3 text-[12px] leading-5 text-white font-medium uppercase rounded-full shadow-sm"
                      )}
                      style={buildNodeInlineStyle(n.badge, { backgroundColor: styleTheme.accentHex }, dt)}
                    >
                      {renderBadgeIcon("badge")}
                      {n.badge.text}
                    </span>
                  )}
                </DraggableNode>
              )}

              {n.heading && !n.heading.hidden && (
                <DraggableNode
                  id={`dragnode::${section.uid}::heading`}
                  disabled={readOnly || editingNodeId === "heading"}
                >
                  {(dt) => (
                    <h1
                      {...selectableProps(
                        "heading",
                        `mb-6 font-bold leading-[1.18] tracking-[-0.025em] ${h1SizeClass}`
                      )}
                      style={buildNodeInlineStyle(
                        n.heading,
                        {
                          fontFamily:
                            styleTheme.headingFont === "Poppins"
                              ? "var(--font-poppins), sans-serif"
                              : `${styleTheme.headingFont}, sans-serif`,
                        },
                        dt
                      )}
                    >
                      {renderBadgeIcon("heading")}
                      {n.heading.text}
                    </h1>
                  )}
                </DraggableNode>
              )}

              {n.subtitle && !n.subtitle.hidden && (
                <DraggableNode
                  id={`dragnode::${section.uid}::subtitle`}
                  disabled={readOnly || editingNodeId === "subtitle"}
                >
                  {(dt) => (
                    <p
                      {...selectableProps(
                        "subtitle",
                        `mb-8 text-[20px] leading-[1.6] font-medium ${
                          isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"
                        }`
                      )}
                      style={buildNodeInlineStyle(n.subtitle, undefined, dt)}
                    >
                      {renderBadgeIcon("subtitle")}
                      {n.subtitle.text}
                    </p>
                  )}
                </DraggableNode>
              )}

              {/* Sortable Hero CTA Buttons */}
              <SortableContext
                items={heroBtnOrder.map((k) => `${section.uid}::heroButtons::${k}`)}
                strategy={horizontalListSortingStrategy}
              >
                <div
                  className={`flex flex-wrap items-center gap-4 ${
                    isCenteredHero ? "justify-center" : ""
                  } ${isMobile ? "flex-col items-stretch" : ""}`}
                >
                  {heroBtnOrder.map((btnKey) => {
                    const node = n[btnKey];
                    if (!node || node.hidden) return null;
                    const isPrimary = btnKey === "ctaPrimary";
                    return (
                      <SortableInnerItem
                        key={btnKey}
                        id={`${section.uid}::heroButtons::${btnKey}`}
                        enabled={!readOnly && editingNodeId !== btnKey}
                      >
                        <span
                          {...selectableProps(
                            btnKey,
                            isPrimary
                              ? "inline-flex items-center justify-center py-4 px-7 text-[18px] leading-5 text-white font-medium shadow-sm transition-colors"
                              : `inline-flex items-center justify-center py-4 px-7 text-[18px] leading-5 font-medium border shadow-sm transition-colors ${
                                  isDarkVariant
                                    ? "border-coolGray-600 bg-coolGray-800 text-white"
                                    : "border-coolGray-200 bg-white text-coolGray-800 hover:bg-coolGray-100"
                                }`
                          )}
                          style={buildNodeInlineStyle(
                            node,
                            isPrimary ? accentBgStyle : { borderRadius: styleTheme.buttonRadius }
                          )}
                        >
                          {renderBadgeIcon(btnKey)}
                          {node.text}
                        </span>
                      </SortableInnerItem>
                    );
                  })}
                </div>
              </SortableContext>

              {hasChecklist && (
                <div className="mt-6 flex flex-wrap items-center gap-5 text-[14px] font-medium text-coolGray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#22C55E] text-[10px] text-white">&#10003;</span>
                    No credit card required
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#22C55E] text-[10px] text-white">&#10003;</span>
                    14-day free trial
                  </span>
                </div>
              )}
            </div>

            {/* Right / Bottom Media Column */}
            {n.heroImage && !n.heroImage.hidden && (
              <div className={isCenteredHero ? "mx-auto w-full max-w-[820px] pt-4" : compact ? "pt-4" : "col-span-6"}>
                <div className={`relative mx-auto ${isCenteredHero ? "max-w-[820px]" : "max-w-[554px]"}`}>
                  <Image
                    src="/flex-ui-assets/elements/circle3-yellow.svg"
                    alt=""
                    width={129}
                    height={129}
                    unoptimized
                    className="pointer-events-none absolute -left-10 -top-10 z-10 h-[129px] w-[129px]"
                  />
                  <Image
                    src="/flex-ui-assets/elements/dots3-blue.svg"
                    alt=""
                    width={149}
                    height={91}
                    unoptimized
                    className="pointer-events-none absolute -bottom-10 -right-8 z-10 h-[91px] w-[149px]"
                  />
                  <DraggableNode
                    id={`dragnode::${section.uid}::heroImage`}
                    disabled={readOnly}
                  >
                    {(dt) => (
                      <div
                        {...selectableProps(
                          "heroImage",
                          "relative z-[5] overflow-hidden rounded-[24px] shadow-md",
                          false
                        )}
                        style={buildNodeInlineStyle(n.heroImage, undefined, dt)}
                      >
                        {renderBadgeIcon("heroImage")}
                        <Image
                          src={n.heroImage?.src || "/flex-ui-assets/images/headers/header.jpg"}
                          alt={n.heroImage?.text || "Flex workspace"}
                          width={554}
                          height={464}
                          priority
                          className="h-auto w-full object-cover"
                        />
                        {hasVideoPlay && (
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/15">
                            <span
                              className="flex h-16 w-16 items-center justify-center rounded-full text-white shadow-xl"
                              style={{ backgroundColor: styleTheme.accentHex }}
                            >
                              &#9654;
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </DraggableNode>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-navigation") {
    const isRightAligned = styleVariant === 2;
    const isCenteredLogo = styleVariant === 3;
    const isOutlinedAccent = styleVariant === 4;

    return (
      <section
        className={`flex-canvas border-b px-8 py-6 ${
          isOutlinedAccent ? "border-b-2 border-[#22C55E]/30" : "border-coolGray-100"
        }`}
        style={sectionBgStyle}
      >
        <div
          className="mx-auto flex items-center justify-between gap-6"
          style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}
        >
          {isCenteredLogo && !compact && (
            <SortableContext
              items={navOrder.map((k) => `${section.uid}::navLinks::${k}`)}
              strategy={horizontalListSortingStrategy}
            >
              <div className="flex items-center gap-8 text-[15px]">
                {navOrder.map((k) =>
                  n[k] && !n[k].hidden ? (
                    <SortableInnerItem
                      key={k}
                      id={`${section.uid}::navLinks::${k}`}
                      enabled={!readOnly && editingNodeId !== k}
                    >
                      <span
                        {...selectableProps(k, "text-coolGray-500 font-medium")}
                        style={buildNodeInlineStyle(n[k])}
                      >
                        {renderBadgeIcon(k)}
                        {n[k].text}
                      </span>
                    </SortableInnerItem>
                  ) : null
                )}
              </div>
            </SortableContext>
          )}

          <Image
            src="/flex-ui-assets/logos/flex-ui-green-light.svg"
            alt="Flex"
            width={95}
            height={32}
            unoptimized
            className={isDarkVariant ? "brightness-200" : ""}
          />

          {!isCenteredLogo && !compact && (
            <div className={`flex items-center gap-10 ${isRightAligned ? "ml-auto" : ""}`}>
              <SortableContext
                items={navOrder.map((k) => `${section.uid}::navLinks::${k}`)}
                strategy={horizontalListSortingStrategy}
              >
                <div className="flex items-center gap-10 text-[16px]">
                  {navOrder.map((k) =>
                    n[k] && !n[k].hidden ? (
                      <SortableInnerItem
                        key={k}
                        id={`${section.uid}::navLinks::${k}`}
                        enabled={!readOnly && editingNodeId !== k}
                      >
                        <span
                          {...selectableProps(k, "text-coolGray-500 font-medium")}
                          style={buildNodeInlineStyle(n[k])}
                        >
                          {renderBadgeIcon(k)}
                          {n[k].text}
                        </span>
                      </SortableInnerItem>
                    ) : null
                  )}
                </div>
              </SortableContext>
            </div>
          )}

          {n.cta && !n.cta.hidden && (
            <DraggableNode
              id={`dragnode::${section.uid}::cta`}
              disabled={readOnly || editingNodeId === "cta"}
            >
              {(dt) => (
                <span
                  {...selectableProps(
                    "cta",
                    isOutlinedAccent
                      ? "inline-block py-2.5 px-5 text-[14px] font-semibold border-2 rounded-full"
                      : "inline-block py-2.5 px-5 text-[14px] text-white font-medium"
                  )}
                  style={buildNodeInlineStyle(
                    n.cta,
                    isOutlinedAccent
                      ? { borderColor: styleTheme.accentHex, color: styleTheme.accentHex }
                      : accentBgStyle,
                    dt
                  )}
                >
                  {renderBadgeIcon("cta")}
                  {n.cta.text}
                </span>
              )}
            </DraggableNode>
          )}
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-features-grid") {
    const cardMap: Record<string, { t: string; d: string; num: string }> = {
      card1: { t: "f1Title", d: "f1Desc", num: "01" },
      card2: { t: "f2Title", d: "f2Desc", num: "02" },
      card3: { t: "f3Title", d: "f3Desc", num: "03" },
    };

    const isLeftHeader = styleVariant === 2;
    const isSplitRows = styleVariant === 3;
    const isTopBordered = styleVariant === 4;

    return (
      <section className="flex-canvas px-8 py-20" style={sectionBgStyle}>
        <div className="mx-auto" style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}>
          <div className={`mb-16 max-w-[740px] ${isLeftHeader || isSplitRows ? "text-left" : "mx-auto text-center"}`}>
            {n.badge && !n.badge.hidden && (
              <DraggableNode
                id={`dragnode::${section.uid}::badge`}
                disabled={readOnly || editingNodeId === "badge"}
              >
                {(dt) => (
                  <span
                    {...selectableProps("badge", "inline-block py-0.5 px-3 mb-4 text-[12px] font-semibold uppercase rounded-full")}
                    style={buildNodeInlineStyle(
                      n.badge,
                      {
                        backgroundColor: styleTheme.accentTintHex,
                        color: styleTheme.accentHex,
                      },
                      dt
                    )}
                  >
                    {renderBadgeIcon("badge")}
                    {n.badge.text}
                  </span>
                )}
              </DraggableNode>
            )}
            {n.heading && !n.heading.hidden && (
              <DraggableNode
                id={`dragnode::${section.uid}::heading`}
                disabled={readOnly || editingNodeId === "heading"}
              >
                {(dt) => (
                  <h2
                    {...selectableProps("heading", "mb-4 text-[42px] font-bold leading-tight tracking-tight")}
                    style={buildNodeInlineStyle(n.heading, undefined, dt)}
                  >
                    {renderBadgeIcon("heading")}
                    {n.heading.text}
                  </h2>
                )}
              </DraggableNode>
            )}
            {n.subtitle && !n.subtitle.hidden && (
              <DraggableNode
                id={`dragnode::${section.uid}::subtitle`}
                disabled={readOnly || editingNodeId === "subtitle"}
              >
                {(dt) => (
                  <p
                    {...selectableProps(
                      "subtitle",
                      `text-[19px] font-medium ${isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"}`
                    )}
                    style={buildNodeInlineStyle(n.subtitle, undefined, dt)}
                  >
                    {renderBadgeIcon("subtitle")}
                    {n.subtitle.text}
                  </p>
                )}
              </DraggableNode>
            )}
          </div>
          <SortableContext
            items={featureOrder.map((cid) => `${section.uid}::featureCards::${cid}`)}
            strategy={rectSortingStrategy}
          >
            <div className={`grid gap-8 ${isSplitRows || compact ? "grid-cols-1" : "grid-cols-3"}`}>
              {featureOrder.map((cid) => {
                const card = cardMap[cid];
                if (!card) return null;
                return (
                  <SortableInnerItem
                    key={cid}
                    id={`${section.uid}::featureCards::${cid}`}
                    enabled={!readOnly && editingNodeId !== card.t && editingNodeId !== card.d}
                    className={`rounded-2xl border p-8 ${
                      isSplitRows ? "flex items-start gap-6" : ""
                    } ${
                      isTopBordered ? "border-t-4 border-t-[#22C55E]" : ""
                    } ${
                      isDarkVariant
                        ? "border-coolGray-700 bg-coolGray-800/60"
                        : "border-coolGray-100 bg-white shadow-sm"
                    }`}
                  >
                    <div
                      className={`inline-flex h-14 w-14 shrink-0 items-center justify-center text-[18px] font-bold ${
                        isLeftHeader ? "rounded-full border-2 bg-transparent" : "rounded-xl text-white"
                      } ${isSplitRows ? "" : "mb-5"}`}
                      style={
                        isLeftHeader
                          ? { borderColor: styleTheme.accentHex, color: styleTheme.accentHex }
                          : accentBgStyle
                      }
                    >
                      {card.num}
                    </div>
                    <div>
                      {n[card.t] && !n[card.t].hidden && (
                        <h3
                          {...selectableProps(card.t, "mb-3 text-[22px] font-bold")}
                          style={buildNodeInlineStyle(n[card.t])}
                        >
                          {renderBadgeIcon(card.t)}
                          {n[card.t].text}
                        </h3>
                      )}
                      {n[card.d] && !n[card.d].hidden && (
                        <p
                          {...selectableProps(
                            card.d,
                            `text-[16px] leading-relaxed ${
                              isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"
                            }`
                          )}
                          style={buildNodeInlineStyle(n[card.d])}
                        >
                          {renderBadgeIcon(card.d)}
                          {n[card.d].text}
                        </p>
                      )}
                    </div>
                  </SortableInnerItem>
                );
              })}
            </div>
          </SortableContext>
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-how-it-works") {
    const stepMap: Record<string, { t: string; d: string; num: number }> = {
      step1: { t: "s1", d: "s1Desc", num: 1 },
      step2: { t: "s2", d: "s2Desc", num: 2 },
      step3: { t: "s3", d: "s3Desc", num: 3 },
    };

    return (
      <section className="flex-canvas px-8 py-20" style={sectionBgStyle}>
        <div className="mx-auto" style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}>
          <div className="mb-14 max-w-[680px]">
            {n.badge && !n.badge.hidden && (
              <span
                {...selectableProps("badge", "inline-block py-0.5 px-3 mb-4 text-[12px] font-semibold uppercase rounded-full")}
                style={buildNodeInlineStyle(n.badge, {
                  backgroundColor: styleTheme.accentTintHex,
                  color: styleTheme.accentHex,
                })}
              >
                {renderBadgeIcon("badge")}
                {n.badge.text}
              </span>
            )}
            {n.heading && !n.heading.hidden && (
              <h2
                {...selectableProps("heading", "text-[42px] font-bold leading-tight tracking-tight")}
                style={buildNodeInlineStyle(n.heading)}
              >
                {renderBadgeIcon("heading")}
                {n.heading.text}
              </h2>
            )}
          </div>
          <SortableContext
            items={stepOrder.map((sid) => `${section.uid}::stepCards::${sid}`)}
            strategy={rectSortingStrategy}
          >
            <div className={`grid gap-8 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
              {stepOrder.map((sid) => {
                const st = stepMap[sid];
                if (!st) return null;
                return (
                  <SortableInnerItem
                    key={sid}
                    id={`${section.uid}::stepCards::${sid}`}
                    enabled={dragModeEnabled && !readOnly}
                    className="space-y-4 p-2"
                  >
                    <div
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full text-[16px] font-bold text-white"
                      style={{ backgroundColor: styleTheme.accentHex }}
                    >
                      {st.num}
                    </div>
                    {n[st.t] && !n[st.t].hidden && (
                      <h3
                        {...selectableProps(st.t, "text-[22px] font-bold")}
                        style={buildNodeInlineStyle(n[st.t])}
                      >
                        {renderBadgeIcon(st.t)}
                        {n[st.t].text}
                      </h3>
                    )}
                    {n[st.d] && !n[st.d].hidden && (
                      <p
                        {...selectableProps(
                          st.d,
                          `text-[16px] ${isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"}`
                        )}
                        style={buildNodeInlineStyle(n[st.d])}
                      >
                        {renderBadgeIcon(st.d)}
                        {n[st.d].text}
                      </p>
                    )}
                  </SortableInnerItem>
                );
              })}
            </div>
          </SortableContext>
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-pricing") {
    const tierMap: Record<string, { name: string; price: string; desc: string; btn: string; featured: boolean }> = {
      tier1: { name: "p1Name", price: "p1Price", desc: "p1Desc", btn: "p1Btn", featured: false },
      tier2: { name: "p2Name", price: "p2Price", desc: "p2Desc", btn: "p2Btn", featured: true },
      tier3: { name: "p3Name", price: "p3Price", desc: "p3Desc", btn: "p3Btn", featured: false },
    };

    return (
      <section className="flex-canvas px-8 py-20" style={sectionBgStyle}>
        <div className="mx-auto" style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}>
          <div className="mb-14 text-center">
            {n.badge && !n.badge.hidden && (
              <span
                {...selectableProps("badge", "inline-block py-0.5 px-3 mb-4 text-[12px] font-semibold uppercase rounded-full")}
                style={buildNodeInlineStyle(n.badge, {
                  backgroundColor: styleTheme.accentTintHex,
                  color: styleTheme.accentHex,
                })}
              >
                {renderBadgeIcon("badge")}
                {n.badge.text}
              </span>
            )}
            {n.heading && !n.heading.hidden && (
              <h2
                {...selectableProps("heading", "mb-4 text-[44px] font-bold tracking-tight")}
                style={buildNodeInlineStyle(n.heading)}
              >
                {renderBadgeIcon("heading")}
                {n.heading.text}
              </h2>
            )}
            {n.subtitle && !n.subtitle.hidden && (
              <p
                {...selectableProps(
                  "subtitle",
                  `text-[19px] ${isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"}`
                )}
                style={buildNodeInlineStyle(n.subtitle)}
              >
                {renderBadgeIcon("subtitle")}
                {n.subtitle.text}
              </p>
            )}
          </div>
          <SortableContext
            items={pricingOrder.map((tid) => `${section.uid}::pricingCards::${tid}`)}
            strategy={rectSortingStrategy}
          >
            <div className={`grid gap-8 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
              {pricingOrder.map((tid) => {
                const tier = tierMap[tid];
                if (!tier) return null;
                return (
                  <SortableInnerItem
                    key={tid}
                    id={`${section.uid}::pricingCards::${tid}`}
                    enabled={dragModeEnabled && !readOnly}
                    className={`rounded-2xl border p-8 ${
                      tier.featured
                        ? "border-green-500 ring-2 ring-green-500/20"
                        : isDarkVariant
                          ? "border-coolGray-700 bg-coolGray-800/60"
                          : "border-coolGray-100 bg-white shadow-sm"
                    }`}
                  >
                    {n[tier.name] && !n[tier.name].hidden && (
                      <p
                        {...selectableProps(tier.name, "mb-3 text-[16px] font-semibold")}
                        style={buildNodeInlineStyle(n[tier.name], { color: styleTheme.accentHex })}
                      >
                        {renderBadgeIcon(tier.name)}
                        {n[tier.name].text}
                      </p>
                    )}
                    {n[tier.price] && !n[tier.price].hidden && (
                      <div className="mb-3 flex items-baseline gap-1">
                        <span
                          {...selectableProps(tier.price, "text-[48px] font-bold tracking-tight")}
                          style={buildNodeInlineStyle(n[tier.price])}
                        >
                          {renderBadgeIcon(tier.price)}
                          {n[tier.price].text}
                        </span>
                        <span className="text-[16px] opacity-60">/mth</span>
                      </div>
                    )}
                    {n[tier.desc] && !n[tier.desc].hidden && (
                      <p
                        {...selectableProps(
                          tier.desc,
                          `mb-7 text-[15px] ${isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"}`
                        )}
                        style={buildNodeInlineStyle(n[tier.desc])}
                      >
                        {renderBadgeIcon(tier.desc)}
                        {n[tier.desc].text}
                      </p>
                    )}
                    {n[tier.btn] && !n[tier.btn].hidden && (
                      <div
                        {...selectableProps(
                          tier.btn,
                          "w-full py-3.5 text-center text-[15px] font-medium text-white"
                        )}
                        style={buildNodeInlineStyle(n[tier.btn], accentBgStyle)}
                      >
                        {renderBadgeIcon(tier.btn)}
                        {n[tier.btn].text}
                      </div>
                    )}
                  </SortableInnerItem>
                );
              })}
            </div>
          </SortableContext>
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-testimonials") {
    return (
      <section className="flex-canvas px-8 py-20 text-center" style={sectionBgStyle}>
        <div className="mx-auto max-w-[840px]">
          {n.badge && !n.badge.hidden && (
            <span
              {...selectableProps("badge", "inline-block py-0.5 px-3 mb-5 text-[12px] font-semibold uppercase rounded-full")}
              style={buildNodeInlineStyle(n.badge, {
                backgroundColor: styleTheme.accentTintHex,
                color: styleTheme.accentHex,
              })}
            >
              {renderBadgeIcon("badge")}
              {n.badge.text}
            </span>
          )}
          {n.quote && !n.quote.hidden && (
            <h2
              {...selectableProps("quote", "mb-6 text-[34px] font-semibold leading-snug")}
              style={buildNodeInlineStyle(n.quote)}
            >
              {renderBadgeIcon("quote")}
              {n.quote.text}
            </h2>
          )}
          {n.author && !n.author.hidden && (
            <p
              {...selectableProps("author", "text-[17px] font-medium text-coolGray-500")}
              style={buildNodeInlineStyle(n.author)}
            >
              {renderBadgeIcon("author")}
              {n.author.text}
            </p>
          )}
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-cta") {
    return (
      <section className="flex-canvas px-8 py-20 text-center" style={sectionBgStyle}>
        <div className="mx-auto max-w-[780px]">
          {n.heading && !n.heading.hidden && (
            <h2
              {...selectableProps("heading", "mb-4 text-[40px] font-bold tracking-tight")}
              style={buildNodeInlineStyle(n.heading)}
            >
              {renderBadgeIcon("heading")}
              {n.heading.text}
            </h2>
          )}
          {n.subtitle && !n.subtitle.hidden && (
            <p
              {...selectableProps("subtitle", "mb-8 text-[18px] text-coolGray-400")}
              style={buildNodeInlineStyle(n.subtitle)}
            >
              {renderBadgeIcon("subtitle")}
              {n.subtitle.text}
            </p>
          )}
          {n.ctaPrimary && !n.ctaPrimary.hidden && (
            <span
              {...selectableProps("ctaPrimary", "inline-block px-8 py-4 text-[17px] font-medium text-white")}
              style={buildNodeInlineStyle(n.ctaPrimary, accentBgStyle)}
            >
              {renderBadgeIcon("ctaPrimary")}
              {n.ctaPrimary.text}
            </span>
          )}
        </div>
      </section>
    );
  }

  return (
    <footer className="flex-canvas border-t border-coolGray-100 px-8 py-12" style={sectionBgStyle}>
      <div
        className="mx-auto flex flex-col items-center justify-between gap-4 sm:flex-row"
        style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}
      >
        <Image
          src="/flex-ui-assets/logos/flex-ui-green-light.svg"
          alt="Flex"
          width={95}
          height={32}
          unoptimized
          className={isDarkVariant ? "brightness-200" : ""}
        />
        {n.copyright && !n.copyright.hidden && (
          <p
            {...selectableProps("copyright", "text-[15px] text-coolGray-400")}
            style={buildNodeInlineStyle(n.copyright)}
          >
            {renderBadgeIcon("copyright")}
            {n.copyright.text}
          </p>
        )}
      </div>
    </footer>
  );
}
