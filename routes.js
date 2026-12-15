module.exports = function registerRoutes(app) {
  app.get('/api/:date?', (req, res) => {
    const value = req.params.date;
    const date = value === undefined
      ? new Date()
      : /^-?\d+$/.test(value) ? new Date(Number(value)) : new Date(value);

    if (Number.isNaN(date.getTime())) {
      return res.json({ error: 'Invalid Date' });
    }
    return res.json({ unix: date.getTime(), utc: date.toUTCString() });
  });
};
