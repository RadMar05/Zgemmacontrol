const auth=d=>d.username||d.password?{Authorization:'Basic '+btoa(`${d.username||'root'}:${d.password||''}`)}:{};
export async function testConnection(d){
 const url=`http://${d.host}:${d.port||80}/web/about`;
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),8000);
 try{
  const response=await fetch(url,{headers:auth(d),signal:controller.signal});
  if(!response.ok)return {ok:false,message:`Dekoder odpowiedział kodem HTTP ${response.status}.`};
  return {ok:true,message:'OpenWebif odpowiada. Połączenie z dekoderem działa.'};
 }catch(e){return {ok:false,message:e.name==='AbortError'?'Przekroczono czas oczekiwania.':'Brak odpowiedzi. Sprawdź adres i dostęp do sieci.'};}
 finally{clearTimeout(timer);}
}
