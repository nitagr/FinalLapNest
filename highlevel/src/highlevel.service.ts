import { Injectable } from '@nestjs/common';

@Injectable()
export class HighlevelService {
  getHello(): string {
    return 'Hello World!';
  }
}
