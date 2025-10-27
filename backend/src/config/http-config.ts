export const HTTPSTATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
} as const;

export type httpStatusCodeType = (typeof HTTPSTATUS)[keyof typeof HTTPSTATUS];

// typeof HTTPSTATUS => typescript see this like this internally ==> {
//    readonly OK: 200,
//    readonly CREATED: 201,
//    readonly BAD_REQUEST: 400,
//    readonly UNAUTHORIZED: 401,
//    readonly FORBIDDEN: 403,
//    readonly NOT_FOUND: 404,
//    readonly INTERNAL_SERVER_ERROR: 500,
// }

// keyof typeof HTTPSTATUS => typescript see this like this internally ==> OK | CREATED | BAD_REQUEST | UNAUTHORIZED | FORBIDDEN NOT_FOUND  |  INTERNAL_SERVER_ERROR

// (typeof HTTPSTATUS)[keyof typeof HTTPSTATUS] ==>  typescript see this like this internally ==> 200 | 201 | 400 | 401 | 403 | 404 | 500
