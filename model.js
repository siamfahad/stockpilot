export const categories = ['Sheet goods','Edgebanding','Hardware','Adhesives','Finishing','Tools'];
export const demoItems = [
 {id:'SP-001',name:'White melamine panel',category:'Sheet goods',location:'A-01',quantity:142,minimum:40,cost:48.50,unit:'sheet'},
 {id:'SP-002',name:'Birch plywood 18 mm',category:'Sheet goods',location:'A-04',quantity:84,minimum:25,cost:78.00,unit:'sheet'},
 {id:'SP-003',name:'Natural oak edging',category:'Edgebanding',location:'B-02',quantity:9,minimum:15,cost:62.00,unit:'roll'},
 {id:'SP-004',name:'Soft-close hinge',category:'Hardware',location:'C-12',quantity:240,minimum:60,cost:4.75,unit:'piece'},
 {id:'SP-005',name:'PUR hot-melt adhesive',category:'Adhesives',location:'D-01',quantity:5,minimum:10,cost:129.00,unit:'bag'},
 {id:'SP-006',name:'Matte black laminate',category:'Sheet goods',location:'A-07',quantity:36,minimum:12,cost:95.00,unit:'sheet'},
 {id:'SP-007',name:'Drawer slide 450 mm',category:'Hardware',location:'C-03',quantity:0,minimum:20,cost:12.50,unit:'pair'},
 {id:'SP-008',name:'Clear satin lacquer',category:'Finishing',location:'D-04',quantity:24,minimum:8,cost:42.50,unit:'can'},
 {id:'SP-009',name:'Carbide router bit',category:'Tools',location:'E-02',quantity:18,minimum:5,cost:38.00,unit:'piece'},
 {id:'SP-010',name:'White ABS edging',category:'Edgebanding',location:'B-01',quantity:54,minimum:15,cost:31.50,unit:'roll'},
 {id:'SP-011',name:'MDF 19 mm',category:'Sheet goods',location:'A-03',quantity:62,minimum:30,cost:39.50,unit:'sheet'},
 {id:'SP-012',name:'Euro cabinet screw',category:'Hardware',location:'C-08',quantity:380,minimum:100,cost:0.18,unit:'piece'}
];
export const status = item => item.quantity === 0 ? 'Out of stock' : item.quantity <= item.minimum ? 'Low stock' : 'In stock';
export const value = item => Math.round(item.quantity * item.cost * 100) / 100;
export const totals = items => ({
  skus:items.length, units:items.reduce((n,i)=>n+i.quantity,0),
  value:items.reduce((n,i)=>n+value(i),0), alerts:items.filter(i=>status(i)!=='In stock').length
});
export function validateItem(item, existing = [], editingId = null) {
  if (!item.id || !/^[a-z0-9_-]{1,30}$/i.test(item.id)) return 'Enter a SKU using letters, numbers, hyphens or underscores.';
  if (!item.name.trim() || item.name.length > 100) return 'Enter a name of up to 100 characters.';
  if (!categories.includes(item.category)) return 'Select a valid category.';
  if (!item.location.trim() || item.location.length > 30 || !item.unit.trim() || item.unit.length > 20) return 'Enter a valid location and unit.';
  if (!Number.isSafeInteger(item.quantity)||item.quantity<0||item.quantity>1000000||!Number.isSafeInteger(item.minimum)||item.minimum<0||item.minimum>1000000) return 'Stock and threshold must be whole numbers from 0 to 1,000,000.';
  if (!Number.isFinite(item.cost)||item.cost<0||item.cost>1000000) return 'Enter a valid cost from 0 to 1,000,000.';
  if (existing.some(i=>i.id.toLowerCase()===item.id.toLowerCase()&&i.id!==editingId)) return 'That SKU already exists.';
  return '';
}
export function csv(items) {
  const clean = v => { let s=String(v); if (/^[\t\r\n =+@-]/.test(s))s="'"+s; return '"'+s.replaceAll('"','""')+'"'; };
  return [['SKU','Name','Category','Location','Quantity','Reorder point','Unit cost','Unit','Status'],...items.map(i=>[i.id,i.name,i.category,i.location,i.quantity,i.minimum,i.cost,i.unit,status(i)])].map(row=>row.map(clean).join(',')).join('\r\n');
}
