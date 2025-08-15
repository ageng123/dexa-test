import {Logger, Module} from '@nestjs/common';
import { FileServiceController } from './file_service.controller';
import {FileService} from './file_service.service';
import {ConfigModule} from "@nestjs/config";

@Module({
  imports: [
      ConfigModule.forRoot({
        isGlobal: true,
      })
  ],
  controllers: [FileServiceController],
  providers: [FileService, Logger],
})
export class FileServiceModule {}
