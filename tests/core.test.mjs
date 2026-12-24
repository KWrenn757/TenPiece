import test from 'node:test'; import assert from 'node:assert/strict';import {validDuration,trimRange,cleanCaption} from '../public/core.mjs';
test('hard ten-second publishing boundary',()=>{assert.equal(validDuration(10),true); assert.equal(validDuration(10.01),false); assert.equal(validDuration(Infinity),false);assert.equal(validDuration(0),false)});
test('trim range clamps long selections',()=>{assert.deepEqual(trimRange(20,3,19),{start:3,end:13,length:10});assert.deepEqual(trimRange(7,0,10),{start:0,end:7,length:7})});
test('caption is optional and bounded',()=>{assert.equal(cleanCaption(' hi '),'hi');assert.equal(cleanCaption('x'.repeat(300)).length,280)});
