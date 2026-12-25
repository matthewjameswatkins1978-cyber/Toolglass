import * as Bend from './upstream/bend2/bend.ts';
// No network, no CLI installation, no third-party packages; core checker and normalizer only.
globalThis.fetch = async () => { throw new Error('Network disabled for trials'); };
const file=process.argv[2];
try {
  const book=Bend.book_nil();
  await Bend.book_load(book,file,'',new Map());
  Bend.book_valid(book);
  if(book.hols>0)throw new Error('Open holes: '+book.hols);
  const open=Object.entries(book.tlds).filter(([name,def])=>def.$==='Def' && def.v===null && !def.i && !def.b);
  if(open.length)throw new Error('Open definitions: '+open.map(x=>x[0]).join(','));
  const main=book.tlds.main;
  console.log('CHECK PASS');
  if(main && main.v!==null)console.log(Bend.term_show(Bend.term_lower(Bend.term_snf(book,main.v))));
} catch(e){ console.error(e?.$==='Err'?Bend.err_show(e):e?.message??String(e)); process.exitCode=1; }
