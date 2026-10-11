/**
 * ASCI Academy - Opportunity Intelligence Engine
 *
 * Reusable domain layer for multi-source discovery, normalization,
 * deduplication, and verification.
 */

export * from "@/types/opportunities"
export * from "./types"
export * from "./rate-limiter"
export * from "./source-registry"
export * from "./connectors/base-connector"
export * from "./connectors/mock-test-connector"
export * from "./connectors/unstop-connector"
export * from "./connectors/devpost-connector"
export * from "./connectors/greenhouse-connector"
export * from "./connectors/lever-connector"
export * from "./db"
export * from "./discovery"
export * from "./normalization"
export * from "./deduplication"
export * from "./verification"
export * from "./change-detection"
export * from "./recommendation"
export * from "./posts"
export * from "./notifications"
