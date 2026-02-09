import { Controller, Get } from '@nestjs/common';
import { HighlevelService } from './highlevel.service';

@Controller()
export class HighlevelController {
  constructor(private readonly highlevelService: HighlevelService) {}

  @Get()
  getHello(): string {
    return this.highlevelService.getHello();
  }
}
