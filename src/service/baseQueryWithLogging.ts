// import {ENV_NAME} from '@env';
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query';

/**
 * A custom baseQuery wrapper to handle centralized logging for all API requests.
 */
export const baseQueryWithLogging = (
  baseQuery: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError,
    {},
    FetchBaseQueryMeta
  >,
  baseUrl?: string, // Add baseUrl as an optional parameter
): BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  {},
  FetchBaseQueryMeta
> => {
  return async (args, api, extraOptions) => {
    const fullUrl = getFullUrl(args, baseUrl);

    // --- REQUEST LOGGING (immediately when request is made) ---
    console.groupCollapsed(
      `%c[RTK-Query] Request: ${api.endpoint}`,
      'color: #007bff;',
    );
    console.log('Base URL:', baseUrl || 'Not specified');
    console.log('Full URL 1:', fullUrl);

    if (typeof args !== 'string') {
      const request = {
        url: typeof args === 'object' ? args.url : args,
        method: typeof args === 'object' ? args.method : 'GET',
        body: args.body ? tryParseJson(args.body) : undefined,
      };

      console.log('Endpoint:', request);
      console.log('Method:', request.method);
      if (request.body) console.log('Body:', request.body);
    } else {
      console.log('Endpoint:', args);
      console.log('Method:', 'GET');
    }
    console.groupEnd();

    // Make the actual request
    const result = await baseQuery(args, api, extraOptions);

    // --- RESPONSE LOGGING (when response arrives) ---
    const {meta} = result;
    const response = meta?.response;

    if (result.error) {
      console.groupCollapsed(
        `%c[RTK-Query] Response ERROR: ${api.endpoint}`,
        'color: #dc3545;',
      );
      console.log('Base URL:', baseUrl || 'Not specified');
      console.log('Full URL 2:', fullUrl);
      if (response) {
        console.log('Status:', `${response.status} ${response.statusText}`);
        console.log('Headers:', headersToObject(response.headers));
      }
      console.error('Error Details:', result.error);
      console.groupEnd();
    } else {
      console.groupCollapsed(
        `%c[RTK-Query] Response OK: ${api.endpoint}`,
        'color: #28a745;',
      );
      console.log('Base URL:', baseUrl || 'Not specified');
      console.log('Full URL 3:', fullUrl);
      if (response) {
        console.log('Status:', `${response.status} ${response.statusText}`);
        console.log('Headers:', headersToObject(response.headers));
      }
      console.log('Data:', result.data);
      console.groupEnd();
    }

    return result;
  };
};

// Helper function to construct full URL
function getFullUrl(args: string | FetchArgs, baseUrl?: string): string {
  if (typeof args === 'string') {
    return baseUrl ? `${baseUrl}${args}` : args;
  } else {
    const endpoint = typeof args.url === 'string' ? args.url : '';
    return baseUrl ? `${baseUrl}${endpoint}` : endpoint;
  }
}

// Helper function to safely parse JSON
function tryParseJson(str: string): any {
  try {
    return JSON.parse(str);
  } catch {
    return str;
  }
}

// Helper to convert Headers object to a plain object
function headersToObject(headers: Headers): Record<string, string> {
  const obj: Record<string, string> = {};
  headers.forEach((value, key) => {
    obj[key] = value;
  });
  return obj;
}
