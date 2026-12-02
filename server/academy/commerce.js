import {fail} from '../security.js';
export function validateOffer(data,courseId) {
  const models=['paid_included','free_optional','bundle'];
  if(!data||!models.includes(data.model)||data.currency!=='BRL')fail(400,'Modelo comercial inválido.');
  if(!Array.isArray(data.items)||!data.items.length||data.items.length>20||data.items.some(id=>id!==courseId)||new Set(data.items).size!==data.items.length)fail(400,'A oferta contém curso indisponível ou duplicado.');
  if(data.model==='bundle'&&data.items.length<2)fail(400,'Um combo exige ao menos dois cursos distintos disponíveis.');
  for(const key of ['priceCents','certificatePriceCents'])if(!Number.isSafeInteger(data[key])||data[key]<0||data[key]>10000000)fail(400,'Preço inválido. Use centavos inteiros.');
  if(data.model==='free_optional'&&data.priceCents!==0)fail(400,'O conteúdo gratuito deve ter preço zero.');
  if(data.model==='paid_included'&&data.certificatePriceCents!==0)fail(400,'O certificado incluído não pode ser cobrado novamente.');
  return {model:data.model,currency:'BRL',items:[...data.items],priceCents:data.priceCents,certificatePriceCents:data.certificatePriceCents,status:'draft'};
}
export function quote(offer,coupon,time) {
  let total=offer.priceCents;
  if(coupon){
    if(!Number.isInteger(coupon.percent)||coupon.percent<1||coupon.percent>100||!Number.isSafeInteger(coupon.startsAt)||!Number.isSafeInteger(coupon.endsAt)||time<coupon.startsAt||time>=coupon.endsAt)fail(400,'Cupom inválido ou fora da vigência.');
    total-=Math.floor(total*coupon.percent/100);
  }
  return {currency:'BRL',subtotalCents:offer.priceCents,totalCents:total,certificateIncluded:offer.model==='paid_included',payable:false,reason:'Checkout não conectado. Esta cotação não cria cobrança nem matrícula.'};
}
