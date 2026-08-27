"use client";

import { Toast } from "@base-ui/react/toast";
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  LoaderCircleIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { buttonVariants } from "@project-docs-foundry/ui/components/button";
import { cn } from "@project-docs-foundry/ui/lib/utils";

const toastManager = Toast.createToastManager();
const anchoredToastManager = Toast.createToastManager();
const DEFAULT_TOAST_TIMEOUT = 2500;

const TOAST_ICONS = {
  error: CircleAlertIcon,
  info: InfoIcon,
  loading: LoaderCircleIcon,
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
} as const;

type CustomToastData = {
  icon?: ReactNode;
  tooltipStyle?: boolean;
};

type ToastAddParams = Parameters<typeof toastManager.add>[0];
type ToastType = NonNullable<ToastAddParams["type"]>;
type ToastContent = ToastAddParams["title"];
type ToastDescription = ToastAddParams["description"];
type ToastOptions = Omit<ToastAddParams, "description" | "title" | "type">;
type ToastId = ReturnType<typeof toastManager.add>;

type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

const TOAST_SWIPE_DIRECTIONS = {
  "bottom-center": ["down"],
  "bottom-left": ["left", "down"],
  "bottom-right": ["right", "down"],
  "top-center": ["up"],
  "top-left": ["left", "up"],
  "top-right": ["right", "up"],
} satisfies Record<ToastPosition, Toast.Root.Props["swipeDirection"]>;

interface ToastProviderProps extends Toast.Provider.Props {
  position?: ToastPosition;
}

function getToastTestId(type: string | undefined) {
  return type ? `toast-${type}` : "toast";
}

const addTypedToast = (
  type: ToastType,
  title: ToastContent,
  description?: ToastDescription,
  options?: ToastOptions,
) =>
  toastManager.add({
    timeout: DEFAULT_TOAST_TIMEOUT,
    ...options,
    description,
    title,
    type,
  });

const toast = {
  error: (
    title: ToastContent,
    description?: ToastDescription,
    options?: ToastOptions,
  ) => addTypedToast("error", title, description, options),
  info: (
    title: ToastContent,
    description?: ToastDescription,
    options?: ToastOptions,
  ) => addTypedToast("info", title, description, options),
  loading: (
    title: ToastContent,
    description?: ToastDescription,
    options?: ToastOptions,
  ) => addTypedToast("loading", title, description, options),
  success: (
    title: ToastContent,
    description?: ToastDescription,
    options?: ToastOptions,
  ) => addTypedToast("success", title, description, options),
  dismiss: (id: ToastId) => toastManager.close(id),
  warning: (
    title: ToastContent,
    description?: ToastDescription,
    options?: ToastOptions,
  ) => addTypedToast("warning", title, description, options),
};

function ToastProvider({
  children,
  position = "bottom-right",
  ...props
}: ToastProviderProps) {
  return (
    <Toast.Provider toastManager={toastManager} {...props}>
      {children}
      <Toasts position={position} />
    </Toast.Provider>
  );
}

function Toasts({ position }: { position: ToastPosition }) {
  const { toasts } = Toast.useToastManager();

  return (
    <Toast.Portal data-slot="toast-portal">
      <Toast.Viewport
        className={cn(
          "fixed z-[80] mx-auto flex w-[calc(100%-var(--toast-inset)*2)] max-w-90 [--toast-inset:--spacing(4)] sm:[--toast-inset:--spacing(8)]",
          // Vertical positioning
          "data-[position*=top]:top-(--toast-inset)",
          "data-[position*=bottom]:bottom-(--toast-inset)",
          // Horizontal positioning
          "data-[position*=left]:left-(--toast-inset)",
          "data-[position*=right]:right-(--toast-inset)",
          "data-[position*=center]:left-1/2 data-[position*=center]:-translate-x-1/2",
        )}
        data-position={position}
        data-slot="toast-viewport"
      >
        {toasts.map((toast) => {
          const Icon = toast.type
            ? TOAST_ICONS[toast.type as keyof typeof TOAST_ICONS]
            : null;
          const customIcon = (toast.data as CustomToastData | undefined)?.icon;
          const testId = getToastTestId(toast.type);

          return (
            <Toast.Root
              className={cn(
                "absolute z-[calc(9999-var(--toast-index))] h-(--toast-calc-height) w-full select-none rounded-lg border bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-lg/5 [transition:transform_.5s_cubic-bezier(.22,1,.36,1),opacity_.5s,height_.15s] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/6%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
                // Base positioning using data-position
                "data-[position*=right]:right-0 data-[position*=right]:left-auto",
                "data-[position*=left]:right-auto data-[position*=left]:left-0",
                "data-[position*=center]:right-0 data-[position*=center]:left-0",
                "data-[position*=top]:top-0 data-[position*=top]:bottom-auto data-[position*=top]:origin-top",
                "data-[position*=bottom]:top-auto data-[position*=bottom]:bottom-0 data-[position*=bottom]:origin-bottom",
                // Gap fill for hover
                "after:absolute after:left-0 after:h-[calc(var(--toast-gap)+1px)] after:w-full",
                "data-[position*=top]:after:top-full",
                "data-[position*=bottom]:after:bottom-full",
                // Define some variables
                "[--toast-calc-height:var(--toast-frontmost-height,var(--toast-height))] [--toast-gap:--spacing(3)] [--toast-peek:--spacing(3)] [--toast-scale:calc(max(0,1-(var(--toast-index)*.1)))] [--toast-shrink:calc(1-var(--toast-scale))]",
                // Define offset-y variable
                "data-[position*=top]:[--toast-calc-offset-y:calc(var(--toast-offset-y)+var(--toast-index)*var(--toast-gap)+var(--toast-swipe-movement-y))]",
                "data-[position*=bottom]:[--toast-calc-offset-y:calc(var(--toast-offset-y)*-1+var(--toast-index)*var(--toast-gap)*-1+var(--toast-swipe-movement-y))]",
                // Default state transform
                "data-[position*=top]:transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+(var(--toast-index)*var(--toast-peek))+(var(--toast-shrink)*var(--toast-calc-height))))_scale(var(--toast-scale))]",
                "data-[position*=bottom]:transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--toast-peek))-(var(--toast-shrink)*var(--toast-calc-height))))_scale(var(--toast-scale))]",
                // Limited state
                "data-limited:opacity-0",
                // Expanded state
                "data-expanded:h-(--toast-height)",
                "data-position:data-expanded:transform-[translateX(var(--toast-swipe-movement-x))_translateY(var(--toast-calc-offset-y))]",
                // Starting and ending animations
                "data-[position*=top]:data-starting-style:transform-[translateY(calc(-100%-var(--toast-inset)))]",
                "data-[position*=bottom]:data-starting-style:transform-[translateY(calc(100%+var(--toast-inset)))]",
                "data-ending-style:opacity-0",
                // Ending animations (direction-aware)
                "data-ending-style:not-data-limited:not-data-swipe-direction:transform-[translateY(calc(100%+var(--toast-inset)))]",
                "data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-100%-var(--toast-inset)))_translateY(var(--toast-calc-offset-y))]",
                "data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+100%+var(--toast-inset)))_translateY(var(--toast-calc-offset-y))]",
                "data-ending-style:data-[swipe-direction=up]:transform-[translateY(calc(var(--toast-swipe-movement-y)-100%-var(--toast-inset)))]",
                "data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+100%+var(--toast-inset)))]",
                // Ending animations (expanded)
                "data-expanded:data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-100%-var(--toast-inset)))_translateY(var(--toast-calc-offset-y))]",
                "data-expanded:data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+100%+var(--toast-inset)))_translateY(var(--toast-calc-offset-y))]",
                "data-expanded:data-ending-style:data-[swipe-direction=up]:transform-[translateY(calc(var(--toast-swipe-movement-y)-100%-var(--toast-inset)))]",
                "data-expanded:data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+100%+var(--toast-inset)))]",
              )}
              data-position={position}
              data-testid={testId}
              key={toast.id}
              swipeDirection={TOAST_SWIPE_DIRECTIONS[position]}
              toast={toast}
            >
              <Toast.Content className="pointer-events-auto flex items-start justify-between gap-1.5 overflow-hidden px-3.5 py-3 text-sm transition-opacity duration-250 data-behind:not-data-expanded:pointer-events-none data-behind:opacity-0 data-expanded:opacity-100">
                <div className="flex gap-2">
                  {customIcon ? (
                    <div
                      className="[&_svg]:pointer-events-none [&_svg]:h-lh [&_svg]:w-4 [&_svg]:shrink-0"
                      data-slot="toast-icon"
                    >
                      {customIcon}
                    </div>
                  ) : (
                    Icon && (
                      <div
                        className="[&_svg]:pointer-events-none [&_svg]:h-lh [&_svg]:w-4 [&_svg]:shrink-0"
                        data-slot="toast-icon"
                      >
                        <Icon className="in-data-[type=loading]:animate-spin in-data-[type=error]:text-destructive in-data-[type=info]:text-info in-data-[type=success]:text-success in-data-[type=warning]:text-warning in-data-[type=loading]:opacity-80" />
                      </div>
                    )
                  )}

                  <div className="flex flex-col gap-0.5">
                    <Toast.Title
                      className="font-medium"
                      data-slot="toast-title"
                      data-testid={`${testId}-title`}
                    />
                    <Toast.Description
                      className="text-muted-foreground"
                      data-slot="toast-description"
                      data-testid={`${testId}-description`}
                    />
                  </div>
                </div>
                <div className="flex shrink-0 items-start gap-1 self-start">
                  {toast.actionProps && (
                    <Toast.Action
                      className={buttonVariants({ size: "xs" })}
                      data-slot="toast-action"
                    />
                  )}
                  <Toast.Close
                    className={cn(
                      buttonVariants({
                        size: "icon-xs",
                        variant: "ghost",
                      }),
                      "self-start",
                    )}
                    aria-label="Close toast"
                    data-slot="toast-close"
                    data-testid="toast-close"
                  >
                    <XIcon aria-hidden="true" />
                    <span className="sr-only">Close toast</span>
                  </Toast.Close>
                </div>
              </Toast.Content>
            </Toast.Root>
          );
        })}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

function AnchoredToastProvider({ children, ...props }: Toast.Provider.Props) {
  return (
    <Toast.Provider toastManager={anchoredToastManager} {...props}>
      {children}
      <AnchoredToasts />
    </Toast.Provider>
  );
}

function AnchoredToasts() {
  const { toasts } = Toast.useToastManager();

  return (
    <Toast.Portal data-slot="toast-portal-anchored">
      <Toast.Viewport
        className="outline-none"
        data-slot="toast-viewport-anchored"
      >
        {toasts.map((toast) => {
          const Icon = toast.type
            ? TOAST_ICONS[toast.type as keyof typeof TOAST_ICONS]
            : null;
          const customIcon = (toast.data as CustomToastData | undefined)?.icon;
          const tooltipStyle =
            (toast.data as CustomToastData | undefined)?.tooltipStyle ?? false;
          const testId = getToastTestId(toast.type);

          return (
            <Toast.Positioner
              className="z-[80] max-w-[min(--spacing(64),var(--available-width))]"
              data-slot="toast-positioner"
              key={toast.id}
              sideOffset={toast.positionerProps?.sideOffset ?? 4}
              toast={toast}
            >
              <Toast.Root
                className={cn(
                  "relative text-balance border bg-popover not-dark:bg-clip-padding text-popover-foreground text-xs transition-[scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:shadow-[0_1px_--theme(--color-black/6%)] data-ending-style:scale-98 data-starting-style:scale-98 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
                  tooltipStyle
                    ? "rounded-md shadow-md/5 before:rounded-[calc(var(--radius-md)-1px)]"
                    : "rounded-lg shadow-lg/5 before:rounded-[calc(var(--radius-lg)-1px)]",
                )}
                data-slot="toast-popup"
                data-testid={testId}
                toast={toast}
              >
                {tooltipStyle ? (
                  <Toast.Content className="pointer-events-auto px-2 py-1">
                    <Toast.Title
                      data-slot="toast-title"
                      data-testid={`${testId}-title`}
                    />
                  </Toast.Content>
                ) : (
                  <Toast.Content className="pointer-events-auto flex items-start justify-between gap-1.5 overflow-hidden px-3.5 py-3 text-sm">
                    <div className="flex gap-2">
                      {customIcon ? (
                        <div
                          className="[&_svg]:pointer-events-none [&_svg]:h-lh [&_svg]:w-4 [&_svg]:shrink-0"
                          data-slot="toast-icon"
                        >
                          {customIcon}
                        </div>
                      ) : (
                        Icon && (
                          <div
                            className="[&_svg]:pointer-events-none [&_svg]:h-lh [&_svg]:w-4 [&_svg]:shrink-0"
                            data-slot="toast-icon"
                          >
                            <Icon className="in-data-[type=loading]:animate-spin in-data-[type=error]:text-destructive in-data-[type=info]:text-info in-data-[type=success]:text-success in-data-[type=warning]:text-warning in-data-[type=loading]:opacity-80" />
                          </div>
                        )
                      )}

                      <div className="flex flex-col gap-0.5">
                        <Toast.Title
                          className="font-medium"
                          data-slot="toast-title"
                          data-testid={`${testId}-title`}
                        />
                        <Toast.Description
                          className="text-muted-foreground"
                          data-slot="toast-description"
                          data-testid={`${testId}-description`}
                        />
                      </div>
                    </div>
                    <div className="flex shrink-0 items-start gap-1 self-start">
                      {toast.actionProps && (
                        <Toast.Action
                          className={buttonVariants({ size: "xs" })}
                          data-slot="toast-action"
                        />
                      )}
                      <Toast.Close
                        className={cn(
                          buttonVariants({
                            size: "icon-xs",
                            variant: "ghost",
                          }),
                          "self-start",
                        )}
                        aria-label="Close toast"
                        data-slot="toast-close"
                        data-testid="toast-close"
                      >
                        <XIcon aria-hidden="true" />
                        <span className="sr-only">Close toast</span>
                      </Toast.Close>
                    </div>
                  </Toast.Content>
                )}
              </Toast.Root>
            </Toast.Positioner>
          );
        })}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export {
  AnchoredToastProvider,
  anchoredToastManager,
  type ToastPosition,
  ToastProvider,
  toast,
  toastManager,
};
