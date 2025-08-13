// src/common/interceptors/response.interceptor.ts
import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const ctx = context.switchToHttp();
        const response = ctx.getResponse();
        const statusCode = response.statusCode;

        return next.handle().pipe(
            map((originalData) => {
                return {
                    success: statusCode >= 200 && statusCode < 300,
                    message: this.getDefaultMessage(statusCode),
                    statusCode,
                    errorTitle: statusCode >= 400 ? this.getErrorTitle(statusCode) : null,
                    data: this.serialize(originalData),
                };
            }),
        );
    }

    private serialize(value: any): any {
        if (value instanceof Date) {
            return value.toISOString();
        }
        if (typeof value === 'bigint') {
            return value.toString();
        }
        if (Array.isArray(value)) {
            return value.map((v) => this.serialize(v));
        }
        if (value && typeof value === 'object') {
            return Object.fromEntries(
                Object.entries(value).map(([k, v]) => [k, this.serialize(v)]),
            );
        }
        return value;
    }

    private getDefaultMessage(statusCode: number): string {
        if (statusCode >= 200 && statusCode < 300) return 'Request successful';
        if (statusCode >= 400 && statusCode < 500) return 'Client error occurred';
        if (statusCode >= 500) return 'Server error occurred';
        return '';
    }

    private getErrorTitle(statusCode: number): string {
        switch (statusCode) {
            case 400: return 'Bad Request';
            case 401: return 'Unauthorized';
            case 403: return 'Forbidden';
            case 404: return 'Not Found';
            case 500: return 'Internal Server Error';
            default: return 'Error';
        }
    }
}
