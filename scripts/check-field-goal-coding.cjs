const assert=require('node:assert/strict');
const vm=require('node:vm');
const ts=require(process.cwd()+'/node_modules/typescript');
const manifest=require(process.cwd()+'/src/lessons/field-goal/coding-stages.json');
function boot(level){
 const events={},loops=[],sprites=[],motor=[],display=[]; let paused=false,hook=()=>{};
 const context={game:{createSprite(x,y){const s={x,y,deleted:false,d:1,move(n){this.x+=this.d*n},ifOnEdgeBounce(){if(this.x===0||this.x===4)this.d*=-1},isTouching(other){return !this.deleted&&!other.deleted&&this.x===other.x&&this.y===other.y},delete(){this.deleted=true}};sprites.push(s);return s},pause(){paused=true},resume(){paused=false}},basic:{forever(fn){loops.push(fn)},pause(ms){hook(ms)},showIcon(icon){display.push(icon)},clearScreen(){display.push('clear')},showString(s){display.push(s)},showNumber(n){display.push(n)}},input:{onButtonPressed(b,fn){events[b]=fn}},Button:{A:'A'},IconNames:{Yes:'yes',No:'no'},nezhaV2:{MotorPostion:{M1:'M1'},MovementDirection:{CW:'CW'},SportsMode:{Second:'seconds'},move(...args){motor.push(args);hook('motor')}}};
 vm.createContext(context);vm.runInContext(ts.transpile(manifest.stages[level-1].code),context);
 return {context,events,loops,sprites,motor,display,get paused(){return paused},set hook(fn){hook=fn},value(name){return vm.runInContext(name,context)}};
}
for(let level=1;level<=6;level++){
 const s=boot(level);assert.equal(s.value('score'),0);assert.equal(s.value('attemp'),5);assert.equal(s.value('move_delay'),150);
 if(level>=2){assert.deepEqual(s.sprites.map(p=>[p.x,p.y]),[[0,2],[2,2]])}
 if(level>=3){for(let i=0;i<20;i++){s.loops[0]();assert(s.sprites[0].x>=0&&s.sprites[0].x<=4)}}
}
for (const stage of manifest.stages) {
 assert(!/busy|game\.pause|game\.resume|basic\.clearScreen|attemp > 0/.test(stage.code), 'Keep the supplied code without extra guards or display commands');
}
for (const outcomes of [[true,true,true,true,true],[false,false,false,false,false],[true,false,true,false,true]]) {
 const s=boot(6); let expected=0;
 assert.equal(s.loops.length,2);
 outcomes.forEach((hit,index)=>{
  s.sprites[0].x=hit?2:0;
  s.events.A();
  if(hit) expected++;
  assert.equal(s.value('attemp'),4-index);
  assert.equal(s.value('score'),expected);
  assert.equal(s.value('move_delay'),150-expected*15);
 });
 assert.equal(s.motor.length,expected);
 s.motor.forEach(args=>assert.deepEqual(args,['M1',100,'CW',1,'seconds']));
 s.loops[1]();
 assert(s.sprites.every(sprite=>sprite.deleted));
 assert.deepEqual(s.display.slice(-2),['Game over',expected]);
 s.loops[1]();
 assert.equal(s.display.filter(value=>value==='Game over').length,2,'The supplied forever repeats the ending');
}
const floor=boot(6);vm.runInContext('move_delay=55',floor.context);floor.sprites[0].x=2;floor.events.A();assert.equal(floor.value('move_delay'),50);
console.log('PASS: supplied six-level structure, coordinates, movement, hit/miss scoring, attempts, speed floor, Nezha2 M1 command and repeated game-over loop. Stubbed runtime only.');
