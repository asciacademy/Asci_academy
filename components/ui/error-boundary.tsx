"use client"

import React, { Component, type ErrorInfo, type ReactNode } from "react"
import { ErrorState } from "@/components/ui/error-state"

export interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode | ((error: Error, reset: () => void) => ReactNode)
  title?: string
  message?: string
  onReset?: () => void
  onError?: (error: Error, errorInfo: ErrorInfo) => void
  compact?: boolean
  className?: string
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

/**
 * ASCI Academy Section & Widget Error Isolation Boundary
 * Prevents a localized widget or component failure from crashing the entire page.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }
    // Log isolated error for observability without breaking user session
    if (process.env.NODE_ENV !== "production") {
      console.warn("[ASCI ErrorBoundary Isolated Caught]:", error, errorInfo)
    }
  }

  public reset = () => {
    this.setState({ hasError: false, error: null })
    if (this.props.onReset) {
      this.props.onReset()
    }
  }

  public render() {
    if (this.state.hasError) {
      if (typeof this.props.fallback === "function") {
        return this.props.fallback(this.state.error || new Error("Unknown error"), this.reset)
      }

      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <ErrorState
          title={this.props.title || "Section unavailable"}
          message={
            this.props.message ||
            this.state.error?.message ||
            "This component encountered an error and was safely isolated."
          }
          onRetry={this.reset}
          retryLabel="Retry Section"
          compact={this.props.compact ?? true}
          className={this.props.className}
        />
      )
    }

    return this.props.children
  }
}

/**
 * HOC to wrap any component in an isolated ErrorBoundary
 */
export function withErrorBoundary<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  boundaryProps?: Omit<ErrorBoundaryProps, "children">
) {
  const ComponentWithErrorBoundary = (props: P) => (
    <ErrorBoundary {...boundaryProps}>
      <WrappedComponent {...props} />
    </ErrorBoundary>
  )

  ComponentWithErrorBoundary.displayName = `withErrorBoundary(${
    WrappedComponent.displayName || WrappedComponent.name || "Component"
  })`

  return ComponentWithErrorBoundary
}
