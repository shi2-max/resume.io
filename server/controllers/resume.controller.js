import Resume from '../models/Resume.js'

const ownedResume = (req, resume) => resume && resume.userId.toString() === req.user.id

export async function create(req, res, next) {
  try {
    const resume = await Resume.create({ ...req.body, userId: req.user.id })
    res.status(201).json(resume)
  } catch (error) { next(error) }
}

export async function list(req, res, next) {
  try {
    res.json(await Resume.find({ userId: req.user.id }).sort({ updatedAt: -1 }))
  } catch (error) { next(error) }
}

export async function get(req, res, next) {
  try {
    const resume = await Resume.findById(req.params.id)
    if (!ownedResume(req, resume)) return res.status(404).json({ error: 'Resume not found' })
    res.json(resume)
  } catch (error) { next(error) }
}

export async function update(req, res, next) {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true, runValidators: true },
    )
    if (!resume) return res.status(404).json({ error: 'Resume not found' })
    res.json(resume)
  } catch (error) { next(error) }
}

export async function remove(req, res, next) {
  try {
    const resume = await Resume.findOneAndDelete({ _id: req.params.id, userId: req.user.id })
    if (!resume) return res.status(404).json({ error: 'Resume not found' })
    res.status(204).send()
  } catch (error) { next(error) }
}

export async function duplicate(req, res, next) {
  try {
    const source = await Resume.findOne({ _id: req.params.id, userId: req.user.id })
    if (!source) return res.status(404).json({ error: 'Resume not found' })
    const copy = await Resume.create({
      ...source.toObject(),
      _id: undefined,
      resumeTitle: `${source.resumeTitle} Copy`,
      userId: req.user.id,
    })
    res.status(201).json(copy)
  } catch (error) { next(error) }
}
