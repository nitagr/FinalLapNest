import { Module } from '@nestjs/common';
import { HighlevelController } from './highlevel.controller';
import { HighlevelService } from './highlevel.service';

@Module({
  imports: [],
  controllers: [HighlevelController],
  providers: [HighlevelService],
})
export class HighlevelModule {}
