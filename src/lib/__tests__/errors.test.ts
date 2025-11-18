import { describe, it, expect } from '@jest/globals'
import {
  AppError,
  ValidationError,
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
  ConflictError,
  DatabaseError,
  toErrorResponse,
} from '../errors'

describe('Error Classes', () => {
  it('should create AppError with correct properties', () => {
    const error = new AppError('Test error', 500, 'TEST_ERROR')
    expect(error.message).toBe('Test error')
    expect(error.statusCode).toBe(500)
    expect(error.code).toBe('TEST_ERROR')
    expect(error.name).toBe('AppError')
  })

  it('should create ValidationError with 400 status', () => {
    const error = new ValidationError('Invalid input', { field: 'email' })
    expect(error.statusCode).toBe(400)
    expect(error.code).toBe('VALIDATION_ERROR')
    expect(error.details).toEqual({ field: 'email' })
  })

  it('should create NotFoundError with 404 status', () => {
    const error = new NotFoundError('User', '123')
    expect(error.statusCode).toBe(404)
    expect(error.code).toBe('NOT_FOUND')
    expect(error.message).toContain('User')
    expect(error.message).toContain('123')
  })

  it('should create UnauthorizedError with 401 status', () => {
    const error = new UnauthorizedError()
    expect(error.statusCode).toBe(401)
    expect(error.code).toBe('UNAUTHORIZED')
  })

  it('should create ForbiddenError with 403 status', () => {
    const error = new ForbiddenError()
    expect(error.statusCode).toBe(403)
    expect(error.code).toBe('FORBIDDEN')
  })

  it('should create ConflictError with 409 status', () => {
    const error = new ConflictError('Resource already exists')
    expect(error.statusCode).toBe(409)
    expect(error.code).toBe('CONFLICT')
  })

  it('should create DatabaseError with 500 status', () => {
    const originalError = new Error('DB connection failed')
    const error = new DatabaseError('Database operation failed', originalError)
    expect(error.statusCode).toBe(500)
    expect(error.code).toBe('DATABASE_ERROR')
    expect(error.originalError).toBe(originalError)
  })
})

describe('toErrorResponse', () => {
  it('should convert AppError to error response', () => {
    const error = new ValidationError('Invalid data', { field: 'name' })
    const response = toErrorResponse(error)

    expect(response.error.message).toBe('Invalid data')
    expect(response.error.code).toBe('VALIDATION_ERROR')
    expect(response.error.statusCode).toBe(400)
    expect(response.error.details).toEqual({ field: 'name' })
    expect(response.error.timestamp).toBeDefined()
  })

  it('should handle generic Error instances', () => {
    const error = new Error('Something went wrong')
    const response = toErrorResponse(error)

    expect(response.error.message).toBe('Something went wrong')
    expect(response.error.code).toBe('INTERNAL_SERVER_ERROR')
    expect(response.error.statusCode).toBe(500)
  })

  it('should handle Prisma P2002 (unique constraint) error', () => {
    const prismaError = { code: 'P2002', meta: { target: ['email'] } }
    const response = toErrorResponse(prismaError)

    expect(response.error.statusCode).toBe(409)
    expect(response.error.code).toBe('UNIQUE_CONSTRAINT_VIOLATION')
  })

  it('should handle Prisma P2025 (not found) error', () => {
    const prismaError = { code: 'P2025' }
    const response = toErrorResponse(prismaError)

    expect(response.error.statusCode).toBe(404)
    expect(response.error.code).toBe('NOT_FOUND')
  })

  it('should handle Zod validation errors', () => {
    const zodError = {
      name: 'ZodError',
      errors: [
        { path: ['title'], message: 'Required' },
        { path: ['email'], message: 'Invalid email' },
      ],
    }
    const response = toErrorResponse(zodError)

    expect(response.error.statusCode).toBe(400)
    expect(response.error.code).toBe('VALIDATION_ERROR')
    expect(response.error.details).toEqual(zodError.errors)
  })

  it('should handle unknown error types', () => {
    const response = toErrorResponse('string error')

    expect(response.error.statusCode).toBe(500)
    expect(response.error.code).toBe('INTERNAL_SERVER_ERROR')
    expect(response.error.message).toBe('An unexpected error occurred')
  })
})
