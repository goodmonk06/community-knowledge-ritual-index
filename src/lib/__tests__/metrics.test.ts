import { describe, it, expect, beforeEach } from '@jest/globals'
import { metrics } from '../metrics'

describe('Metrics', () => {
  beforeEach(() => {
    metrics.reset()
  })

  describe('incrementCounter', () => {
    it('should increment counter from 0', () => {
      metrics.incrementCounter('test.counter')
      const all = metrics.getAll()
      expect(all.counters['test.counter']).toBe(1)
    })

    it('should increment counter multiple times', () => {
      metrics.incrementCounter('test.counter')
      metrics.incrementCounter('test.counter')
      metrics.incrementCounter('test.counter', undefined, 3)
      const all = metrics.getAll()
      expect(all.counters['test.counter']).toBe(5)
    })

    it('should handle counter with labels', () => {
      metrics.incrementCounter('http.requests', { method: 'GET', status: 200 })
      metrics.incrementCounter('http.requests', { method: 'POST', status: 201 })
      const all = metrics.getAll()
      expect(all.counters['http.requests{method=GET,status=200}']).toBe(1)
      expect(all.counters['http.requests{method=POST,status=201}']).toBe(1)
    })
  })

  describe('setGauge', () => {
    it('should set gauge value', () => {
      metrics.setGauge('memory.usage', 1024)
      const all = metrics.getAll()
      expect(all.gauges['memory.usage']).toBe(1024)
    })

    it('should overwrite gauge value', () => {
      metrics.setGauge('memory.usage', 1024)
      metrics.setGauge('memory.usage', 2048)
      const all = metrics.getAll()
      expect(all.gauges['memory.usage']).toBe(2048)
    })

    it('should handle gauge with labels', () => {
      metrics.setGauge('queue.size', 10, { queue: 'emails' })
      metrics.setGauge('queue.size', 5, { queue: 'notifications' })
      const all = metrics.getAll()
      expect(all.gauges['queue.size{queue=emails}']).toBe(10)
      expect(all.gauges['queue.size{queue=notifications}']).toBe(5)
    })
  })

  describe('recordHistogram', () => {
    it('should record histogram values', () => {
      metrics.recordHistogram('response.time', 100)
      metrics.recordHistogram('response.time', 200)
      metrics.recordHistogram('response.time', 150)
      const all = metrics.getAll()
      expect(all.histograms['response.time'].values).toEqual([100, 200, 150])
      expect(all.histograms['response.time'].avg).toBe(150)
    })

    it('should calculate p95 correctly', () => {
      for (let i = 1; i <= 100; i++) {
        metrics.recordHistogram('latency', i)
      }
      const all = metrics.getAll()
      expect(all.histograms['latency'].p95).toBe(95)
    })

    it('should handle histogram with labels', () => {
      metrics.recordHistogram('db.query.time', 50, { table: 'users' })
      metrics.recordHistogram('db.query.time', 75, { table: 'users' })
      const all = metrics.getAll()
      expect(all.histograms['db.query.time{table=users}'].values).toEqual([50, 75])
    })
  })

  describe('measureTime', () => {
    it('should measure execution time of successful function', async () => {
      const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

      const result = await metrics.measureTime('test.operation', async () => {
        await delay(10)
        return 'success'
      })

      expect(result).toBe('success')
      const all = metrics.getAll()
      expect(all.histograms['test.operation.duration_ms']).toBeDefined()
      expect(all.histograms['test.operation.duration_ms'].values.length).toBe(1)
      expect(all.histograms['test.operation.duration_ms'].values[0]).toBeGreaterThan(0)
    })

    it('should measure execution time of failed function', async () => {
      const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

      await expect(
        metrics.measureTime('test.failing', async () => {
          await delay(10)
          throw new Error('Test error')
        })
      ).rejects.toThrow('Test error')

      const all = metrics.getAll()
      expect(all.histograms['test.failing.duration_ms{error=true}']).toBeDefined()
    })
  })

  describe('reset', () => {
    it('should clear all metrics', () => {
      metrics.incrementCounter('test.counter')
      metrics.setGauge('test.gauge', 100)
      metrics.recordHistogram('test.histogram', 50)

      metrics.reset()

      const all = metrics.getAll()
      expect(Object.keys(all.counters).length).toBe(0)
      expect(Object.keys(all.gauges).length).toBe(0)
      expect(Object.keys(all.histograms).length).toBe(0)
    })
  })
})
