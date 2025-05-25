import {handleAPIError} from '../../src/utils/handleAPIError';

type HttpMethod = <ResponseType = unknown>(
  url: RequestInfo,
  config?: RequestInit,
) => Promise<ResponseType>;

type HttpMethodWithBody = <ResponseType = unknown>(
  url: RequestInfo,
  body?: any,
  config?: RequestInit,
) => Promise<ResponseType>;

export type HttpClient = {
  get: HttpMethod;
  post: HttpMethodWithBody;
  put: HttpMethodWithBody;
  patch: HttpMethodWithBody;
  delete: HttpMethod;
};

export class HttpError extends Error {
  public url!: RequestInfo;
  public requestConfig!: RequestInit;
  public response!: Record<string, unknown> & {status: number};
  public rawResponse!: Response;
  public text!: string;
  public json: any = {};

  private constructor(message: string) {
    super(message);
    this.name = 'HttpError';
  }

  public static async build(
    url: RequestInfo,
    requestConfig: RequestInit,
    rawResponse: Response,
  ): Promise<HttpError> {
    const text = await rawResponse.text();
    const message = `${rawResponse.status} ${rawResponse.statusText}: ${text}`;
    const error = new HttpError(message);
    error.url = url;
    error.requestConfig = requestConfig;
    // converts the response into a plain object so it can be logged in the console and added to the DOM
    error.response = {
      headers: Object.fromEntries(rawResponse.headers),
      ok: rawResponse.ok,
      redirected: rawResponse.redirected,
      status: rawResponse.status,
      statusText: rawResponse.statusText,
      type: rawResponse.type,
      url: rawResponse.url,
    };
    error.text = text;
    try {
      error.json = JSON.parse(text);
    } catch {}

    return error;
  }

  public withPayload(payload: any): HttpError {
    this.json = payload;
    return this;
  }

  public logToConsole() {
    const {rawResponse, ...object} = this;
    console.error(this.name, object);
  }
}

const fetchWrapper = async <ResponseType = unknown>(
  url: RequestInfo,
  config: RequestInit & {body?: any},
  navigation?: any,
): Promise<ResponseType> => {
  const actualConfig: RequestInit = {
    ...config,
  };

  const isFormData = config.body instanceof FormData;

  if (config.body && !isFormData) {
    actualConfig.body = JSON.stringify(config.body);
  }
  try {
    const response = await fetch(url, {
      ...actualConfig,
    });

    if (!response.ok) {
      const error = await HttpError.build(url, actualConfig, response);
      error.logToConsole();
      handleAPIError(navigation, response);
      throw error;
    }

    const text = await response.text();
    try {
      const json = JSON.parse(text);
      return json;
    } catch {
      return text as unknown as ResponseType;
    }
  } catch (err: any) {
    //TODO error handling should also show toast message
    handleAPIError(navigation, err);
    throw err;
  }
};

const buildFetchWriteConfig = (
  method: 'POST' | 'PUT' | 'PATCH',
  body?: any,
  config?: RequestInit,
) => {
  const isFormData = body instanceof FormData;

  return {
    method,
    body,
    ...config,
    headers: {
      ...(body && !isFormData ? {'Content-Type': 'application/json'} : {}),
      ...(config && config.headers),
    },
  };
};

export function createHttpClient(
  baseUrl: RequestInfo,
  defaultHeaders: object = {},
  defaultConfig?: () => RequestInit,
  navigation?: any, // Pass navigation if available
): HttpClient {
  return {
    get: (url, config) =>
      fetchWrapper(
        `${baseUrl}${url}`,
        {
          method: 'GET',
          ...defaultConfig?.(),
          ...config,
          headers: Object.assign({}, defaultHeaders, config?.headers),
        },
        navigation,
      ),
    post: (url, body, config) =>
      fetchWrapper(
        `${baseUrl}${url}`,
        buildFetchWriteConfig('POST', body, {
          ...defaultConfig?.(),
          ...config,
          headers: Object.assign({}, defaultHeaders, config?.headers),
        }),
        navigation,
      ),
    put: (url, body, config) =>
      fetchWrapper(
        `${baseUrl}${url}`,
        buildFetchWriteConfig('PUT', body, {
          ...config,
          headers: Object.assign({}, defaultHeaders, config?.headers),
        }),
        navigation,
      ),
    patch: (url, body, config) =>
      fetchWrapper(
        `${baseUrl}${url}`,
        buildFetchWriteConfig('PATCH', body, {
          ...defaultConfig?.(),
          ...config,
          headers: Object.assign({}, defaultHeaders, config?.headers),
        }),
        navigation,
      ),
    delete: (url, config) =>
      fetchWrapper(
        `${baseUrl}${url}`,
        {
          method: 'DELETE',
          ...defaultConfig?.(),
          ...config,
          headers: Object.assign({}, defaultHeaders, config?.headers),
        },
        navigation,
      ),
  };
}
