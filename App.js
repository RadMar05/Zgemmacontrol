import React, {useEffect, useState} from 'react';
import {NavigationContainer, DarkTheme, useFocusEffect} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StatusBar} from 'expo-status-bar';
import {View, Text, TouchableOpacity, ScrollView, TextInput, Alert, ActivityIndicator} from 'react-native';
import {loadDecoders, saveDecoders, removeDecoder} from './src/storage/decoders';
import {testConnection} from './src/services/enigma';

const Stack = createNativeStackNavigator();
const C = {bg:'#0B1220',panel:'#151F30',panel2:'#1C2A3D',text:'#F4F7FB',muted:'#91A0B5',accent:'#46D6B2',red:'#FF7777',line:'#28364B'};
const styles = {
  screen:{flex:1,backgroundColor:C.bg,padding:20},
  title:{color:C.text,fontSize:27,fontWeight:'800',marginBottom:6},
  subtitle:{color:C.muted,fontSize:14,marginBottom:22},
  card:{backgroundColor:C.panel,borderRadius:18,padding:17,marginBottom:13,borderWidth:1,borderColor:C.line},
  label:{color:C.muted,fontSize:12,marginBottom:7,fontWeight:'700'},
  input:{backgroundColor:C.panel2,borderRadius:12,padding:14,color:C.text,marginBottom:14,borderWidth:1,borderColor:C.line},
  button:{backgroundColor:C.accent,borderRadius:13,padding:15,alignItems:'center',marginTop:8},
  buttonText:{color:'#071712',fontWeight:'800',fontSize:15},
  secondary:{backgroundColor:C.panel2,borderRadius:13,padding:14,alignItems:'center',marginTop:8,borderWidth:1,borderColor:C.line},
  secondaryText:{color:C.text,fontWeight:'700'},
  row:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
  small:{color:C.muted,fontSize:12}
};
function Button({title,onPress,secondary=false}) { return <TouchableOpacity style={secondary?styles.secondary:styles.button} onPress={onPress}><Text style={secondary?styles.secondaryText:styles.buttonText}>{title}</Text></TouchableOpacity>; }
function Field({label,value,onChangeText,placeholder,secureTextEntry=false,keyboardType}) {return <><Text style={styles.label}>{label}</Text><TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#718096" secureTextEntry={secureTextEntry} keyboardType={keyboardType} autoCapitalize="none" style={styles.input}/></>;}
function Home({navigation}) {
 const [items,setItems]=useState([]);
 useFocusEffect(React.useCallback(()=>{
  let active=true;
  loadDecoders().then(data=>{if(active)setItems(data);});
  return ()=>{active=false;};
 },[]));
 const refresh=()=>loadDecoders().then(setItems);
 return <ScrollView style={styles.screen}>
  <Text style={styles.title}>ZgemmaControl</Text><Text style={styles.subtitle}>Twoje dekodery Enigma2 w jednym miejscu</Text>
  <View style={[styles.card,{backgroundColor:'#12352F',borderColor:'#1D6655'}]}>
   <Text style={{color:C.accent,fontSize:12,fontWeight:'800'}}>CENTRUM ZARZĄDZANIA</Text>
   <Text style={{color:C.text,fontSize:20,fontWeight:'800',marginTop:8}}>{items.length} {items.length===1?'dekoder':items.length>1?'dekodery':'dekoderów'}</Text>
   <Text style={{color:'#B6D8D0',marginTop:5}}>Dodaj urządzenia, aby rozpocząć.</Text>
  </View>
  {items.map(d=><TouchableOpacity key={d.id} style={styles.card} onPress={()=>navigation.navigate('Dekoder',{decoder:d})}>
   <View style={styles.row}><Text style={{color:C.text,fontSize:17,fontWeight:'800'}}>{d.name}</Text><Text style={{color:C.muted,fontSize:12}}>›</Text></View>
   <Text style={styles.small}>{d.host}:{d.port}  ·  {d.location||'Lokalizacja nieustawiona'}</Text>
  </TouchableOpacity>)}
  <Button title="＋  Dodaj dekoder" onPress={()=>navigation.navigate('Dodaj dekoder',{onSaved:refresh})}/>
 </ScrollView>;
}
function DecoderForm({navigation,route}) {
 const existing=route.params?.decoder;
 const [name,setName]=useState(existing?.name||'');
 const [host,setHost]=useState(existing?.host||'');
 const [port,setPort]=useState(String(existing?.port||80));
 const [username,setUsername]=useState(existing?.username||'root');
 const [password,setPassword]=useState('');
 const [location,setLocation]=useState(existing?.location||'');
 const [busy,setBusy]=useState(false);
 const save=async()=>{
  if(!name.trim()||!host.trim()){Alert.alert('Brak danych','Wpisz nazwę dekodera i adres IP lub host.');return;}
  const all=await loadDecoders();
  const id=existing?.id||String(Date.now());
  const item={id,name:name.trim(),host:host.trim(),port:Number(port)||80,username,password:password||existing?.password||'',location};
  await saveDecoders([...all.filter(x=>x.id!==id),item]);
  route.params?.onSaved?.();
  Alert.alert('Zapisano','Dekoder został zapisany na tym urządzeniu.',[{text:'OK',onPress:()=>navigation.popToTop()}]);
 };
 const check=async()=>{
  if(!host.trim()){Alert.alert('Brak adresu','Najpierw wpisz adres dekodera.');return;}
  setBusy(true);
  try {const d={host:host.trim(),port:Number(port)||80,username,password}; const r=await testConnection(d); Alert.alert(r.ok?'Połączenie działa':'Nie udało się połączyć',r.message);}
  catch(e){Alert.alert('Błąd',String(e.message||e));}
  finally{setBusy(false);}
 };
 return <ScrollView style={styles.screen} keyboardShouldPersistTaps="handled">
  <Text style={styles.title}>{existing?'Edytuj dekoder':'Dodaj dekoder'}</Text>
  <Text style={styles.subtitle}>Dane połączenia z OpenATV / OpenWebif</Text>
  <Field label="NAZWA" value={name} onChangeText={setName} placeholder="Np. Zgemma salon"/>
  <Field label="ADRES IP LUB HOST" value={host} onChangeText={setHost} placeholder="Np. 192.168.1.100"/>
  <Field label="PORT OPENWEBIF" value={port} onChangeText={setPort} placeholder="80" keyboardType="numeric"/>
  <Field label="LOGIN" value={username} onChangeText={setUsername} placeholder="root"/>
  <Field label="HASŁO" value={password} onChangeText={setPassword} placeholder={existing?'Pozostaw puste, aby zachować obecne hasło':'Hasło dekodera'} secureTextEntry/>
  <Field label="LOKALIZACJA" value={location} onChangeText={setLocation} placeholder="Np. Dom"/>
  <Button title="Zapisz dekoder" onPress={save}/>
  <Button title={busy?'Sprawdzanie…':'Sprawdź połączenie'} secondary onPress={check}/>
  <Text style={[styles.small,{marginTop:14}]}>Połączenie zdalne wymaga bezpiecznego dostępu do sieci, najlepiej przez VPN. Nie zalecamy wystawiania portu dekodera bezpośrednio do internetu.</Text>
 </ScrollView>;
}
function Decoder({route,navigation}) {
 const d=route.params.decoder;
 const [info,setInfo]=useState(null);
 const [error,setError]=useState('');
 const [loading,setLoading]=useState(true);

 useFocusEffect(React.useCallback(()=>{
  let active=true;

  const refresh=async()=>{
   try {
    const result=await getCurrentInfo(d);
    if(active){
     setInfo(result);
     setError('');
     setLoading(false);
    }
   } catch(e) {
    if(active){
     setError(e.message||'Brak połączenia z dekoderem.');
     setInfo(null);
     setLoading(false);
    }
   }
  };

  refresh();
  const timer=setInterval(refresh,15000);

  return ()=>{
   active=false;
   clearInterval(timer);
  };
 },[d]));

 const progress=info?.event?.duration>0
  ? Math.min(100,Math.max(0,((Date.now()/1000-info.event.start)/info.event.duration)*100))
  : 0;

 return <ScrollView style={styles.screen}>
  <Text style={styles.title}>{d.name}</Text>
  <Text style={styles.subtitle}>{d.host}:{d.port} · {d.location||'Bez lokalizacji'}</Text>

  <View style={styles.card}>
   <View style={styles.row}>
    <Text style={{color:C.text,fontSize:17,fontWeight:'800'}}>Status dekodera</Text>
    <Text style={{color:info?C.accent:C.red,fontWeight:'800'}}>
     {loading?'SPRAWDZANIE':info?'ONLINE':'OFFLINE'}
    </Text>
   </View>
   {loading&&<ActivityIndicator color={C.accent} style={{marginTop:15}}/>}
   {!!error&&<Text style={{color:C.red,marginTop:12}}>{error}</Text>}
   {info&&<>
    <Text style={{color:C.text,fontSize:22,fontWeight:'800',marginTop:17}}>
     {info.channel||'Brak aktywnego kanału'}
    </Text>
    {!!info.provider&&<Text style={styles.small}>{info.provider}</Text>}
    <View style={{height:1,backgroundColor:C.line,marginVertical:16}}/>
    <Text style={styles.label}>AKTUALNIE OGLĄDANY PROGRAM</Text>
    <Text style={{color:C.text,fontSize:18,fontWeight:'800'}}>
     {info.event?.name||'Brak informacji o programie'}
    </Text>
    {!!info.event?.description&&
     <Text style={{color:C.muted,lineHeight:20,marginTop:8}}>
      {info.event.description}
     </Text>}
    {info.event?.duration>0&&<>
     <View style={{height:6,backgroundColor:C.panel2,borderRadius:5,marginTop:16,overflow:'hidden'}}>
      <View style={{height:6,width:progress+'%',backgroundColor:C.accent,borderRadius:5}}/>
     </View>
     <Text style={styles.small}>
      Pozostało około {Math.max(0,Math.ceil(info.event.remaining/60))} min
     </Text>
    </>}
    <View style={{height:1,backgroundColor:C.line,marginVertical:16}}/>
    <Text style={styles.label}>OBRAZ</Text>
    <Text style={{color:C.text,fontWeight:'700'}}>
     {info.resolution||'Brak danych o rozdzielczości'}
    </Text>
    {!!info.nextEvent&&<>
     <Text style={[styles.label,{marginTop:16}]}>NASTĘPNY PROGRAM</Text>
     <Text style={{color:C.text,fontWeight:'700'}}>{info.nextEvent}</Text>
    </>}
   </>}
  </View>

  <Text style={[styles.label,{marginTop:8}]}>FUNKCJE DEKODERA</Text>
  {['Pilot','Kanały','EPG','Nagrania','Pliki'].map(screen=>
   <TouchableOpacity key={screen} style={styles.card}
    onPress={()=>navigation.navigate(screen,{decoder:d})}>
    <Text style={{color:C.text,fontWeight:'800',fontSize:17}}>
     {screen}  ›
    </Text>
   </TouchableOpacity>
  )}
  <Button title="Edytuj ustawienia dekodera" secondary
   onPress={()=>navigation.navigate('Edytuj dekoder',{decoder:d})}/>
 </ScrollView>;
}
function Remote({route}) {
 const d=route.params.decoder;

 const send=async code=>{
  if(code===null){
   Alert.alert('Funkcja do skonfigurowania',
    'Kod tego przycisku zostanie dodany po sprawdzeniu jego działania.');
   return;
  }
  try {
   const r=await fetch(`${base(d)}/web/remotecontrol?command=${code}`,
    {headers:auth(d)});
   if(!r.ok)throw Error(`HTTP ${r.status}`);
  } catch(e) {
   Alert.alert('Nie udało się wysłać polecenia',e.message);
  }
 };

 const key=(label,code,id,color=C.panel2,wide=1,height=40)=>(
  <TouchableOpacity key={id}
   disabled={code===null}
   onPress={()=>send(code)}
   style={{
    flex:wide,
    minHeight:height,
    margin:3,
    paddingHorizontal:2,
    backgroundColor:color,
    borderRadius:9,
    borderWidth:1,
    borderColor:C.line,
    alignItems:'center',
    justifyContent:'center',
    opacity:code===null?0.48:1
   }}>
   <Text style={{color:'#FFFFFF',fontWeight:'800',fontSize:12}}>
    {label}
   </Text>
  </TouchableOpacity>
 );

 const row=(children,style={})=>(
  <View style={{flexDirection:'row',alignItems:'center',
   justifyContent:'center',...style}}>
   {children}
  </View>
 );

 const title=(label)=>(
  <Text style={{color:C.muted,fontSize:10,fontWeight:'800',
   textAlign:'center',marginTop:12,marginBottom:3}}>
   {label}
  </Text>
 );

 return <ScrollView style={styles.screen}
  contentContainerStyle={{paddingBottom:30,paddingHorizontal:5}}>
  <Text style={styles.title}>Pilot Zgemma</Text>
  <Text style={styles.subtitle}>{d.name} • RCU 2</Text>

  {row([
   key('POWER',116,'power','#9D3038'),
   key('MUTE',113,'mute')
  ])}

  {title('KLAWIATURA NUMERYCZNA')}
  {row([
   key('1',2,'num1'),key('2',3,'num2'),key('3',4,'num3')
  ])}
  {row([
   key('4',5,'num4'),key('5',6,'num5'),key('6',7,'num6')
  ])}
  {row([
   key('7',8,'num7'),key('8',9,'num8'),key('9',10,'num9')
  ])}
  {row([
   key('PREV',null,'prev'),key('0',11,'num0'),key('NEXT',null,'next')
  ])}

  {title('NAWIGACJA')}
  {row([
   key('BACK',412,'back'),key('▲',103,'up'),key('INFO',358,'info')
  ])}
  {row([
   key('◀',105,'left'),key('OK',352,'ok',C.panel2,1.35,48),
   key('▶',106,'right')
  ])}
  {row([
   key('EXIT',174,'exit'),key('▼',108,'down'),key('EPG',365,'epg')
  ])}

  {title('GŁOŚNOŚĆ I KANAŁY')}
  {row([
   key('+',115,'volup'),key('MENU',139,'menu'),
   key('CH ▲',402,'chup')
  ])}
  {row([
   key('−',114,'voldown'),key('FILE LIST',393,'filelist'),
   key('CH ▼',403,'chdown')
  ])}

  {title('FUNKCJE')}
  {row([
   key('TEXT',388,'text'),key('AUDIO',392,'audio'),
   key('SUBTITLE',370,'subtitle')
  ])}
  {row([
   key('TV',377,'tv'),key('PORTAL',null,'portal'),
   key('RADIO',385,'radio')
  ])}

  {title('KOLOROWE PRZYCISKI')}
  {row([
   key('●',398,'red','#D52E35'),
   key('●',399,'green','#269B55'),
   key('●',400,'yellow','#D6A522'),
   key('●',401,'blue','#2879D1')
  ])}

  {title('ODTWARZANIE I NAGRYWANIE')}
  {row([
   key('●',null,'recorddot','#642D32'),
   key('■',null,'stop'),
   key('▶❚❚',null,'playpause')
  ])}
  {row([
   key('◀|',null,'previoustrack'),
   key('|▶',null,'nexttrack'),
   key('TIMER',null,'timer')
  ])}
  {row([
   key('REW ◀◀',null,'rewind'),
   key('FF ▶▶',null,'fastforward'),
   key('SLEEP',null,'sleep')
  ])}

  {title('POZOSTAŁE')}
  {row([
   key('V.MODE',null,'vmode'),
   key('FAV',null,'fav'),
   key('HELP',null,'help')
  ])}

  <Text style={{color:C.muted,fontSize:11,textAlign:'center',
   marginTop:14,marginBottom:8}}>
   Przyciski przygaszone oczekują na przypisanie i sprawdzenie kodów.
  </Text>
 </ScrollView>;
}
const base=d=>`http://${d.host}:${d.port||80}`;
const auth=d=>d.username||d.password?{Authorization:'Basic '+btoa(`${d.username||'root'}:${d.password||''}`)}:{};

function xmlTag(xml,tag) {
 const match=xml.match(new RegExp('<'+tag+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+tag+'>'));
 if(!match)return '';
 return match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1')
  .replace(/&amp;/g,'&').replace(/&lt;/g,'<')
  .replace(/&gt;/g,'>').replace(/&quot;/g,'"')
  .replace(/&#39;/g,"'").trim();
}

async function getCurrentInfo(d) {
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),8000);
 try {
  const response=await fetch(base(d)+'/web/getcurrent',{
   headers:auth(d),signal:controller.signal
  });
  if(!response.ok)throw Error('HTTP '+response.status);
  const xml=await response.text();
  const service=xml.match(/<e2service>([\s\S]*?)<\/e2service>/);
  if(!service)throw Error('Nieprawidłowa odpowiedź dekodera.');

  const events=[...xml.matchAll(/<e2event>([\s\S]*?)<\/e2event>/g)]
   .map(x=>x[1]);

  const event=events[0]||'';
  const next=events[1]||'';

  return {
   channel:xmlTag(service[1],'e2servicename'),
   provider:xmlTag(service[1],'e2providername'),
   resolution:xmlTag(service[1],'e2servicevideosize'),
   event:event?{
    name:xmlTag(event,'e2eventname'),
    description:xmlTag(event,'e2eventdescription'),
    start:Number(xmlTag(event,'e2eventstart'))||0,
    duration:Number(xmlTag(event,'e2eventduration'))||0,
    remaining:Number(xmlTag(event,'e2eventremaining'))||0
   }:null,
   nextEvent:next?xmlTag(next,'e2eventname'):''
  };
 } catch(e) {
  if(e.name==='AbortError')throw Error('Przekroczono czas oczekiwania na dekoder.');
  throw e;
 } finally {
  clearTimeout(timer);
 }
}

async function getJson(d,path){const r=await fetch(base(d)+path,{headers:auth(d)});if(!r.ok)throw Error(`HTTP ${r.status}`);return r.json();}
function DataScreen({route,kind}) {
 const d=route.params.decoder; const [data,setData]=useState([]); const [error,setError]=useState('Ładowanie danych…');
 useEffect(()=>{let alive=true;(async()=>{try{let result;
  if(kind==='Kanały') result=(await getJson(d,'/web/getallservices')).services||[];
  else if(kind==='EPG') result=(await getJson(d,'/web/epgnow')).events||[];
  else if(kind==='Nagrania') result=(await getJson(d,'/web/movielist')).movies||[];
  else result=[];
  if(alive){setData(result);setError(result.length?'':'Brak danych lub dekoder nie zwrócił listy.');}
 }catch(e){if(alive)setError(e.message+' Sprawdź adres, port i dostęp do OpenWebif.');}})();return()=>{alive=false}},[]);
 return <ScrollView style={styles.screen}><Text style={styles.title}>{kind}</Text><Text style={styles.subtitle}>{d.name}</Text>
 {data.map((x,i)=><View key={String(x.servicereference||x.serviceref||x.eventid||x.filename||i)} style={styles.card}><Text style={{color:C.text,fontWeight:'700'}}>{x.servicename||x.title||x.eventname||x.filename||x.name||'Pozycja'}</Text><Text style={styles.small}>{x.begin||x.description||x.descriptionExtended||''}</Text></View>)}
 {!data.length&&<Text style={{color:C.muted,marginTop:20}}>{error}</Text>}
 </ScrollView>;
}
function Files({route}) {
 const d=route.params.decoder;
 const [path,setPath]=useState('/media/hdd/');
 const [items,setItems]=useState([]);
 const [error,setError]=useState('Ładowanie plików…');
 const [loading,setLoading]=useState(false);

 const load=async(dir=path)=>{
  setLoading(true);
  setError('');
  try{
   const url=base(d)+'/web/mediaplayerlist?path='+encodeURIComponent(dir);
   const response=await fetch(url,{headers:auth(d)});
   if(!response.ok)throw Error('HTTP '+response.status);
   const xml=await response.text();
   const entries=[...xml.matchAll(/<e2file>([\s\S]*?)<\/e2file>/g)].map(match=>{
    const block=match[1];
    const get=tag=>{
     const found=block.match(new RegExp('<'+tag+'>([\\s\\S]*?)</'+tag+'>'));
     return found?found[1].replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'"):'';
    };
    return {
     path:get('e2servicereference'),
     directory:get('e2isdirectory').toLowerCase()==='true',
     root:get('e2root')
    };
   }).filter(x=>x.path&&x.path!==dir);
   setPath(dir);
   setItems(entries);
   setError(entries.length?'':'Ten katalog jest pusty.');
  }catch(e){
   setItems([]);
   setError('Nie udało się odczytać katalogu: '+e.message);
  }finally{
   setLoading(false);
  }
 };

 useEffect(()=>{load('/media/hdd/');},[]);

 const parent=()=>{
  const clean=path.replace(/\/+$/,'');
  const index=clean.lastIndexOf('/');
  const dir=index<=0?'/':clean.slice(0,index+1);
  load(dir);
 };

 return <View style={styles.screen}>
  <Text style={styles.title}>Pliki</Text>
  <Text style={styles.subtitle}>{d.name}</Text>
  <View style={styles.card}>
   <Text style={styles.label}>AKTUALNY KATALOG</Text>
   <Text style={{color:C.text,fontSize:13}}>{path}</Text>
   <View style={{flexDirection:'row',gap:8,marginTop:12}}>
    <View style={{flex:1}}><Button title="Wstecz" secondary onPress={parent}/></View>
    <View style={{flex:1}}><Button title="Odśwież" secondary onPress={()=>load(path)}/></View>
   </View>
  </View>
  {loading&&<ActivityIndicator color={C.accent} style={{margin:15}}/>}
  <ScrollView>
   {items.map((item,i)=><TouchableOpacity
    key={item.path+i}
    disabled={!item.directory}
    onPress={()=>item.directory&&load(item.path.endsWith('/')?item.path:item.path+'/')}
    style={styles.card}>
    <View style={styles.row}>
     <Text style={{color:C.text,fontWeight:'700',flex:1}}>
      {item.directory?'📁 ':'📄 '}{item.path.split('/').filter(Boolean).pop()||item.path}
     </Text>
     <Text style={{color:C.muted}}>{item.directory?'Otwórz':'Plik'}</Text>
    </View>
    <Text style={styles.small}>{item.path}</Text>
   </TouchableOpacity>)}
   {!loading&&!items.length&&<Text style={{color:C.muted,marginTop:15}}>{error}</Text>}
  </ScrollView>
 </View>;
}
export default function App(){
 return <NavigationContainer theme={{...DarkTheme,colors:{...DarkTheme.colors,background:C.bg,card:C.panel,text:C.text,border:C.line,primary:C.accent}}}>
 <StatusBar style="light"/><Stack.Navigator screenOptions={{headerStyle:{backgroundColor:C.panel},headerTintColor:C.text,headerTitleStyle:{fontWeight:'800'},contentStyle:{backgroundColor:C.bg}}}>
 <Stack.Screen name="Start" component={Home} options={{title:'ZgemmaControl'}}/>
 <Stack.Screen name="Dodaj dekoder" component={DecoderForm}/><Stack.Screen name="Edytuj dekoder" component={DecoderForm}/>
 <Stack.Screen name="Dekoder" component={Decoder}/>
 <Stack.Screen name="Pilot" component={Remote}/>
 {['Kanały','EPG','Nagrania'].map(k=><Stack.Screen key={k} name={k}>{p=><DataScreen {...p} kind={k}/>}</Stack.Screen>)}
 <Stack.Screen name="Pliki" component={Files}/>
 </Stack.Navigator></NavigationContainer>;
}
