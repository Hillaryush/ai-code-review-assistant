import { Controller, Post, Get, Delete, Param, UseGuards, Request, UseInterceptors, UploadedFiles, UploadedFile } from '@nestjs/common';
import { FilesInterceptor, FileInterceptor } from '@nestjs/platform-express';
import { FilesService } from './files.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { v4 as uuidv4 } from 'uuid';

const storage = diskStorage({
  destination: process.env.UPLOAD_DIR || './uploads',
  filename: (_, file, cb) => cb(null, `${uuidv4()}${extname(file.originalname)}`),
});

@Controller('projects/:projectId/files')
@UseGuards(JwtAuthGuard)
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Get()
  findAll(@Param('projectId') projectId: string, @Request() req) {
    return this.filesService.findAll(projectId, req.user.sub);
  }

  @Get(':id/content')
  getContent(@Param('projectId') projectId: string, @Param('id') id: string, @Request() req) {
    return this.filesService.getContent(id, req.user.sub);
  }

  @Post('upload')
  @UseInterceptors(FilesInterceptor('files', 100, { storage }))
  uploadFiles(@UploadedFiles() files: Express.Multer.File[], @Param('projectId') projectId: string, @Request() req) {
    return this.filesService.saveFiles(files, projectId, req.user.sub);
  }

  @Post('upload-zip')
  @UseInterceptors(FileInterceptor('zip', { storage }))
  uploadZip(@UploadedFile() file: Express.Multer.File, @Param('projectId') projectId: string, @Request() req) {
    return this.filesService.extractAndSaveZip(file, projectId, req.user.sub);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.filesService.remove(id, req.user.sub);
  }
}
