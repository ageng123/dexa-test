import { Injectable } from '@nestjs/common';
import * as Minio from 'minio';
@Injectable()
export class FileService {
  private bucket = "dev"
  private readonly minio: Minio.Client;
  constructor() {
    this.minio = new Minio.Client({
      endPoint: process.env.MINIO_ENDPOINT || "localhost",
      port: Number(process.env.MINIO_PORT) || 9080,
      useSSL: process.env.MINIO_SSL == "true",
      accessKey: process.env.MINIO_ACCESS_KEY,
      secretKey: process.env.MINIO_ACCESS_SECRET
    })
  }
  async ensureBucketExists(bucket?: string): Promise<void> {
    const exists = await this.minio.bucketExists(bucket || this.bucket).catch(() => false);
    if (!exists) {
      await this.minio.makeBucket(bucket || this.bucket, 'us-east-1');
    }
  }

  async uploadFile(objectName: string, filePath: string, bucket?: string): Promise<string> {
    await this.ensureBucketExists();
    await this.minio.fPutObject(bucket || this.bucket, objectName, filePath, {});
    return objectName;
  }

  async uploadBuffer(objectName: string, buffer: Buffer, mimeType: string, bucket?:string): Promise<string> {
    await this.ensureBucketExists();
    await this.minio.putObject(`${bucket || this.bucket}`, objectName, buffer, buffer.length , {
      'Content-Type': mimeType,
    });
    return objectName;
  }

  async deleteFile(objectName: string,  bucket?: string): Promise<void> {
    await this.minio.removeObject(bucket || this.bucket, objectName);
  }

  async getPresignedUrl(objectName: string, expirySeconds = 3600, bucket?: string): Promise<string> {
    return this.minio.presignedGetObject(bucket || this.bucket, objectName, expirySeconds);
  }
  async getObject(filename: string, bucket?: string ) {
    return this.minio.getObject(bucket || this.bucket, filename)
  }
  async deleteObject(filename: string, bucket?: string){
    return this.minio.removeObject(bucket || this.bucket, filename)
  }
}
