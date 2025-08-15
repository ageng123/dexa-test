import * as winston from 'winston';
import { consoleFormat, levels, isProd } from './logging.config';
import { RabbitMQTransport } from './rabbitmq.transport';

export const appLogger = winston.createLogger({
    level: process.env.LOG_LEVEL || (isProd ? 'info' : 'debug'),
    levels,
    transports: [
        new winston.transports.Console({ format: consoleFormat }),
        new RabbitMQTransport({
            url: process.env.AMQP_URL || 'amqp://guest:guest@localhost:5672',
            exchange: process.env.LOG_EXCHANGE || 'logs.topic',
            routingKey: process.env.LOG_ROUTING_KEY || 'app.log',
            exchangeType: 'topic',
        }),
    ],
    exceptionHandlers: [
        new winston.transports.Console({ format: consoleFormat }),
    ],
    rejectionHandlers: [
        new winston.transports.Console({ format: consoleFormat }),
    ],
});
