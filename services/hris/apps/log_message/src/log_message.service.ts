import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import {
  AmqpConnectionManager,
  ChannelWrapper,
  connect,
} from 'amqp-connection-manager';
import { ConfirmChannel, ConsumeMessage } from 'amqplib';

@Injectable()
export class LogMessageService implements OnModuleInit, OnModuleDestroy {
  private pool!: Pool;
  private conn!: AmqpConnectionManager;
  private channel!: ChannelWrapper;

  async onModuleInit() {
    this.pool = new Pool({
      host: process.env.PGHOST || 'localhost',
      port: +(process.env.PGPORT || 5434),
      user: process.env.PGUSER || 'logger',
      password: process.env.PGPASSWORD || 'loggerpw',
      database: process.env.PGDATABASE || 'logs',
    });

    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS app_logs (
        id bigserial PRIMARY KEY,
        ts timestamptz NOT NULL,
        level text NOT NULL,
        message text NOT NULL,
        service text,
        meta jsonb
      );
    `);

    this.conn = connect([process.env.AMQP_URL || 'amqp://guest:guest@localhost:5672']);
    this.channel = this.conn.createChannel({
      setup: async (ch: ConfirmChannel) => {
        const exchange = process.env.LOG_EXCHANGE || 'logs.topic';
        const routingKey = process.env.LOG_ROUTING_KEY || '#'; // consume all
        const queue = process.env.LOG_QUEUE || 'log.events';

        await ch.assertExchange(exchange, 'topic', { durable: true });
        await ch.assertQueue(queue, {
          durable: true,
          deadLetterExchange: `${exchange}.dlx`,
        });
        await ch.bindQueue(queue, exchange, routingKey);

        await ch.consume(queue, (msg) => this.handleMessage(ch, msg), {
          noAck: false,
        });
      },
    });
  }

  private async handleMessage(ch: ConfirmChannel, msg?: ConsumeMessage | null) {
    if (!msg) return;
    try {
      const data = JSON.parse(msg.content.toString());

      await this.pool.query(
          `INSERT INTO app_logs (ts, level, message, service, meta)
         VALUES ($1, $2, $3, $4, $5)`,
          [
            data.ts ?? new Date().toISOString(),
            data.level ?? 'info',
            data.message ?? '',
            data.service ?? data.context ?? null,
            JSON.stringify(data.meta ?? data) // keep all extras
          ],
      );

      ch.ack(msg);
    } catch (e) {
      // Poison message? send to DLX by rejecting without requeue:
      ch.nack(msg, false, false);
    }
  }

  async onModuleDestroy() {
    await this.pool.end().catch(() => {});
    await this.channel?.close().catch(() => {});
    await this.conn?.close().catch(() => {});
  }
}
