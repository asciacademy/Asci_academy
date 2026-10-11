/**
 * Circuit Breaker for Opportunity Source Health Monitoring.
 *
 * Prevents flooding external sources when they are degraded or failing.
 * States:
 * - CLOSED: Normal healthy operation, all requests permitted
 * - OPEN: Source has failed repeatedly; requests blocked with immediate backoff
 * - HALF_OPEN: Cooldown period elapsed; permits a canary request to test recovery
 */

export type CircuitState = "CLOSED" | "OPEN" | "HALF_OPEN"

export interface CircuitBreakerOptions {
  failureThreshold?: number // Number of consecutive errors before tripping (default: 3)
  recoveryTimeoutMs?: number // Cooldown duration before attempting canary probe (default: 3 mins)
  successThreshold?: number // Number of consecutive successes to close circuit (default: 2)
}

export interface CircuitStatus {
  state: CircuitState
  consecutiveFailures: number
  consecutiveSuccesses: number
  lastFailureTime?: number
  nextAttemptAllowedAt?: number
}

export class SourceCircuitBreaker {
  private circuits = new Map<
    string,
    {
      state: CircuitState
      consecutiveFailures: number
      consecutiveSuccesses: number
      lastFailureTime: number
      nextAttemptAllowedAt: number
    }
  >()

  private failureThreshold: number
  private recoveryTimeoutMs: number
  private successThreshold: number

  constructor(options: CircuitBreakerOptions = {}) {
    this.failureThreshold = options.failureThreshold ?? 3
    this.recoveryTimeoutMs = options.recoveryTimeoutMs ?? 3 * 60 * 1000
    this.successThreshold = options.successThreshold ?? 2
  }

  /**
   * Check whether a request to the source is permitted under circuit breaker rules.
   */
  public canExecute(sourceId: string): boolean {
    const circuit = this.circuits.get(sourceId)
    if (!circuit || circuit.state === "CLOSED") {
      return true
    }

    const now = Date.now()

    if (circuit.state === "OPEN") {
      if (now >= circuit.nextAttemptAllowedAt) {
        // Cooldown passed -> transition to HALF_OPEN to test canary
        circuit.state = "HALF_OPEN"
        circuit.consecutiveSuccesses = 0
        return true
      }
      return false
    }

    if (circuit.state === "HALF_OPEN") {
      // Allow single canary attempt
      return true
    }

    return true
  }

  /**
   * Record a successful interaction with the source.
   */
  public recordSuccess(sourceId: string): void {
    const circuit = this.circuits.get(sourceId)
    if (!circuit) return

    if (circuit.state === "HALF_OPEN") {
      circuit.consecutiveSuccesses++
      if (circuit.consecutiveSuccesses >= this.successThreshold) {
        // Source recovered -> Reset circuit to CLOSED
        circuit.state = "CLOSED"
        circuit.consecutiveFailures = 0
        circuit.consecutiveSuccesses = 0
      }
    } else if (circuit.state === "CLOSED") {
      circuit.consecutiveFailures = 0
    }
  }

  /**
   * Record a failed interaction with the source (e.g. 5xx status, timeout, connection reset).
   */
  public recordFailure(sourceId: string): void {
    let circuit = this.circuits.get(sourceId)
    const now = Date.now()

    if (!circuit) {
      circuit = {
        state: "CLOSED",
        consecutiveFailures: 0,
        consecutiveSuccesses: 0,
        lastFailureTime: now,
        nextAttemptAllowedAt: 0,
      }
      this.circuits.set(sourceId, circuit)
    }

    circuit.lastFailureTime = now
    circuit.consecutiveFailures++

    if (circuit.state === "HALF_OPEN" || circuit.consecutiveFailures >= this.failureThreshold) {
      // Trip circuit to OPEN
      circuit.state = "OPEN"
      circuit.nextAttemptAllowedAt = now + this.recoveryTimeoutMs
    }
  }

  /**
   * Get the current status of a specific source's circuit.
   */
  public getStatus(sourceId: string): CircuitStatus {
    const circuit = this.circuits.get(sourceId)
    if (!circuit) {
      return {
        state: "CLOSED",
        consecutiveFailures: 0,
        consecutiveSuccesses: 0,
      }
    }
    return {
      state: circuit.state,
      consecutiveFailures: circuit.consecutiveFailures,
      consecutiveSuccesses: circuit.consecutiveSuccesses,
      lastFailureTime: circuit.lastFailureTime,
      nextAttemptAllowedAt: circuit.nextAttemptAllowedAt,
    }
  }

  /**
   * Manually reset a circuit for administrative recovery.
   */
  public reset(sourceId?: string): void {
    if (sourceId) {
      this.circuits.delete(sourceId)
    } else {
      this.circuits.clear()
    }
  }
}

export const sourceCircuitBreaker = new SourceCircuitBreaker()
