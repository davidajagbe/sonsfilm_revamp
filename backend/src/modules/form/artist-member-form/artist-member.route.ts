import { Router } from 'express';
import * as service from './artist-membership-form.service';
// Assume auth middleware and multer for files

const router = Router();

router.post('/', async (req, res) => {  // Use multer for req.files
  try {
    const formData = req.body;  // Merge with file URLs after upload
    const form = await service.createArtistMembershipForm(formData);
    res.status(201).json(form);
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit artist membership form' });
  }
});

router.get('/email/:email', auth, async (req, res) => {
  try {
    const form = await service.findArtistMembershipFormByEmail(req.params.email);
    if (!form) return res.status(404).json({ error: 'Form not found' });
    res.json(form);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch form' });
  }
});

router.patch('/:id', auth, async (req, res) => {
  try {
    const form = await service.updateArtistMembershipForm(req.params.id, req.body);
    if (!form) return res.status(404).json({ error: 'Form not found' });
    res.json(form);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update form' });
  }
});

export default router;