/**
 * Centralized error messages and constants
 * This ensures consistency across the application
 */

export enum ErrorCode {
  // Authentication errors (1xxx)
  INVALID_CREDENTIALS = 1001,
  SESSION_EXPIRED = 1002,
  UNAUTHORIZED = 1003,
  FORBIDDEN = 1004,
  
  // Network errors (2xxx)
  NETWORK_ERROR = 2001,
  TIMEOUT_ERROR = 2002,
  CONNECTION_REFUSED = 2003,
  
  // Validation errors (3xxx)
  VALIDATION_ERROR = 3001,
  REQUIRED_FIELD = 3002,
  INVALID_FORMAT = 3003,
  
  // Not found errors (4xxx)
  NOT_FOUND = 4001,
  SPECIES_NOT_FOUND = 4002,
  SITE_NOT_FOUND = 4003,
  USER_NOT_FOUND = 4004,
  
  // Server errors (5xxx)
  SERVER_ERROR = 5001,
  INTERNAL_ERROR = 5002,
  
  // Permission errors (6xxx)
  INSUFFICIENT_PERMISSIONS = 6001,
  ROLE_REQUIRED = 6002
}

export const ErrorMessages = {
  // Authentication
  INVALID_CREDENTIALS: 'Invalid employee ID or password. Please try again.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  FORBIDDEN: 'Access denied. You do not have permission to perform this action.',
  
  // Network
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  TIMEOUT_ERROR: 'Request timed out. Please try again.',
  CONNECTION_REFUSED: 'Unable to connect to server. Please try again later.',
  
  // Validation
  VALIDATION_ERROR: 'Please check the form for errors.',
  REQUIRED_FIELD: 'This field is required.',
  INVALID_FORMAT: 'Invalid format. Please check your input.',
  
  // Not found
  NOT_FOUND: 'The requested resource was not found.',
  SPECIES_NOT_FOUND: 'Species not found.',
  SITE_NOT_FOUND: 'Site not found.',
  USER_NOT_FOUND: 'User not found.',
  
  // Server
  SERVER_ERROR: 'Server error. Please try again later.',
  INTERNAL_ERROR: 'An internal error occurred. Please contact support.',
  
  // Permissions
  INSUFFICIENT_PERMISSIONS: 'You do not have sufficient permissions.',
  ROLE_REQUIRED: 'This action requires a specific role.',
  
  // Generic
  UNKNOWN_ERROR: 'An unknown error occurred. Please try again.',
  LOADING_ERROR: 'Failed to load data. Please try again.',
  SAVE_ERROR: 'Failed to save changes. Please try again.',
  DELETE_ERROR: 'Failed to delete. Please try again.',
}

export const SuccessMessages = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGOUT_SUCCESS: 'Logout successful!',
  SAVE_SUCCESS: 'Changes saved successfully!',
  DELETE_SUCCESS: 'Deleted successfully!',
  UPDATE_SUCCESS: 'Updated successfully!',
  CREATE_SUCCESS: 'Created successfully!',
}

// Helper function to get error message by code
export const getErrorMessage = (code: ErrorCode): string => {
  const messages: Record<ErrorCode, string> = {
    [ErrorCode.INVALID_CREDENTIALS]: ErrorMessages.INVALID_CREDENTIALS,
    [ErrorCode.SESSION_EXPIRED]: ErrorMessages.SESSION_EXPIRED,
    [ErrorCode.UNAUTHORIZED]: ErrorMessages.UNAUTHORIZED,
    [ErrorCode.FORBIDDEN]: ErrorMessages.FORBIDDEN,
    [ErrorCode.NETWORK_ERROR]: ErrorMessages.NETWORK_ERROR,
    [ErrorCode.TIMEOUT_ERROR]: ErrorMessages.TIMEOUT_ERROR,
    [ErrorCode.CONNECTION_REFUSED]: ErrorMessages.CONNECTION_REFUSED,
    [ErrorCode.VALIDATION_ERROR]: ErrorMessages.VALIDATION_ERROR,
    [ErrorCode.REQUIRED_FIELD]: ErrorMessages.REQUIRED_FIELD,
    [ErrorCode.INVALID_FORMAT]: ErrorMessages.INVALID_FORMAT,
    [ErrorCode.NOT_FOUND]: ErrorMessages.NOT_FOUND,
    [ErrorCode.SPECIES_NOT_FOUND]: ErrorMessages.SPECIES_NOT_FOUND,
    [ErrorCode.SITE_NOT_FOUND]: ErrorMessages.SITE_NOT_FOUND,
    [ErrorCode.USER_NOT_FOUND]: ErrorMessages.USER_NOT_FOUND,
    [ErrorCode.SERVER_ERROR]: ErrorMessages.SERVER_ERROR,
    [ErrorCode.INTERNAL_ERROR]: ErrorMessages.INTERNAL_ERROR,
    [ErrorCode.INSUFFICIENT_PERMISSIONS]: ErrorMessages.INSUFFICIENT_PERMISSIONS,
    [ErrorCode.ROLE_REQUIRED]: ErrorMessages.ROLE_REQUIRED,
  }
  
  return messages[code] || ErrorMessages.UNKNOWN_ERROR
}

