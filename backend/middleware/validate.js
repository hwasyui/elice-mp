export default function validate(schema) {
  return (req, res, next) => {
    const data = req.method === 'GET' ? req.query : req.body;
    const { error, value } = schema.validate(data, { abortEarly: false, stripUnknown: true });
    if (error) {
      return res.status(400).json({ error: 'Validation error', details: error.details.map(d => d.message) });
    }
    if (req.method === 'GET') req.query = value; else req.body = value;
    return next();
  };
}