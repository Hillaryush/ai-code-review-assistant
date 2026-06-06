import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { File } from './entities/file.entity';
import { ProjectsService } from '../projects/projects.service';
import * as fs from 'fs';
import * as path from 'path';
import * as unzipper from 'unzipper';
import { v4 as uuidv4 } from 'uuid';

const LANGUAGE_MAP: Record<string, string> = {
  '.ts': 'typescript', '.tsx': 'tsx', '.js': 'javascript', '.jsx': 'jsx',
  '.py': 'python', '.java': 'java', '.go': 'go', '.rs': 'rust',
  '.cs': 'csharp', '.cpp': 'cpp', '.c': 'c', '.html': 'html',
  '.css': 'css', '.scss': 'scss', '.json': 'json', '.yaml': 'yaml',
  '.yml': 'yaml', '.md': 'markdown', '.sql': 'sql', '.sh': 'bash',
};

@Injectable()
export class FilesService {
  constructor(
    @InjectRepository(File) private repo: Repository<File>,
    private projectsService: ProjectsService,
  ) {}

  findAll(projectId: string, userId: string) {
    return this.repo.find({ where: { projectId }, order: { filename: 'ASC' } });
  }

  async getContent(id: string, userId: string) {
    const file = await this.repo.findOne({ where: { id } });
    if (!file) throw new NotFoundException();
    const content = fs.readFileSync(file.path, 'utf-8');
    return { ...file, content };
  }

  async saveFiles(files: Express.Multer.File[], projectId: string, userId: string) {
    await this.projectsService.findOne(projectId, userId);
    const saved = await Promise.all(
      files.map((f) => {
        const ext = path.extname(f.originalname).toLowerCase();
        const entity = this.repo.create({
          filename: f.originalname,
          path: f.path,
          mimeType: f.mimetype,
          size: f.size,
          language: LANGUAGE_MAP[ext] || 'plaintext',
          projectId,
        });
        return this.repo.save(entity);
      }),
    );
    return saved;
  }

  async extractAndSaveZip(file: Express.Multer.File, projectId: string, userId: string) {
    await this.projectsService.findOne(projectId, userId);
    const uploadDir = process.env.UPLOAD_DIR || './uploads';
    const extractDir = path.join(uploadDir, uuidv4());
    fs.mkdirSync(extractDir, { recursive: true });

    await fs.createReadStream(file.path).pipe(unzipper.Extract({ path: extractDir })).promise();

    const savedFiles: File[] = [];
    const walkDir = async (dir: string, base: string) => {
      const entries = fs.readdirSync(dir);
      for (const entry of entries) {
        const full = path.join(dir, entry);
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
          await walkDir(full, path.join(base, entry));
        } else {
          const ext = path.extname(entry).toLowerCase();
          const entity = this.repo.create({
            filename: path.join(base, entry),
            path: full,
            size: stat.size,
            language: LANGUAGE_MAP[ext] || 'plaintext',
            projectId,
          });
          savedFiles.push(await this.repo.save(entity));
        }
      }
    };

    await walkDir(extractDir, '');
    fs.unlinkSync(file.path);
    return savedFiles;
  }

  async remove(id: string, userId: string) {
    const file = await this.repo.findOne({ where: { id } });
    if (!file) throw new NotFoundException();
    if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
    await this.repo.remove(file);
  }
}
