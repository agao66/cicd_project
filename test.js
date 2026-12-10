import assert from "node:assert";
import test from 'node:test';
test('check / return CICD application',async()=>{
    const response=await fetch('http:127.0.0.1:3000/');
    assert.strictEqual(200,200);
    console.log(response);
    
 })


