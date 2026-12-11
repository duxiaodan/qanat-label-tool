import {ASSET_BASE_URL, LOCAL_ASSETS, LOCAL_ASSET_PATTERN, LOCATION_BASE_URLS} from './asset_config.js';
export const LOCATIONS = Object.freeze({
  erbil: {name:'Erbil',crs:'EPSG:32638',originals:true},
  aleppo: {name:'Aleppo',crs:'EPSG:32637',originals:false},
  dezful: {name:'Dezful',crs:'EPSG:32639',originals:false},
  mashhad: {name:'Mashhad',crs:'EPSG:32640',originals:false},
  oman: {name:'Oman',crs:'EPSG:32640',originals:false},
  sinjar_mosul: {name:'Sinjar-Mosul',crs:'EPSG:32637',originals:false},
});
export function locationId(search) {
  const value=new URLSearchParams(search).get('location') || 'erbil';
  if(!Object.hasOwn(LOCATIONS,value)) throw new Error('Unknown location');
  return value;
}
export function locationAsset(id,name) {
  if(!Object.hasOwn(LOCATIONS,id) || typeof name!=='string' || name.startsWith('/') || name.includes('..') || /[:\\]/.test(name)) throw new Error('Invalid location asset');
  if(Object.hasOwn(LOCATION_BASE_URLS,id)) return new URL(`locations/${id}/${name}`, LOCATION_BASE_URLS[id]).href;
  const local = Object.hasOwn(LOCAL_ASSETS,name) ? LOCAL_ASSETS[name] : (LOCAL_ASSET_PATTERN && LOCAL_ASSET_PATTERN.test(name) ? name : null);
  if(local) return `locations/${id}/${local}`;
  const relative = `locations/${id}/${name}`;
  return ASSET_BASE_URL ? new URL(relative, ASSET_BASE_URL).href : relative;
}
export function boardFor(manifest) {
  return manifest.board || (manifest.swath.world_bounds.map(v=>Math.round(v)).join('_'));
}
