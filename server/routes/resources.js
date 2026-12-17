import { Router } from 'express';
import Resource from '../models/Resource.js';
import auth from '../middleware/auth.js';
const router = Router();
const FIELDS = ['title', 'category', 'description', 'contactNumber', 'websiteLink'];
const pick = (body = {}) => Object.fromEntries(FIELDS.filter(f => f in body).map(f => [f, body[f]]));
const found = (res, doc) => doc ? res.json(doc) : res.status(404).json({ message: 'Resource not found' });
router.get('/', async (req, res) => {
  const { category, search } = req.query;
  const filter = {};
  if (category) filter.category = String(category);
  if (search) filter.title = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  res.json(await Resource.find(filter).sort('-dateAdded'));
});
router.get('/:id', async (req, res) => found(res, await Resource.findById(req.params.id)));
router.post('/', auth, async (req, res) => res.status(201).json(await Resource.create(pick(req.body))));
router.put('/:id', auth, async (req, res) =>
  found(res, await Resource.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true })));
router.delete('/:id', auth, async (req, res) => found(res, await Resource.findByIdAndDelete(req.params.id)));
export default router;
