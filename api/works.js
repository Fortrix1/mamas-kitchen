// api/works.js - Mama's Kitchen data endpoint

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Cache-Control', 'no-store')

  const BIN_URL = 'https://api.jsonbin.io/v3/b/6a4412b7da38895dfe17b1f7'
  const BIN_KEY = process.env.JSONBIN_KEY || ''

  try {
    const r = await fetch(BIN_URL + '/latest', { headers: { 'X-Master-Key': BIN_KEY } })
    const d = await r.json()
    res.status(200).json({
      works:        d.record?.works        || [],
      testimonials: d.record?.testimonials || [],
      logo:         d.record?.logo         || '',
    })
  } catch(e) {
    res.status(200).json({ works: [], testimonials: [], logo: '' })
  }
}
