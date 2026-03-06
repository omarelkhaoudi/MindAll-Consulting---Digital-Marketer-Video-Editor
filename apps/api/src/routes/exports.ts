import { Router } from 'express';
import { PLATFORM_SPECS, Platform, ExportJob } from '@mindall/shared';
import { exportVideo } from '../services/videoProcessor';
import { prisma } from '../lib/prisma';

const router = Router();

// Get all export jobs
router.get('/', async (req, res) => {
  try {
    const projectId = req.query.projectId as string;
    const jobs = await prisma.exportJob.findMany({
      where: projectId ? { projectId } : undefined,
      include: {
        project: {
          include: {
            profile: {
              include: {
                brandIdentity: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    res.json(jobs);
  } catch (error) {
    console.error('Error fetching export jobs:', error);
    res.status(500).json({ error: 'Failed to fetch export jobs' });
  }
});

// Get export job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await prisma.exportJob.findUnique({
      where: { id: req.params.id },
      include: {
        project: {
          include: {
            profile: {
              include: {
                brandIdentity: true,
              },
            },
          },
        },
      },
    });

    if (!job) {
      return res.status(404).json({ error: 'Export job not found' });
    }

    res.json(job);
  } catch (error) {
    console.error('Error fetching export job:', error);
    res.status(500).json({ error: 'Failed to fetch export job' });
  }
});

// Create export job
router.post('/', async (req, res) => {
  try {
    const { projectId, platform } = req.body;

    if (!projectId || !platform) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!PLATFORM_SPECS[platform as Platform]) {
      return res.status(400).json({ error: 'Invalid platform' });
    }

    // Verify project exists
    const project = await prisma.videoProject.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Create export job
    const job = await prisma.exportJob.create({
      data: {
        projectId,
        platform: platform as Platform,
        status: 'queued',
      },
    });

    // Start processing asynchronously
    exportVideo(job.id, projectId, platform as Platform)
      .then(async (outputUrl) => {
        await prisma.exportJob.update({
          where: { id: job.id },
          data: {
            status: 'completed',
            outputUrl,
            completedAt: new Date(),
          },
        });
      })
      .catch(async (error) => {
        await prisma.exportJob.update({
          where: { id: job.id },
          data: {
            status: 'failed',
            error: error.message,
            completedAt: new Date(),
          },
        });
      });

    res.status(201).json(job);
  } catch (error) {
    console.error('Error creating export job:', error);
    res.status(500).json({ error: 'Failed to create export job' });
  }
});

// Get platform specs
router.get('/platforms/specs', (req, res) => {
  res.json(PLATFORM_SPECS);
});

export { router as exportsRouter };
