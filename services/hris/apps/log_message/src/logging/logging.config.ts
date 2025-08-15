import * as winston from 'winston';

export const levels = {
    error: 0,
    warn: 1,
    info: 2,
    http: 3,
    verbose: 4,
    debug: 5,
    silly: 6,
};

export const isProd = process.env.NODE_ENV === 'production';

export const consoleFormat = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
    winston.format.errors({ stack: true }),
    winston.format.colorize({ all: !isProd }),
    winston.format.printf((info) => {
        const { timestamp, level, message, stack, ...meta } = info;
        const extra = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
        return stack
            ? `${timestamp} [${level}] ${message} :: ${stack}${extra}`
            : `${timestamp} [${level}] ${message}${extra}`;
    }),
);
