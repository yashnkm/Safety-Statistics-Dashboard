"use client"

import * as React from "react"
import { cn } from "../../lib/utils"

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    config: ChartConfig
    children: React.ComponentProps<"div">["children"]
  }
>(({ className, config, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("w-full", className)}
      style={
        {
          "--chart-1": "hsl(12 76% 61%)",
          "--chart-2": "hsl(173 58% 39%)",
          "--chart-3": "hsl(197 37% 24%)",
          "--chart-4": "hsl(43 74% 66%)",
          "--chart-5": "hsl(27 87% 67%)",
          "--color-desktop": "var(--chart-1)",
          "--color-mobile": "var(--chart-2)",
          "--background": "hsl(0 0% 100%)",
          "--foreground": "hsl(222.2 84% 4.9%)",
          "--muted": "hsl(210 40% 96%)",
          "--muted-foreground": "hsl(215.4 16.3% 46.9%)",
          "--border": "hsl(214.3 31.8% 91.4%)",
          "--primary": "hsl(222.2 47.4% 11.2%)",
          "--primary-foreground": "hsl(210 40% 98%)",
          ...Object.entries(config).reduce((acc, [key, value]) => {
            if (value?.color) {
              acc[`--color-${key}`] = value.color
            }
            return acc
          }, {} as Record<string, string>),
        } as React.CSSProperties
      }
      {...props}
    >
      <div className="w-full h-full">{children}</div>
    </div>
  )
})
ChartContainer.displayName = "ChartContainer"

const ChartTooltip = ({ active, payload, label, labelFormatter, ...props }: any) => {
  if (!active || !payload || !payload.length) {
    return null
  }

  return (
    <div className="rounded-xl border border-slate-200/60 bg-white/95 backdrop-blur-md p-3 shadow-lg ring-1 ring-black/5">
      <div className="space-y-2">
        {labelFormatter ? (
          <div className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-1">{labelFormatter(label)}</div>
        ) : (
          <div className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-1">{label}</div>
        )}
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-3 min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-xs text-slate-600 truncate">{entry.name}</span>
              </div>
              <span className="text-xs font-semibold text-slate-800 flex-shrink-0">{entry.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    active?: boolean
    payload?: any[]
    label?: string
    labelFormatter?: (value: any) => string
    indicator?: "line" | "dot" | "dashed"
  }
>(({ className, active, payload, label, labelFormatter, indicator = "dot", ...props }, ref) => {
  if (!active || !payload || !payload.length) {
    return null
  }

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border border-slate-200/60 bg-white/95 backdrop-blur-md p-3 shadow-lg ring-1 ring-black/5",
        className
      )}
      {...props}
    >
      <div className="space-y-2">
        {labelFormatter && label ? (
          <div className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-1">
            {labelFormatter(label)}
          </div>
        ) : label ? (
          <div className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-1">{label}</div>
        ) : null}
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-3 min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                {indicator === "dot" && (
                  <div
                    className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: entry.color }}
                  />
                )}
                {indicator === "line" && (
                  <div
                    className="h-1 w-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: entry.color }}
                  />
                )}
                {indicator === "dashed" && (
                  <div
                    className="h-0.5 w-4 flex-shrink-0 border-t-2 border-dashed"
                    style={{ borderColor: entry.color }}
                  />
                )}
                <span className="text-xs text-slate-600 truncate">{entry.name}</span>
              </div>
              <span className="text-xs font-semibold text-slate-800 flex-shrink-0">
                {entry.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
})
ChartTooltipContent.displayName = "ChartTooltipContent"

const ChartLegend = ({ content, ...props }: any) => {
  return <div {...props}>{content}</div>
}

const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    payload?: any[]
  }
>(({ className, payload, ...props }, ref) => {
  if (!payload?.length) {
    return null
  }

  return (
    <div
      ref={ref}
      className={cn("flex items-center justify-center gap-4", className)}
      {...props}
    >
      {payload.map((entry: any, index: number) => (
        <div key={index} className="flex items-center gap-1">
          <div
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-sm text-muted-foreground">{entry.value}</span>
        </div>
      ))}
    </div>
  )
})
ChartLegendContent.displayName = "ChartLegendContent"

const ChartStyle = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>
}

interface ChartConfig {
  [key: string]: {
    label?: string
    color?: string
  }
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  type ChartConfig,
}