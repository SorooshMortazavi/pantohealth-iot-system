import { Controller, Get, Post, Body, Param, Query, Patch, Delete } from '@nestjs/common';
import { XrayService } from '@app/xray/xray.service';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('signals')
@Controller('signals')
export class ApiController {
  constructor(private readonly xrayService: XrayService) {}

  @ApiOperation({ summary: 'List signals with optional filtering' })
  @ApiQuery({ name: 'deviceId', required: false })
  @ApiQuery({ name: 'from', required: false })
  @ApiQuery({ name: 'to', required: false })
  @ApiQuery({ name: 'skip', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'sort', required: false })
  @Get()
  list(
    @Query('deviceId') deviceId?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('skip') skip = '0',
    @Query('limit') limit = '50',
    @Query('sort') sort = '-createdAt',
  ) {
    const filter: any = {};
    if (deviceId) filter.deviceId = deviceId;
    if (from || to) {
      filter.time = {};
      if (from) filter.time.$gte = Number(from);
      if (to) filter.time.$lte = Number(to);
    }
    const sortObj = sort.startsWith('-') ? { [sort.slice(1)]: -1 } : { [sort]: 1 };
    return this.xrayService.findAll(filter, {
      skip: Number(skip),
      limit: Number(limit),
      sort: sortObj,
    });
  }

  @ApiOperation({ summary: 'Get a signal by id' })
  @Get(':id')
  get(@Param('id') id: string) {
    return this.xrayService.findOne(id);
  }

  @ApiOperation({ summary: 'Create a signal' })
  @Post()
  create(@Body() body: any) {
    return this.xrayService.create(body);
  }

  @ApiOperation({ summary: 'Update a signal' })
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.xrayService.update(id, body);
  }

  @ApiOperation({ summary: 'Delete a signal' })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.xrayService.remove(id);
  }
}
