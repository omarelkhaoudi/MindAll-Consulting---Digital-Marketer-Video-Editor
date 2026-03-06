import { Router } from 'express';
import { Profile, BrandIdentity } from '@mindall/shared';
import { prisma } from '../lib/prisma';

const router = Router();

// Get all profiles
router.get('/', async (req, res) => {
  try {
    const profiles = await prisma.profile.findMany({
      include: {
        brandIdentity: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    res.json(profiles);
  } catch (error) {
    console.error('Error fetching profiles:', error);
    res.status(500).json({ error: 'Failed to fetch profiles' });
  }
});

// Get profile by ID
router.get('/:id', async (req, res) => {
  try {
    const profile = await prisma.profile.findUnique({
      where: { id: req.params.id },
      include: {
        brandIdentity: true,
      },
    });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Create profile
router.post('/', async (req, res) => {
  try {
    const { name, title, bio, avatar, brandIdentityId } = req.body;

    if (!name || !title || !brandIdentityId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Verify brand identity exists
    const brandIdentity = await prisma.brandIdentity.findUnique({
      where: { id: brandIdentityId },
    });

    if (!brandIdentity) {
      return res.status(404).json({ error: 'Brand identity not found' });
    }

    const profile = await prisma.profile.create({
      data: {
        name,
        title,
        bio: bio || '',
        avatar,
        brandIdentityId,
      },
      include: {
        brandIdentity: true,
      },
    });

    res.status(201).json(profile);
  } catch (error) {
    console.error('Error creating profile:', error);
    res.status(500).json({ error: 'Failed to create profile' });
  }
});

// Update profile
router.put('/:id', async (req, res) => {
  try {
    const { name, title, bio, avatar, brandIdentityId } = req.body;

    const profile = await prisma.profile.findUnique({
      where: { id: req.params.id },
    });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    // If brandIdentityId is being updated, verify it exists
    if (brandIdentityId) {
      const brandIdentity = await prisma.brandIdentity.findUnique({
        where: { id: brandIdentityId },
      });
      if (!brandIdentity) {
        return res.status(404).json({ error: 'Brand identity not found' });
      }
    }

    const updated = await prisma.profile.update({
      where: { id: req.params.id },
      data: {
        ...(name && { name }),
        ...(title && { title }),
        ...(bio !== undefined && { bio }),
        ...(avatar !== undefined && { avatar }),
        ...(brandIdentityId && { brandIdentityId }),
      },
      include: {
        brandIdentity: true,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Delete profile
router.delete('/:id', async (req, res) => {
  try {
    const profile = await prisma.profile.findUnique({
      where: { id: req.params.id },
    });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    await prisma.profile.delete({
      where: { id: req.params.id },
    });

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting profile:', error);
    res.status(500).json({ error: 'Failed to delete profile' });
  }
});

// Brand identities routes
router.get('/brand-identities/all', async (req, res) => {
  try {
    const brandIdentities = await prisma.brandIdentity.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    res.json(brandIdentities);
  } catch (error) {
    console.error('Error fetching brand identities:', error);
    res.status(500).json({ error: 'Failed to fetch brand identities' });
  }
});

router.post('/brand-identities', async (req, res) => {
  try {
    const { name, primaryColor, secondaryColor, logo, fontFamily, style } = req.body;

    if (!name || !primaryColor || !fontFamily || !style) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const brandIdentity = await prisma.brandIdentity.create({
      data: {
        name,
        primaryColor,
        secondaryColor: secondaryColor || primaryColor,
        logo,
        fontFamily,
        style,
      },
    });

    res.status(201).json(brandIdentity);
  } catch (error) {
    console.error('Error creating brand identity:', error);
    res.status(500).json({ error: 'Failed to create brand identity' });
  }
});

export { router as profilesRouter };
