/**
 * Simple metrics abstraction
 * In production, this could be replaced with DataDog, Prometheus, etc.
 */

export interface MetricLabels {
  [key: string]: string | number
}

class Metrics {
  private counters: Map<string, number> = new Map()
  private gauges: Map<string, number> = new Map()
  private histograms: Map<string, number[]> = new Map()

  /**
   * Increment a counter metric
   */
  incrementCounter(name: string, labels?: MetricLabels, value: number = 1): void {
    const key = this.getKey(name, labels)
    const current = this.counters.get(key) || 0
    this.counters.set(key, current + value)

    if (process.env.NODE_ENV === 'development') {
      console.debug(`[METRIC] Counter: ${key} = ${current + value}`)
    }
  }

  /**
   * Set a gauge metric (current value)
   */
  setGauge(name: string, value: number, labels?: MetricLabels): void {
    const key = this.getKey(name, labels)
    this.gauges.set(key, value)

    if (process.env.NODE_ENV === 'development') {
      console.debug(`[METRIC] Gauge: ${key} = ${value}`)
    }
  }

  /**
   * Record a histogram value (for timing, sizes, etc.)
   */
  recordHistogram(name: string, value: number, labels?: MetricLabels): void {
    const key = this.getKey(name, labels)
    const values = this.histograms.get(key) || []
    values.push(value)
    this.histograms.set(key, values)

    if (process.env.NODE_ENV === 'development') {
      console.debug(`[METRIC] Histogram: ${key} += ${value}`)
    }
  }

  /**
   * Measure execution time of an async function
   */
  async measureTime<T>(
    name: string,
    fn: () => Promise<T>,
    labels?: MetricLabels
  ): Promise<T> {
    const start = Date.now()
    try {
      const result = await fn()
      const duration = Date.now() - start
      this.recordHistogram(`${name}.duration_ms`, duration, labels)
      return result
    } catch (error) {
      const duration = Date.now() - start
      this.recordHistogram(`${name}.duration_ms`, duration, { ...labels, error: 'true' })
      throw error
    }
  }

  /**
   * Get all metrics (for debugging or export)
   */
  getAll(): {
    counters: Record<string, number>
    gauges: Record<string, number>
    histograms: Record<string, { values: number[]; avg: number; p95: number }>
  } {
    const histogramStats: Record<string, { values: number[]; avg: number; p95: number }> = {}

    for (const [key, values] of this.histograms.entries()) {
      const sorted = [...values].sort((a, b) => a - b)
      const avg = values.reduce((sum, v) => sum + v, 0) / values.length
      const p95Index = Math.floor(sorted.length * 0.95)
      const p95 = sorted[p95Index] || sorted[sorted.length - 1] || 0

      histogramStats[key] = { values, avg, p95 }
    }

    return {
      counters: Object.fromEntries(this.counters),
      gauges: Object.fromEntries(this.gauges),
      histograms: histogramStats,
    }
  }

  /**
   * Clear all metrics
   */
  reset(): void {
    this.counters.clear()
    this.gauges.clear()
    this.histograms.clear()
  }

  private getKey(name: string, labels?: MetricLabels): string {
    if (!labels || Object.keys(labels).length === 0) {
      return name
    }
    const labelStr = Object.entries(labels)
      .map(([k, v]) => `${k}=${v}`)
      .join(',')
    return `${name}{${labelStr}}`
  }
}

export const metrics = new Metrics()
