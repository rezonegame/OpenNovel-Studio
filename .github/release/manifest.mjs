// Windows packages retain the original OpenNovel Studio updater protocol.
import {createHash,createPublicKey,createPrivateKey,sign,verify} from "node:crypto";
import {readFileSync,writeFileSync} from "node:fs";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import assert from "node:assert/strict";

export const sha = bytes => createHash("sha256").update(bytes).digest("hex");
export const manifest = "Studio-release.json", signature = "Studio-release.sig";
export function publicKey(xml) {
  return createPublicKey({format:"jwk",key:{kty:"RSA",
    n:/<Modulus>([^<]+)/.exec(xml)[1], e:/<Exponent>([^<]+)/.exec(xml)[1]}});
}
export function names(v) {
  assert.match(v,/^(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})$/);
  const prefix = "OpenNovel-Studio-"+v;
  const legacy=/^(?:[12]\.|3\.0\.|3\.1\.0$)/.test(v);
  return [legacy?prefix+"-Windows-x64.exe":"OpenNovel-Studio.exe",prefix+"-Portable.html","OpenNovel-Manual-"+v+".html"];
}
const digest = bytes => ({size:bytes.length,sha256:sha(bytes)});
export function candidate(folder,v) {
  const files = Object.fromEntries(names(v).map(name=>[name,readFileSync(join(folder,name))]));
  const inventory = Object.fromEntries(Object.entries(files).map(([name,b])=>{
    assert(b.length>0 && b.length<=64*1024*1024);
    return [name,digest(b)];
  }));
  return {files,inventory,id:sha(JSON.stringify(inventory))};
}

export function processRelease(folder,v,approved,pub,signer) {
  const {files,inventory,id}=candidate(folder,v);
  assert.equal(id,approved,"Candidate changed since acceptance");
  assert.equal(pub.asymmetricKeyType,"rsa");
  assert.equal(pub.asymmetricKeyDetails.modulusLength,3072);
  const exe=files[names(v)[0]], update="OpenNovel-Studio-"+v+"-Windows-x64.onsu";
  const meta=Buffer.from(["OpenNovelStudio","win-x64","stable",v,exe.length,sha(exe).toUpperCase()].join("|"));
  const read=name=>readFileSync(join(folder,name));
  const write=(name,data)=>writeFileSync(join(folder,name),data,{flag:"wx"});
  const header=signer ? signer(meta) : Buffer.from(read(update).subarray(0,512).toString(),"base64");
  assert(verify("sha256",meta,pub,header),"Invalid Windows package signature");
  const raw=Buffer.concat([Buffer.from(header.toString("base64")+"\n"),meta,Buffer.from("\n"),exe]);
  assert(raw.length<=32*1024*1024);
  if(!signer)assert(read(update).equals(raw),"Windows package differs from tested EXE");
  inventory[update]=digest(raw);
  const bytes=Buffer.from(JSON.stringify({schema:1,product:"OpenNovel Studio",version:v,
    channel:"stable",candidate:id,files:inventory},null,2)+"\n");
  const sig=signer ? signer(bytes) : read(signature);
  assert(verify("sha256",bytes,pub,sig),"Invalid release signature");
  const sums=Buffer.from(Object.entries({...inventory,[manifest]:digest(bytes),[signature]:digest(sig)})
    .map(([name,d])=>d.sha256+"  "+name+"\n").join(""));
  if(signer){
    write(update,raw);
    write(manifest,bytes);
    write(signature,sig);
    write("SHA256SUMS.txt",sums);
  }else{
    assert(read(manifest).equals(bytes),"Inventory mismatch");
    assert(read("SHA256SUMS.txt").equals(sums),"Checksum list mismatch");
  }
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,folder,v,id]=process.argv.slice(2);
  assert(["sign","verify"].includes(mode));
  const pub=publicKey(readFileSync(new URL("./update.pub",import.meta.url),"utf8"));
  if(mode==="sign"){
    const key=createPrivateKey({format:"der",type:"pkcs8",key:Buffer.from(process.env.STUDIO_RELEASE_KEY,"base64")});
    processRelease(folder,v,id,pub,bytes=>sign("sha256",bytes,key));
  }
  processRelease(folder,v,id,pub);
  console.log("Verified",v,id);
}
