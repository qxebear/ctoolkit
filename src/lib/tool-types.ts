import type { ComponentType } from "react";

export type ToolFaq = {
  question: string;
  answer: string;
};

export type ToolMeta = {
  /** URL-safe id, unique across the whole registry. Used in the /tools/:section/:tool route. */
  id: string;
  /** Short name shown in nav, search results, recent list, command palette. */
  name: string;
  /** One-line description shown in cards / search results. */
  shortDescription: string;
  /** Longer description shown at the top of the tool page. */
  longDescription: string;
  /** Material Symbols icon name (outlined style). */
  icon: string;
  /** Extra search keywords that don't appear in the name/description. */
  keywords?: string[];
  /** Step-by-step usage instructions shown on the tool page. */
  howToUse: string[];
  /** Bullet list of feature highlights shown on the tool page. */
  features: string[];
  /** Collapsible FAQ entries shown on the tool page. */
  faqs: ToolFaq[];
  /** Lazy-loaded component that renders the actual tool UI. */
  Component: ComponentType;
};

export type ToolSection = {
  id: string;
  name: string;
  description: string;
  icon: string;
  tools: ToolMeta[];
};
