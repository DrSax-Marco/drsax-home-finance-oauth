const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('drsax-theme.js','utf8');
function boot(saved,dark=true,blocked=false){
 const dataset={}, target={querySelector:()=>null,append(x){this.label=x}};
 const media={matches:dark,addEventListener(_,fn){this.change=fn}};
 const create=()=>({children:[],append(x){this.children.push(x)},addEventListener(_,fn){this.change=fn}});
 let stored=saved;
 vm.runInNewContext(source,{window:{matchMedia:()=>media},document:{documentElement:{dataset},readyState:'complete',querySelector:()=>target,createElement:create},localStorage:{getItem(){if(blocked)throw Error();return stored},setItem(k,v){if(blocked)throw Error();stored=v}}});
 return {dataset,media,select:target.label.children[0],stored:()=>stored};
}
test('default and invalid preference',()=>{for(const v of [null,'invalid','__proto__'])assert.equal(boot(v).dataset.drsaxTheme,'midnight')});
test('all four themes and persistence',()=>{const b=boot(null);for(const v of ['midnight','silver','obsidian','aurora']){b.select.value=v;b.select.change();assert.equal(b.dataset.drsaxTheme,v);assert.equal(b.stored(),v);assert.equal(boot(v).dataset.drsaxTheme,v)}});
test('auto reacts to OS and legacy removes override',()=>{const b=boot('auto',false);assert.equal(b.dataset.drsaxTheme,'silver');b.media.matches=true;b.media.change();assert.equal(b.dataset.drsaxTheme,'midnight');b.select.value='legacy';b.select.change();assert.equal(b.dataset.drsaxTheme,undefined)});
test('blocked storage does not prevent switching',()=>{const b=boot(null,true,true);b.select.value='aurora';b.select.change();assert.equal(b.dataset.drsaxTheme,'aurora')});
test('eleven module pages reference both assets exactly once',()=>{for(const p of ['dashboard','dao','drivepulse','finance','home-intelligence','media-center','pixel-ride-cam','pixel-timeline','thermal-intelligence','tools-labs','vehicle-intelligence']){const s=fs.readFileSync(p+'.html','utf8');for(const asset of ['drsax-liquid-glass.css','drsax-theme.js'])assert.equal(s.split(asset).length,2,p+' '+asset)}});
