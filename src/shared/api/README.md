# API Configuration

## Overview
This directory contains all API-related code with centralized configuration for better maintainability and reusability.

## Structure

### `config.ts`
Centralized API configuration including:
- Base URL configuration
- All API endpoints
- Helper functions for URL building and query string generation

### `client.ts`
Axios-based HTTP client with:
- Automatic token injection
- Error handling (401 redirects)
- Request/response interceptors
- File upload support

### API Modules
- `auth.ts` - Authentication endpoints
- `offerings.ts` - Course/offering management
- `teachers.ts` - Teacher management
- `subjects.ts` - Subject management
- `sessions.ts` - Session management
- `payments.ts` - Payment processing

## Environment Variables

Create a `.env` file in the project root:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Environment
VITE_NODE_ENV=development
```

## Usage

### Basic API Call
```typescript
import { offeringsApi } from '@/shared/api';

// Get featured offerings
const courses = await offeringsApi.getFeaturedOfferings(6);

// Get offerings with filters
const filteredCourses = await offeringsApi.getOfferings({
  subject_id: 1,
  level: 'beginner',
  min_price: 100000,
  max_price: 500000
});
```

### Using Configuration Directly
```typescript
import { API_CONFIG, buildQueryString } from '@/shared/api';

// Build query string
const query = buildQueryString({ page: 1, limit: 10 });
// Result: "page=1&limit=10"

// Access endpoints
const loginUrl = API_CONFIG.ENDPOINTS.AUTH.LOGIN;
// Result: "/auth/login"
```

## Benefits

1. **Centralized Configuration**: All API endpoints in one place
2. **Type Safety**: Full TypeScript support
3. **Consistency**: Standardized error handling and response format
4. **Maintainability**: Easy to update endpoints and configuration
5. **Reusability**: Helper functions for common operations
6. **Environment Support**: Easy switching between dev/staging/prod

## Adding New Endpoints

1. Add the endpoint to `config.ts` under the appropriate section
2. Create the API function in the relevant module
3. Use the centralized configuration for consistency

Example:
```typescript
// In config.ts
CERTIFICATES: {
  LIST: '/certificates',
  CREATE: '/certificates',
  // ... other endpoints
}

// In certificates.ts
export const certificatesApi = {
  getCertificates: async (): Promise<Certificate[]> => {
    const response = await apiClient.get<ApiResponse<Certificate[]>>(API_CONFIG.ENDPOINTS.CERTIFICATES.LIST);
    return response.data;
  },
  // ... other functions
};
```
