import { neon } from '@neondatabase/serverless';
import { demoItems } from '../model.js';
export default async function handler(req,res) {
  if (req.method !== 'GET') { res.setHeader('Allow','GET'); return res.status(405).json({error:'Method not allowed'}); }
  if (!process.env.DATABASE_URL) { res.setHeader('Cache-Control','public, s-maxage=3600'); return res.status(200).json({items:demoItems,source:'bundled'}); }
  try {
    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql`SELECT id, name, category, location, quantity, minimum, cost::float8 AS cost, unit FROM inventory_catalog ORDER BY id LIMIT 100`;
    res.setHeader('Cache-Control','public, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({items:rows,source:'postgres'});
  } catch(error) {
    console.error('Catalog retrieval failed:', error.code || 'database error');
    return res.status(503).json({error:'Catalog temporarily unavailable'});
  }
}
