"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { PanelLeftIcon, SearchIcon } from "lucide-react";
import * as React from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@project-docs-foundry/ui/components/avatar";
import { Button } from "@project-docs-foundry/ui/components/button";
import { Input } from "@project-docs-foundry/ui/components/input";
import { ScrollArea } from "@project-docs-foundry/ui/components/scroll-area";
import { Separator } from "@project-docs-foundry/ui/components/separator";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetPopup,
  SheetTitle,
} from "@project-docs-foundry/ui/components/sheet";
import { Skeleton } from "@project-docs-foundry/ui/components/skeleton";
import {
  Tooltip,
  TooltipPopup,
  TooltipTrigger,
} from "@project-docs-foundry/ui/components/tooltip";
import { useIsMobile } from "@project-docs-foundry/ui/hooks/use-mobile";
import { cn } from "@project-docs-foundry/ui/lib/utils";

const SIDEBAR_STORAGE_NAME = "sidebar_state";
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

type SidebarSize =
  | "2xl"
  | "compact"
  | "default"
  | "lg"
  | "md"
  | "sm"
  | "xl"
  | "xs";

type SidebarDensity = "default" | "dense";

const sidebarSizeWidth: Record<SidebarSize, string> = {
  "2xl": "24rem",
  compact: "14rem",
  default: SIDEBAR_WIDTH,
  lg: "18rem",
  md: SIDEBAR_WIDTH,
  sm: "14rem",
  xl: "20rem",
  xs: "12rem",
};

const sidebarToneClassName = cn(
  "data-[tone=light]:[--sidebar:var(--color-white)] data-[tone=light]:[--sidebar-accent:color-mix(in_srgb,var(--color-black)_4%,transparent)] data-[tone=light]:[--sidebar-accent-foreground:var(--color-neutral-900)] data-[tone=light]:[--sidebar-border:color-mix(in_srgb,var(--color-black)_8%,transparent)] data-[tone=light]:[--sidebar-foreground:color-mix(in_srgb,var(--color-neutral-800)_72%,var(--sidebar))]",
  "data-[tone=dark]:[--sidebar:color-mix(in_srgb,var(--color-neutral-950)_96%,var(--color-white))] data-[tone=dark]:[--sidebar-accent:color-mix(in_srgb,var(--color-white)_6%,transparent)] data-[tone=dark]:[--sidebar-accent-foreground:var(--color-neutral-50)] data-[tone=dark]:[--sidebar-border:color-mix(in_srgb,var(--color-white)_8%,transparent)] data-[tone=dark]:[--sidebar-foreground:color-mix(in_srgb,var(--color-neutral-100)_72%,var(--sidebar))]",
  "data-[tone=muted]:[--sidebar:var(--muted)] data-[tone=muted]:[--sidebar-accent:var(--background)] data-[tone=muted]:[--sidebar-accent-foreground:var(--foreground)] data-[tone=muted]:[--sidebar-border:var(--border)] data-[tone=muted]:[--sidebar-foreground:var(--muted-foreground)]",
);

function persistSidebarState(open: boolean) {
  try {
    window.localStorage.setItem(SIDEBAR_STORAGE_NAME, String(open));
  } catch {
    // Ignore unavailable storage, such as private browsing restrictions.
  }
}

type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  openMobile: boolean;
  setOpenMobile: React.Dispatch<React.SetStateAction<boolean>>;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

function useOptionalSidebar() {
  return React.useContext(SidebarContext);
}

function useSidebar() {
  const context = useOptionalSidebar();
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      persistSidebarState(openState);
    },
    [setOpenProp, open],
  );

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen]);

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      isMobile,
      open,
      openMobile,
      setOpen,
      setOpenMobile,
      state,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        className={cn(
          "group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar",
          className,
        )}
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

function Sidebar({
  side = "left",
  variant = "default",
  tone = "default",
  density = "default",
  collapsible = "offcanvas",
  size = "default",
  collapsed = false,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  collapsed?: boolean;
  density?: SidebarDensity;
  side?: "left" | "right";
  size?: SidebarSize;
  tone?: "dark" | "default" | "light" | "muted";
  variant?: "default" | "floating" | "inset" | "sidebar";
  collapsible?: "offcanvas" | "icon" | "none";
}) {
  const sidebar = useOptionalSidebar();
  const sidebarStyle = {
    "--sidebar-width": sidebarSizeWidth[size],
    ...style,
  } as React.CSSProperties;

  if (!sidebar) {
    return (
      <nav
        aria-label={props["aria-label"] ?? "Sidebar"}
        className={cn(
          "group flex h-full min-h-0 w-64 flex-col overflow-hidden bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-linear",
          "data-[variant=default]:border-sidebar-border data-[variant=default]:border-r",
          "data-[variant=floating]:rounded-2xl data-[variant=floating]:border data-[variant=floating]:border-sidebar-border data-[variant=floating]:shadow-sm/5",
          "data-[variant=inset]:rounded-xl data-[variant=inset]:border data-[variant=inset]:border-sidebar-border",
          "data-[size=2xl]:w-96 data-[size=lg]:w-72 data-[size=md]:w-64 data-[size=sm]:w-56 data-[size=xl]:w-80 data-[size=xs]:w-48",
          "data-[size=compact]:w-56",
          "data-[collapsible=icon]:w-14",
          sidebarToneClassName,
          className,
        )}
        data-collapsible={collapsed ? "icon" : ""}
        data-density={density}
        data-side={side}
        data-size={size}
        data-slot="sidebar"
        data-state={collapsed ? "collapsed" : "expanded"}
        data-tone={tone}
        data-variant={variant === "sidebar" ? "default" : variant}
        style={style}
        {...props}
      >
        {children}
      </nav>
    );
  }

  const { isMobile, state, openMobile, setOpenMobile } = sidebar;
  const providerVariant = variant === "default" ? "sidebar" : variant;

  if (collapsible === "none") {
    return (
      <div
        className={cn(
          "group flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",
          sidebarToneClassName,
          className,
        )}
        data-slot="sidebar"
        data-density={density}
        data-tone={tone}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet onOpenChange={setOpenMobile} open={openMobile} {...props}>
        <SheetPopup
          className={cn(
            "group w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",
            sidebarToneClassName,
          )}
          data-mobile="true"
          data-density={density}
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-tone={tone}
          side={side}
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetPopup>
      </Sheet>
    );
  }

  return (
    <div
      className="group peer hidden text-sidebar-foreground md:block"
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-density={density}
      data-side={side}
      data-slot="sidebar"
      data-state={state}
      data-tone={tone}
      data-variant={providerVariant}
      style={sidebarStyle}
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        className={cn(
          "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          providerVariant === "floating" || providerVariant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
        )}
        data-slot="sidebar-gap"
      />
      <div
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex",
          side === "left"
            ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
            : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
          // Adjust the padding for floating and inset variants.
          providerVariant === "floating" || providerVariant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
          sidebarToneClassName,
          className,
        )}
        data-slot="sidebar-container"
        data-density={density}
        data-tone={tone}
        {...props}
      >
        <div
          className="flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow-sm/5"
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      className={cn("size-7", className)}
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      size="icon"
      variant="ghost"
      {...props}
    >
      <PanelLeftIcon aria-hidden="true" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      aria-label="Toggle Sidebar"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:after:left-full",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className,
      )}
      data-sidebar="rail"
      data-slot="sidebar-rail"
      onClick={toggleSidebar}
      tabIndex={-1}
      title="Toggle Sidebar"
      type="button"
      {...props}
    />
  );
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      className={cn(
        "relative flex w-full flex-1 flex-col bg-background",
        "md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ms-2 md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ms-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm/5",
        className,
      )}
      data-slot="sidebar-inset"
      {...props}
    />
  );
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-8 w-full bg-background shadow-none group-data-[density=dense]:h-7",
        className,
      )}
      data-sidebar="input"
      data-slot="sidebar-input"
      {...props}
    />
  );
}

function SidebarSearch({
  "aria-label": ariaLabel,
  className,
  placeholder = "Search",
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <div
      className="px-3 py-2 group-data-[collapsible=icon]:hidden group-data-[density=dense]:px-2 group-data-[density=dense]:py-1"
      data-sidebar="search"
      data-slot="sidebar-search"
    >
      <div className="relative">
        <SearchIcon
          aria-hidden="true"
          className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-sidebar-foreground/56"
        />
        <SidebarInput
          aria-label={ariaLabel ?? placeholder}
          className={cn(
            "border-sidebar-border bg-sidebar-accent/32 ps-7 text-sidebar-foreground placeholder:text-sidebar-foreground/48 focus-visible:border-sidebar-ring focus-visible:ring-sidebar-ring/30",
            className,
          )}
          placeholder={placeholder}
          {...props}
        />
      </div>
    </div>
  );
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 px-3 pt-3 pb-2 group-data-[collapsible=icon]:items-center",
        className,
      )}
      data-sidebar="header"
      data-slot="sidebar-header"
      {...props}
    />
  );
}

function SidebarBrand({
  title,
  description,
  icon,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  description?: React.ReactNode;
  icon?: React.ReactNode;
  title: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-2 text-sidebar-foreground group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0",
        className,
      )}
      data-sidebar="brand"
      data-slot="sidebar-brand"
      {...props}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="flex size-7 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground shadow-sm/5 [&>svg:not([class*='size-'])]:size-4 [&>svg]:shrink-0"
          data-slot="sidebar-brand-icon"
        >
          {icon}
        </span>
      ) : null}
      <span
        className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden"
        data-slot="sidebar-brand-content"
      >
        <span className="block truncate font-semibold text-sm leading-tight">
          {title}
        </span>
        {description ? (
          <span className="block truncate text-sidebar-foreground/64 text-xs leading-tight">
            {description}
          </span>
        ) : null}
        {children}
      </span>
    </div>
  );
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 px-3 pt-2 pb-3 group-data-[collapsible=icon]:items-center group-data-[density=dense]:gap-1.5 group-data-[density=dense]:px-2 group-data-[density=dense]:pt-1.5 group-data-[density=dense]:pb-2",
        className,
      )}
      data-sidebar="footer"
      data-slot="sidebar-footer"
      {...props}
    />
  );
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      className={cn("mx-3 w-auto bg-sidebar-border", className)}
      data-sidebar="separator"
      data-slot="sidebar-separator"
      {...props}
    />
  );
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <ScrollArea
      className="min-h-0 flex-1 **:data-[slot=scroll-area-scrollbar]:hidden"
      scrollFade
    >
      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overflow-x-hidden group-data-[density=dense]:gap-1 group-data-[collapsible=icon]:overflow-hidden",
          className,
        )}
        data-sidebar="content"
        data-slot="sidebar-content"
        {...props}
      />
    </ScrollArea>
  );
}

function SidebarAside({ className, ...props }: React.ComponentProps<"aside">) {
  return (
    <aside
      className={cn(
        "px-3 py-2 group-data-[collapsible=icon]:hidden group-data-[density=dense]:px-2 group-data-[density=dense]:py-1.5",
        className,
      )}
      data-sidebar="aside"
      data-slot="sidebar-aside"
      {...props}
    />
  );
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative flex w-full min-w-0 flex-col px-3 py-2 group-data-[collapsible=icon]:items-center group-data-[density=dense]:px-2 group-data-[density=dense]:py-1",
        className,
      )}
      data-sidebar="group"
      data-slot="sidebar-group"
      {...props}
    />
  );
}

function SidebarSection({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "relative flex w-full min-w-0 flex-col px-3 py-2 group-data-[collapsible=icon]:items-center group-data-[density=dense]:px-2 group-data-[density=dense]:py-1",
        className,
      )}
      data-sidebar="section"
      data-slot="sidebar-section"
      {...props}
    />
  );
}

function SidebarGroupLabel({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(
      "flex h-8 shrink-0 items-center rounded-lg px-2 font-medium text-sidebar-foreground/70 text-xs outline-hidden ring-sidebar-ring transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 group-data-[density=dense]:h-7 group-data-[density=dense]:px-1.5 [&>svg]:size-4 [&>svg]:shrink-0",
      "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
      className,
    ),
    "data-sidebar": "group-label",
    "data-slot": "sidebar-group-label",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps(defaultProps, props),
    render,
  });
}

function SidebarSectionLabel({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(
      "flex h-8 shrink-0 items-center rounded-lg px-2 font-medium text-sidebar-foreground/70 text-xs outline-hidden ring-sidebar-ring transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 group-data-[density=dense]:h-7 group-data-[density=dense]:px-1.5 [&>svg]:size-4 [&>svg]:shrink-0",
      "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
      className,
    ),
    "data-sidebar": "section-label",
    "data-slot": "sidebar-section-label",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps(defaultProps, props),
    render,
  });
}

function SidebarGroupAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<"button">) {
  const defaultProps = {
    className: cn(
      "absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-lg p-0 text-sidebar-foreground outline-hidden ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg:not([class*='size-'])]:size-4 [&>svg]:shrink-0",
      // Increases the hit area of the button on mobile.
      "after:-inset-2 after:absolute md:after:hidden",
      "group-data-[collapsible=icon]:hidden",
      className,
    ),
    "data-sidebar": "group-action",
    "data-slot": "sidebar-group-action",
  };

  return useRender({
    defaultTagName: "button",
    props: mergeProps(defaultProps, props),
    render,
  });
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("w-full text-sm", className)}
      data-sidebar="group-content"
      data-slot="sidebar-group-content"
      {...props}
    />
  );
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      className={cn(
        "flex w-full min-w-0 flex-col gap-1 group-data-[collapsible=icon]:items-center group-data-[density=dense]:gap-0.5",
        className,
      )}
      data-sidebar="menu"
      data-slot="sidebar-menu"
      {...props}
    />
  );
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      className={cn(
        "group/menu-item relative group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center",
        className,
      )}
      data-sidebar="menu-item"
      data-slot="sidebar-menu-item"
      {...props}
    />
  );
}

const sidebarMenuActionVariants = cva(
  "absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-lg p-0 text-sidebar-foreground outline-hidden ring-sidebar-ring transition-transform after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground group-data-[collapsible=icon]:hidden peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 md:after:hidden [&>svg:not([class*='size-'])]:size-4 [&>svg]:shrink-0",
  {
    defaultVariants: {
      showOnHover: false,
    },
    variants: {
      showOnHover: {
        false: null,
        true: "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0",
      },
    },
  },
);

const sidebarMenuSubButtonVariants = cva(
  "flex h-7 min-w-0 items-center gap-2 overflow-hidden rounded-lg px-2 text-sidebar-foreground/76 outline-hidden ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-primary/6 data-[active=true]:font-medium data-[active=true]:text-sidebar-primary group-data-[collapsible=icon]:hidden group-data-[density=dense]:h-6 group-data-[density=dense]:px-1.5 dark:data-[active=true]:bg-sidebar-primary/8 [&>span:last-child]:truncate [&>svg:not([class*='size-'])]:size-3.5 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
  {
    defaultVariants: {
      size: "md",
    },
    variants: {
      size: {
        md: "text-sm",
        sm: "text-xs",
      },
    },
  },
);

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2.5 overflow-hidden rounded-lg px-2.5 py-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding,color,background-color] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pe-8 group-has-data-[sidebar=menu-badge]/menu-item:pe-10 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-primary/8 data-[active=true]:font-medium data-[active=true]:text-sidebar-primary data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[density=dense]:h-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[density=dense]:gap-2 group-data-[collapsible=icon]:p-2! group-data-[density=dense]:px-2 group-data-[density=dense]:py-1.5 dark:data-[active=true]:bg-sidebar-primary/10 [&>span:last-child]:truncate [&>svg:not([class*='size-'])]:size-4 [&>svg]:shrink-0",
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "h-9 text-sm",
        lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!",
        sm: "h-7 text-xs",
      },
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
      },
    },
  },
);

function SidebarMenuButton({
  active,
  isActive = false,
  disabled = false,
  icon,
  variant = "default",
  size = "default",
  tooltip,
  className,
  children,
  onClick,
  render,
  "aria-disabled": ariaDisabled,
  "aria-label": ariaLabel,
  ...props
}: useRender.ComponentProps<"button"> & {
  active?: boolean;
  icon?: React.ReactNode;
  isActive?: boolean;
  tooltip?: string | React.ComponentProps<typeof TooltipPopup>;
} & VariantProps<typeof sidebarMenuButtonVariants>) {
  const sidebar = useOptionalSidebar();
  const isMobile = sidebar?.isMobile ?? false;
  const state = sidebar?.state ?? "expanded";
  const activeState = active ?? isActive;
  const disabledState =
    disabled || ariaDisabled === true || ariaDisabled === "true";
  const tooltipLabel = typeof tooltip === "string" ? tooltip : undefined;

  const defaultProps = {
    "aria-disabled": disabledState || undefined,
    "aria-label": ariaLabel ?? tooltipLabel,
    "aria-current": activeState ? ("page" as const) : undefined,
    className: cn(sidebarMenuButtonVariants({ size, variant }), className),
    children: (
      <>
        {icon ? (
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center justify-center group-data-[collapsible=icon]:size-4 [&>svg:not([class*='size-'])]:size-4 group-data-[density=dense]:[&>svg:not([class*='size-'])]:size-3.5 [&>svg]:shrink-0"
            data-slot="sidebar-menu-button-icon"
          >
            {icon}
          </span>
        ) : null}
        <span
          className="min-w-0 flex-1 truncate group-data-[collapsible=icon]:hidden"
          data-slot="sidebar-menu-button-label"
        >
          {children}
        </span>
      </>
    ),
    "data-active": activeState,
    "data-disabled": disabledState,
    "data-sidebar": "menu-button",
    "data-size": size,
    "data-slot": "sidebar-menu-button",
    disabled: render ? undefined : disabled,
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabledState) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      onClick?.(event);
    },
  };

  const buttonProps = mergeProps<"button">(defaultProps, props);

  const buttonElement = useRender({
    defaultTagName: "button",
    props: buttonProps,
    render,
  });

  if (!tooltip) {
    return buttonElement;
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    };
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={buttonElement as React.ReactElement<Record<string, unknown>>}
      />
      <TooltipPopup
        align="center"
        hidden={sidebar ? state !== "collapsed" || isMobile : false}
        side="right"
        {...tooltip}
      />
    </Tooltip>
  );
}

function SidebarMenuAction({
  className,
  showOnHover = false,
  render,
  ...props
}: useRender.ComponentProps<"button"> & {
  showOnHover?: boolean;
}) {
  const defaultProps = {
    className: cn(sidebarMenuActionVariants({ showOnHover }), className),
    "data-sidebar": "menu-action",
    "data-slot": "sidebar-menu-action",
  };

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(defaultProps, props),
    render,
  });
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute right-2 flex h-5 min-w-5 select-none items-center justify-center rounded-md border border-sidebar-border bg-background/72 px-1 font-medium text-sidebar-foreground/72 text-xs tabular-nums shadow-sm/5",
        "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:border-sidebar-primary/20 peer-data-[active=true]/menu-button:bg-sidebar-primary/10 peer-data-[active=true]/menu-button:text-sidebar-primary",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-2",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        "group-data-[density=dense]:top-1.5 group-data-[density=dense]:right-1.5 group-data-[density=dense]:h-4 group-data-[density=dense]:min-w-4 group-data-[density=dense]:rounded group-data-[density=dense]:text-[0.6875rem]",
        className,
      )}
      data-sidebar="menu-badge"
      data-slot="sidebar-menu-badge"
      {...props}
    />
  );
}

function SidebarUser({
  name,
  description,
  avatarUrl,
  fallback,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  avatarUrl?: string;
  description?: React.ReactNode;
  fallback?: React.ReactNode;
  name: React.ReactNode;
}) {
  const fallbackContent =
    fallback ??
    (typeof name === "string"
      ? name
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0])
          .join("")
          .toUpperCase()
      : null);

  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-accent/60 p-2 text-sidebar-foreground shadow-sm/5",
        "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:border-transparent group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:shadow-none",
        "group-data-[density=dense]:gap-1.5 group-data-[density=dense]:p-1.5",
        className,
      )}
      data-sidebar="user"
      data-slot="sidebar-user"
      {...props}
    >
      <Avatar className="size-8 border border-sidebar-border">
        {avatarUrl ? <AvatarImage alt="" src={avatarUrl} /> : null}
        <AvatarFallback>{fallbackContent}</AvatarFallback>
      </Avatar>
      <span
        className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden"
        data-slot="sidebar-user-content"
      >
        <span className="block truncate font-medium text-sm leading-tight">
          {name}
        </span>
        {description ? (
          <span className="block truncate text-sidebar-foreground/64 text-xs leading-tight">
            {description}
          </span>
        ) : null}
        {children}
      </span>
    </div>
  );
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  width = "70%",
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean;
  width?: React.CSSProperties["width"];
}) {
  return (
    <div
      className={cn("flex h-8 items-center gap-2 rounded-lg px-2", className)}
      data-sidebar="menu-skeleton"
      data-slot="sidebar-menu-skeleton"
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-lg"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      className={cn(
        "ms-5 mt-1 flex min-w-0 flex-col gap-0.5 border-sidebar-border/64 border-l py-1 ps-3 pe-1",
        "group-data-[collapsible=icon]:hidden",
        "group-data-[density=dense]:ms-4 group-data-[density=dense]:py-0.5 group-data-[density=dense]:ps-2",
        className,
      )}
      data-sidebar="menu-sub"
      data-slot="sidebar-menu-sub"
      {...props}
    />
  );
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      className={cn("group/menu-sub-item relative", className)}
      data-sidebar="menu-sub-item"
      data-slot="sidebar-menu-sub-item"
      {...props}
    />
  );
}

function SidebarMenuSubButton({
  size = "md",
  active,
  isActive = false,
  disabled = false,
  className,
  onClick,
  render,
  "aria-disabled": ariaDisabled,
  ...props
}: useRender.ComponentProps<"a"> & {
  active?: boolean;
  disabled?: boolean;
  size?: "sm" | "md";
  isActive?: boolean;
}) {
  const activeState = active ?? isActive;
  const disabledState =
    disabled || ariaDisabled === true || ariaDisabled === "true";

  const defaultProps = {
    "aria-current": activeState ? ("page" as const) : undefined,
    "aria-disabled": disabledState || undefined,
    className: cn(sidebarMenuSubButtonVariants({ size }), className),
    "data-active": activeState,
    "data-disabled": disabledState,
    "data-sidebar": "menu-sub-button",
    "data-size": size,
    "data-slot": "sidebar-menu-sub-button",
    onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (disabledState) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      onClick?.(event);
    },
  };

  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(defaultProps, props),
    render,
  });
}

export {
  Sidebar,
  SidebarAside,
  SidebarBrand,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSearch,
  SidebarSection,
  SidebarSectionLabel,
  SidebarSeparator,
  SidebarTrigger,
  SidebarUser,
  useSidebar,
};
