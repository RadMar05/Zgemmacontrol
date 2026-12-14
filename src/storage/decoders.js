import * as SecureStore from 'expo-secure-store';
const KEY='zgemmacontrol.decoders.v1';
export async function loadDecoders(){
 try {const raw=await SecureStore.getItemAsync(KEY);return raw?JSON.parse(raw):[];} catch{return [];}
}
export async function saveDecoders(items){await SecureStore.setItemAsync(KEY,JSON.stringify(items));}
export async function removeDecoder(id){const all=await loadDecoders();await saveDecoders(all.filter(x=>x.id!==id));}
