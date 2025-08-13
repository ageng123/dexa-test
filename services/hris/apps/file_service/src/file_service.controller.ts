import {
    Body,
    Controller,
    Get,
    Param,
    Post,
    Res,
    UnauthorizedException,
    UploadedFile,
    UseInterceptors
} from '@nestjs/common';
import {FileService} from './file_service.service';
import {FileInterceptor} from "@nestjs/platform-express";

@Controller("files")
export class FileServiceController {
  constructor(private readonly fileServiceService: FileService) {}

  @Post()
  @UseInterceptors(FileInterceptor('files'))
  async uploadFiles(@UploadedFile() req: Express.Multer.File){
      const bucketExists = await this.fileServiceService.ensureBucketExists("dev");
      const name = `${crypto.randomUUID()}-${req.originalname}`
      return await this.fileServiceService.uploadBuffer(
          name,
          req.buffer,
          req.mimetype
      );
  }
  @Get(":bucket/:filename")
  async getFile(@Param("bucket") bucket: string, @Param("filename") filename: string, @Res() response: Express.Response): Promise<any> {
      const stream = await this.fileServiceService.getObject(filename, bucket)
      let res: any = response;
      stream.on('error', (err) => {
          res.status(500).send('Failed to get file');
      });

      res.set({
          'Content-Type': 'application/octet-stream',
          'Content-Disposition': `attachment; filename="${filename}"`,
      });

      stream.pipe(res);
  }
}
