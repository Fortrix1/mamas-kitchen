// api/works.js - Mama's Kitchen data endpoint

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Cache-Control', 'no-store')

  const BIN_URL = 'https://api.jsonbin.io/v3/b/6a482123f5f4af5e295c3098'
  const BIN_KEY = process.env.JSONBIN_KEY || ''

  try {
    const r = await fetch(BIN_URL + '/latest', {
      headers: {
        'X-Master-Key': BIN_KEY,
        'X-Bin-Meta': 'false'
      }
    })
    const d = await r.json()

    // Handle both possible data structures
    // Bot saves: {works, testimonials, logo}
    // But record might be nested differently
    const record = d.record || d

    res.status(200).json({
      works:        Array.isArray(record.works)        ? record.works        : [],
      testimonials: Array.isArray(record.testimonials) ? record.testimonials : [],
      logo:         record.logo || '',
      _raw:         record  // debug — remove later
    })
  } catch(e) {
    res.status(200).json({ works: [], testimonials: [], logo: '', error: e.message })
  }
}
