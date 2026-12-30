const dates=['2026-10-28T16:00:00Z','2026-11-04T16:00:00Z'];
const cities=[['Vancouver','America/Vancouver'],['Seattle','America/Los_Angeles']];
console.log('Node',process.version,'ICU',process.versions.icu,'tz',process.versions.tz);
for(const date of dates)for(const [name,zone] of cities){
 const f=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'longOffset'});
 console.log(date,name,f.format(new Date(date)));
}
