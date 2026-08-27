import type * as React from "react";

export interface TocItem {
  title?: React.ReactNode;
  url: string;
  depth: number;
}
