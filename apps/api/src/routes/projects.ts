import { Router } from 'express';
import { VideoProject, VideoSegment, MotionElement } from '@mindall/shared';
import { prisma } from '../lib/prisma';

const router = Router();

// Get all projects
router.get('/', async (req, res) => {
  try {
    const profileId = req.query.profileId as string;
    const projects = await prisma.videoProject.findMany({
      where: profileId ? { profileId } : undefined,
      include: {
        profile: {
          include: {
            brandIdentity: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// Get project by ID
router.get('/:id', async (req, res) => {
  try {
    const project = await prisma.videoProject.findUnique({
      where: { id: req.params.id },
      include: {
        profile: {
          include: {
            brandIdentity: true,
          },
        },
        segments: {
          orderBy: {
            order: 'asc',
          },
          include: {
            motionElements: true,
          },
        },
        motionElements: true,
      },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// Create project
router.post('/', async (req, res) => {
  try {
    const { profileId, title, description, sourceVideoUrl, duration } = req.body;

    if (!profileId || !title || !sourceVideoUrl) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Verify profile exists
    const profile = await prisma.profile.findUnique({
      where: { id: profileId },
    });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const project = await prisma.videoProject.create({
      data: {
        profileId,
        title,
        description,
        sourceVideoUrl,
        duration: duration || 0,
        status: 'draft',
      },
      include: {
        profile: {
          include: {
            brandIdentity: true,
          },
        },
      },
    });

    res.status(201).json(project);
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// Update project
router.put('/:id', async (req, res) => {
  try {
    const { title, description, sourceVideoUrl, duration, status } = req.body;

    const project = await prisma.videoProject.findUnique({
      where: { id: req.params.id },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const updated = await prisma.videoProject.update({
      where: { id: req.params.id },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(sourceVideoUrl && { sourceVideoUrl }),
        ...(duration !== undefined && { duration }),
        ...(status && { status }),
      },
      include: {
        profile: {
          include: {
            brandIdentity: true,
          },
        },
      },
    });

    res.json(updated);
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// Add segment to project
router.post('/:id/segments', async (req, res) => {
  try {
    const { startTime, endTime, order } = req.body;

    if (startTime === undefined || endTime === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Verify project exists
    const project = await prisma.videoProject.findUnique({
      where: { id: req.params.id },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Get current segment count for default order
    const segmentCount = await prisma.videoSegment.count({
      where: { projectId: req.params.id },
    });

    const segment = await prisma.videoSegment.create({
      data: {
        projectId: req.params.id,
        startTime,
        endTime,
        order: order !== undefined ? order : segmentCount,
      },
    });

    res.status(201).json(segment);
  } catch (error) {
    console.error('Error creating segment:', error);
    res.status(500).json({ error: 'Failed to create segment' });
  }
});

// Add motion element to segment
router.post('/segments/:segmentId/elements', async (req, res) => {
  try {
    const { type, content, position, style, startTime, duration } = req.body;

    if (!type || !content || !position) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Verify segment exists and get projectId
    const segment = await prisma.videoSegment.findUnique({
      where: { id: req.params.segmentId },
      include: {
        project: true,
      },
    });

    if (!segment) {
      return res.status(404).json({ error: 'Segment not found' });
    }

    const element = await prisma.motionElement.create({
      data: {
        segmentId: req.params.segmentId,
        projectId: segment.projectId,
        type,
        content,
        positionX: position.x,
        positionY: position.y,
        fontSize: style?.fontSize,
        color: style?.color,
        fontFamily: style?.fontFamily,
        animation: style?.animation,
        opacity: style?.opacity,
        startTime: startTime || 0,
        duration: duration || 3,
      },
    });

    // Convert back to shared type format
    const elementResponse: MotionElement = {
      id: element.id,
      segmentId: element.segmentId,
      type: element.type as any,
      content: element.content,
      position: { x: element.positionX, y: element.positionY },
      style: {
        fontSize: element.fontSize || undefined,
        color: element.color || undefined,
        fontFamily: element.fontFamily || undefined,
        animation: element.animation || undefined,
        opacity: element.opacity || undefined,
      },
      startTime: element.startTime,
      duration: element.duration,
    };

    res.status(201).json(elementResponse);
  } catch (error) {
    console.error('Error creating motion element:', error);
    res.status(500).json({ error: 'Failed to create motion element' });
  }
});

// Get segments for project
router.get('/:id/segments', async (req, res) => {
  try {
    const segments = await prisma.videoSegment.findMany({
      where: { projectId: req.params.id },
      orderBy: {
        order: 'asc',
      },
    });
    res.json(segments);
  } catch (error) {
    console.error('Error fetching segments:', error);
    res.status(500).json({ error: 'Failed to fetch segments' });
  }
});

// Get motion elements for segment
router.get('/segments/:segmentId/elements', async (req, res) => {
  try {
    const elements = await prisma.motionElement.findMany({
      where: { segmentId: req.params.segmentId },
    });

    // Convert to shared type format
    const elementsResponse: MotionElement[] = elements.map((e) => ({
      id: e.id,
      segmentId: e.segmentId,
      type: e.type as any,
      content: e.content,
      position: { x: e.positionX, y: e.positionY },
      style: {
        fontSize: e.fontSize || undefined,
        color: e.color || undefined,
        fontFamily: e.fontFamily || undefined,
        animation: e.animation || undefined,
        opacity: e.opacity || undefined,
      },
      startTime: e.startTime,
      duration: e.duration,
    }));

    res.json(elementsResponse);
  } catch (error) {
    console.error('Error fetching motion elements:', error);
    res.status(500).json({ error: 'Failed to fetch motion elements' });
  }
});

export { router as projectsRouter };
