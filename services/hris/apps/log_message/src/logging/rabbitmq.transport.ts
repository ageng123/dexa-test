import * as Transport from 'winston-transport';
import {
    AmqpConnectionManager,
    ChannelWrapper,
    connect,
} from 'amqp-connection-manager';
import { ConfirmChannel } from 'amqplib';

type RabbitOpts = {
    url?: string;            // amqp://guest:guest@localhost:5672
    exchange?: string;       // logs.topic
    routingKey?: string;     // app.log
    exchangeType?: 'topic' | 'fanout' | 'direct';
    persistent?: boolean;
};

export class RabbitMQTransport extends Transport {
    private conn!: AmqpConnectionManager;
    private channel!: ChannelWrapper;
    private readonly opts: Required<RabbitOpts>;

    constructor(opts: RabbitOpts = {}) {
        super();
        this.opts = {
            url: opts.url ?? 'amqp://guest:guest@localhost:5672',
            exchange: opts.exchange ?? 'logs.topic',
            routingKey: opts.routingKey ?? 'app.log',
            exchangeType: opts.exchangeType ?? 'topic',
            persistent: opts.persistent ?? true,
        };
        this.init();
    }

    private init() {
        this.conn = connect([this.opts.url]);
        this.channel = this.conn.createChannel({
            setup: async (ch: ConfirmChannel) => {
                await ch.assertExchange(this.opts.exchange, this.opts.exchangeType, {
                    durable: true,
                });
            },
        });
    }

    log(info: any, callback: () => void) {
        setImmediate(() => this.emit('logged', info));
        const payload = Buffer.from(JSON.stringify({
            ts: new Date().toISOString(),
            level: info.level,
            message: info.message,
            ...info, // includes meta/extras like requestId, userId, etc.
        }));
        this.channel
            .publish(this.opts.exchange, this.opts.routingKey, payload, {
                persistent: this.opts.persistent,
                contentType: 'application/json',
            })
            .catch(() => {/* swallow transport errors to not crash app */});
        callback();
    }
}
