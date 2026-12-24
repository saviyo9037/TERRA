export type PropertyType='Villa'|'Apartment'|'Retreat';
export interface Property { id:string; name:string; city:string; category:PropertyType; price:number; beds:number; baths:number; area:number; photo:number; tag:string; description:string; }
export const properties: readonly Property[] = [
  {id:'courtyard',name:'The Courtyard Villa',city:'Alappuzha',category:'Villa',price:3.25,beds:4,baths:4,area:3250,photo:0,tag:'Signature residence',description:'A tropical courtyard residence with an open living pavilion, shaded terraces and a private pool surrounded by lush greenery.'},
  {id:'waterline',name:'Waterline Residences',city:'Kochi',category:'Apartment',price:1.85,beds:3,baths:3,area:1860,photo:1,tag:'Waterfront living',description:'An airy waterfront apartment concept with panoramic glazing, a generous balcony and thoughtfully connected living spaces.'},
  {id:'ridge',name:'The Ridge Retreat',city:'Munnar',category:'Retreat',price:2.45,beds:3,baths:3,area:2480,photo:2,tag:'Hillside escape',description:'A quiet mountain retreat balancing natural timber, contemporary stone and expansive windows framing green hills.'}
];
export const formatPrice=(p:Property)=>'₹'+p.price.toFixed(2)+' Cr';
export type Filters={location:string;type:string;budget:string};
export type Sort='featured'|'low'|'high';
export const emptyFilters:Filters={location:'',type:'',budget:''};
export function filterProperties(filters:Filters,sort:Sort):Property[]{
 const result=properties.filter(p=>(!filters.location||p.city===filters.location)&&(!filters.type||p.category===filters.type)&&(!filters.budget||p.price<Number(filters.budget)));
 if(sort==='low')result.sort((a,b)=>a.price-b.price);
 if(sort==='high')result.sort((a,b)=>b.price-a.price);
 return result;
}
export const rooms=[['Living / Dining','An open living and dining space with natural light.'],['Kitchen','An integrated cooking area with worktop and storage.'],['Bedroom','A private, restful sleeping space.'],['Bathroom','A compact private bathroom.'],['Terrace','An outdoor extension of the living space.'],['Garden','Outdoor greenery and a quiet escape.']] as const;
