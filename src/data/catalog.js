import {themes as packs} from "./packs.js";
import {premiumPacks} from "./premiumPacks.js";
import {loadCustomThemes} from "./customThemes.js";
function build(){const custom=loadCustomThemes();const classic=packs.map(t=>t.id==="jade"?{...t,name:"Jade — Classique"}:t);const list=[...premiumPacks,...classic,...custom];return {list,byId:Object.fromEntries(list.map(t=>[t.id,t]))};}
let cache=build();
export function refreshThemes(){cache=build();return cache.list;}
export function getThemes(){return cache.list;}
export function getThemesById(){return cache.byId;}
export const routes=[{id:"home",label:"Accueil"},{id:"collections",label:"Collections"},{id:"studio",label:"Studio"},{id:"mine",label:"Pour moi"}];
export const money=n=>new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}).format(n);
export const formats=[{id:"small",name:"Small"},{id:"medium",name:"Medium"},{id:"large",name:"Large"}];
export const commerce={
 mode:"live",
 contactEmail:"jphkkrysv@gmail.com",
 etsyUrl:"https://www.etsy.com/shop/SoftGlowIcons",
 instagramUrl:"https://www.instagram.com/snxcreart",
 tiktokUrl:"https://www.tiktok.com/@snx.studio1",
 etsyListings:{
  "brume":{url:"https://www.etsy.com/fr/listing/4585560770/brume-100-icones-iphone-pastel-sauge-et",price:3.60},
  "galet":{url:"https://www.etsy.com/fr/listing/4585551187/galet-100-icones-iphone-beige-et-gris",price:3.60},
  "amethyste":{url:"https://www.etsy.com/fr/listing/4585568591/amethyste-opale-150-icones-iphone-violet",price:7.20},
  "saphir":{url:"https://www.etsy.com/fr/listing/4585570434/saphir-perle-150-icones-iphone-bleu",price:7.20},
  "jade-premium":{url:"https://www.etsy.com/fr/listing/4585562153/jade-imperial-150-icones-iphone-vert",price:7.20}
 },
 legalOwner:"SnX-StuDiO KIM",
 legalAddress:"Montpellier, France"
};
