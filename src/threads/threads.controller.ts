import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { ThreadsService } from './threads.service';
import { CurrentUser } from 'src/auth/current-user.decorator';
import { JwtAuthGuard } from 'src/auth/jwt-auth-guard';
import { CreateThreadsDto } from './dto/create.dto';
import { UpdateThreadsDto } from './dto/update.dto';

@UseGuards(JwtAuthGuard)
@Controller('threads')
export class ThreadsController {
  constructor(private readonly threadsService: ThreadsService) {}

  @Get()
  getAllThreads() {
    return this.threadsService.getAllThreads();
  }

  @Get('my-threads')
  getMyThreads(@CurrentUser() user: {sub: string}) {
    return this.threadsService.getMyThreads(user.sub);
  }

  @Post()
  createThreads(@Body() dto: CreateThreadsDto, @CurrentUser() user: {sub: string}) {
    return this.threadsService.createThreads(dto, user.sub);
  }

  @Put(':id')
  updateThreads(@Param('id') id: string, @Body() dto: UpdateThreadsDto, @CurrentUser() user: {sub:string}) {
    return this.threadsService.updateThreads(dto, id, user.sub);
  }

  @Delete(':id')
  deleteThreads(@Param('id') id: string, @CurrentUser() user: {sub:string}) {
    return this.threadsService.deleteThreads(id, user.sub);
  }
}
