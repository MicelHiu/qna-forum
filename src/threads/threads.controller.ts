import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { ThreadsService } from './threads.service';
import { CurrentUser } from 'src/auth/current-user.decorator';
import { JwtAuthGuard } from 'src/auth/jwt-auth-guard';
import { CreateThreadsDto } from './dto/create.dto';
import { UpdateThreadsDto } from './dto/update.dto';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('threads')
@Controller('threads')
export class ThreadsController {
  constructor(private readonly threadsService: ThreadsService) {}

  @Get()
  @ApiOperation({summary: 'list all threads from all users'})
  @ApiResponse({ status: 200, description: 'List of threads' })
  getAllThreads() {
    return this.threadsService.getAllThreads();
  }

  // must be declared before ':id', otherwise "my-threads" is matched as an id
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('my-threads')
  @ApiOperation({summary: 'list threads belonging to the currently logged-in user'})
  @ApiResponse({ status: 200, description: 'List of the logged-in user threads' })
  @ApiResponse({ status: 401, description: 'Missing or invalid token' })
  getMyThreads(@CurrentUser() user: {sub: string}) {
    return this.threadsService.getMyThreads(user.sub);
  }

  @Get(':id')
  @ApiOperation({summary: 'View details of a specific thread by its ID.'})
  @ApiParam({ name: 'id', description: 'threads id' })
  @ApiResponse({ status: 200, description: 'Thread detail' })
  @ApiResponse({ status: 404, description: 'Thread not found' })
  getThreadsById(@Param('id') id:string) {
    return this.threadsService.getThreadsById(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  @ApiOperation({summary: 'create a new thread/question'})
  @ApiResponse({ status: 201, description: 'Thread created' })
  @ApiResponse({ status: 400, description: 'Validation error (empty or invalid input)' })
  @ApiResponse({ status: 401, description: 'Missing or invalid token' })
  createThreads(@Body() dto: CreateThreadsDto, @CurrentUser() user: {sub: string}) {
    return this.threadsService.createThreads(dto, user.sub);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  @ApiOperation({summary: 'update the content of a thread (only accessible by the thread creator)'})
  @ApiParam({name: 'id', description: 'threads id'})
  @ApiResponse({ status: 200, description: 'Thread updated' })
  @ApiResponse({ status: 400, description: 'Validation error (empty or invalid input)' })
  @ApiResponse({ status: 401, description: 'Missing or invalid token' })
  @ApiResponse({ status: 403, description: 'Not the thread creator' })
  @ApiResponse({ status: 404, description: 'Thread not found' })
  updateThreads(@Param('id') id: string, @Body() dto: UpdateThreadsDto, @CurrentUser() user: {sub:string}) {
    return this.threadsService.updateThreads(dto, id, user.sub);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @ApiOperation({summary: 'delete a thread (only accessible by the thread creator)'})
  @ApiParam({name: 'id', description: 'threads id'})
  @ApiResponse({ status: 200, description: 'Thread deleted' })
  @ApiResponse({ status: 401, description: 'Missing or invalid token' })
  @ApiResponse({ status: 403, description: 'Not the thread creator' })
  @ApiResponse({ status: 404, description: 'Thread not found' })
  deleteThreads(@Param('id') id: string, @CurrentUser() user: {sub:string}) {
    return this.threadsService.deleteThreads(id, user.sub);
  }
}
