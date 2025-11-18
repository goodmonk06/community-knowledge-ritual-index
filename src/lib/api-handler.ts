/**
 * API handler utilities for consistent error handling and logging
 */

import { NextRequest, NextResponse } from 'next/server'
import { toErrorResponse } from './errors'
import { logger } from './logger'
import { metrics } from './metrics'

export type ApiHandler<T = any> = (request: NextRequest, context?: any) => Promise<NextResponse<T>>

/**
 * Wrap an API handler with error handling, logging, and metrics
 */
export function withErrorHandling<T = any>(
  handler: ApiHandler<T>,
  options?: {
    logRequest?: boolean
    logResponse?: boolean
    metricName?: string
  }
): ApiHandler<T> {
  return async (request: NextRequest, context?: any) => {
    const startTime = Date.now()
    const method = request.method
    const url = request.url

    try {
      // Log request if enabled
      if (options?.logRequest) {
        logger.info('API Request', { method, url })
      }

      // Execute handler
      const response = await handler(request, context)

      // Record metrics
      const duration = Date.now() - startTime
      if (options?.metricName) {
        metrics.recordHistogram(`api.${options.metricName}.duration_ms`, duration, {
          method,
          status: response.status,
        })
        metrics.incrementCounter(`api.${options.metricName}.requests`, {
          method,
          status: response.status,
        })
      }

      // Log response if enabled
      if (options?.logResponse) {
        logger.info('API Response', { method, url, status: response.status, duration })
      }

      return response
    } catch (error) {
      // Log error
      logger.error('API Error', error, { method, url })

      // Record error metrics
      const duration = Date.now() - startTime
      if (options?.metricName) {
        metrics.recordHistogram(`api.${options.metricName}.duration_ms`, duration, {
          method,
          error: 'true',
        })
        metrics.incrementCounter(`api.${options.metricName}.errors`, { method })
      }

      // Convert to standardized error response
      const errorResponse = toErrorResponse(error)
      return NextResponse.json(errorResponse, {
        status: errorResponse.error.statusCode,
      })
    }
  }
}

/**
 * Helper to create JSON responses with consistent formatting
 */
export function jsonResponse<T>(data: T, status: number = 200): NextResponse<T> {
  return NextResponse.json(data, { status })
}

/**
 * Helper to create created (201) responses
 */
export function createdResponse<T>(data: T): NextResponse<T> {
  return NextResponse.json(data, { status: 201 })
}

/**
 * Helper to create no content (204) responses
 */
export function noContentResponse(): NextResponse {
  return new NextResponse(null, { status: 204 })
}
