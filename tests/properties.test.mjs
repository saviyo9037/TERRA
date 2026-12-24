import assert from 'node:assert/strict';
import test from 'node:test';
import {emptyFilters,filterProperties,formatPrice,properties} from '../lib/properties.ts';
test('returns complete catalog with no filters',()=>assert.equal(filterProperties(emptyFilters,'featured').length,3));
test('combines city and property type',()=>assert.deepEqual(filterProperties({location:'Kochi',type:'Apartment',budget:''},'featured').map(p=>p.id),['waterline']));
test('matches budget and handles empty results',()=>{assert.equal(filterProperties({...emptyFilters,budget:'2'},'featured').length,1);assert.equal(filterProperties({location:'Munnar',type:'',budget:'2'},'featured').length,0)});
test('sorts ascending and descending without mutating featured order',()=>{assert.deepEqual(filterProperties(emptyFilters,'low').map(p=>p.price),[1.85,2.45,3.25]);assert.deepEqual(filterProperties(emptyFilters,'high').map(p=>p.price),[3.25,2.45,1.85]);assert.equal(properties[0].id,'courtyard')});
test('displays consistent currency',()=>assert.equal(formatPrice(properties[0]),'₹3.25 Cr'));
