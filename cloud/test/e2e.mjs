import {chromium} from "playwright-core";import http from "http";import fs from "fs";import a from "node:assert/strict";
const srv=http.createServer((q,r)=>{const f=q.url.split("?")[0].slice(1)||"index.html",p="../"+f;if(f==="cloud-config.js"){r.writeHead(200,{"content-type":"text/javascript"});return r.end('window.HTV_CLOUD={apiKey:"demo",projectId:"demo-htv",appId:"x",authDomain:"x",emulator:true,minGap:1500};')}if(!fs.existsSync(p)){r.writeHead(404);return r.end()}r.writeHead(200,{"content-type":p.endsWith("html")?"text/html; charset=utf-8":"text/javascript; charset=utf-8"});r.end(fs.readFileSync(p))}).listen(8123);
const br=await chromium.launch({executablePath:process.env.CHROME||"/usr/bin/google-chrome",args:["--no-proxy-server"]});
const errs=[];let n=0;const ok=(c,m)=>{a.ok(c,m);console.log("ok",++n,m)};
async function dev(opt={}){const c=await br.newContext({viewport:{width:1280,height:800},...opt});await c.route(u=>!/127\.0\.0\.1|localhost/.test(u.hostname),r=>r.abort());const p=await c.newPage();p.on("pageerror",e=>errs.push(e.message));await p.goto("http://localhost:8123/");await p.waitForFunction(()=>window.__cloud&&__cloud.ready);p.c=c;return p}
const S=(p,k)=>p.evaluate(k=>store.get(k,null),k),sync=p=>p.evaluate(()=>__cloud.sync());
const login=async(p,m,w)=>{await p.evaluate(()=>openAuth("login"));await p.fill("#aMail",m);await p.fill("#aPass",w);await p.click("#modal form button");};
try{
const mail=`a${Date.now()}@t.vn`;
const A=await dev();
await A.evaluate(()=>{toggleNote("爱");addPts(10);store.set("dprog",{l1:{res:[{score:90,html:"<b>x</b>"}],done:true,score:90,t:5}});store.set("nhcdone",{"1-1":true})});
await A.evaluate(()=>openAuth("reg"));await A.screenshot({path:"/tmp/reg.png"});
await A.fill("#aName",'Lê <b>"X"');await A.fill("#aMail",mail);await A.fill("#aPass","matkhau1");await A.click("#modal form button");
await A.waitForFunction(()=>!document.querySelector("#mask").classList.contains("on"));ok(await sync(A),"đăng ký và đồng bộ");
const B=await dev({viewport:{width:390,height:800}});
await B.evaluate(()=>{toggleNote("八");addPts(20)});
await login(B,mail,"sai-mat-khau");await B.waitForFunction(()=>document.querySelector("#aErr")?.style.display==="block");ok(/chưa đúng/.test(await B.textContent("#aErr")),"sai mật khẩu bị từ chối");
await login(B,mail,"matkhau1");await B.waitForFunction(()=>!document.querySelector("#mask").classList.contains("on"));await sync(B);
a.deepEqual((await S(B,"notes")).sort(),["八","爱"].sort());ok(await S(B,"pts")===30,"máy 2 nhận dữ liệu, điểm cộng 10+20");
ok((await S(B,"dprog")).l1.score===90&&(await S(B,"nhcdone"))["1-1"],"tiến độ bài học sang máy 2");
ok(await B.evaluate(()=>notes.length===2),"sổ tay trên màn hình cập nhật ngay");
await sync(A);ok(await S(A,"pts")===30,"máy 1 nhận lại");
await A.evaluate(()=>toggleNote("爱"));await sync(A);await sync(B);a.deepEqual(await S(B,"notes"),["八"]);ok(1,"xóa chữ truyền sang máy kia");
await Promise.all([A.evaluate(()=>{addPts(5);return __cloud.sync()}),B.evaluate(()=>{addPts(7);return __cloud.sync()})]);await sync(A);await sync(B);await sync(A);
ok(await S(A,"pts")===42&&await S(B,"pts")===42,"hai máy đồng bộ cùng lúc, điểm không mất");
// vừa học vừa đồng bộ
await B.evaluate(async()=>{const p=__cloud.sync();await new Promise(r=>setTimeout(r,5));toggleNote("爸");await p});ok((await S(B,"notes")).includes("爸"),"học trong lúc đồng bộ không bị mất");
await B.waitForTimeout(2500);ok(!(await B.evaluate(()=>__cloud.unsaved())),"tự động đồng bộ");
// ngoại tuyến
await B.c.setOffline(true);await B.evaluate(()=>addPts(3));await B.evaluate(()=>{logout()});await B.waitForSelector("#lgForce",{timeout:40000});ok(1,"ngoại tuyến: cảnh báo trước khi đăng xuất");
await B.evaluate(()=>closeModal());await B.c.setOffline(false);await B.waitForFunction(()=>!__cloud.unsaved(),null,{timeout:15000});ok(1,"có mạng lại thì tự gửi phần còn thiếu");
await B.reload();await B.waitForFunction(()=>window.__cloud&&__cloud.ready&&store.get("user"));await sync(B);ok(await S(B,"pts")===45,"tải lại trang vẫn đăng nhập");
await B.evaluate(()=>openRank());await B.waitForSelector("#rkList .rk");await B.screenshot({path:"/tmp/rank.png"});
ok((await B.textContent("#rkList")).includes('Lê <b>"X"')&&(await B.textContent("#rkList")).includes("45 điểm"),"bảng xếp hạng, tên được lọc HTML");
await B.evaluate(()=>{closeModal();openDrawer()});ok(await B.isVisible("#drawerPn >> text=Tài khoản"),"menu điện thoại");await B.evaluate(()=>closeDrawer());
await B.evaluate(()=>openAccount());await B.screenshot({path:"/tmp/acc.png"});await B.uncheck("#acShow");await B.click("#modal form button:not([id])");await B.waitForFunction(()=>!document.querySelector("#mask").classList.contains("on"));
const C=await dev();await C.evaluate(()=>openRank());await C.waitForFunction(()=>!/Đang tải/.test(document.querySelector("#rkList").textContent));ok(!/Lê/.test(await C.textContent("#rkList")),"ẩn tên khỏi bảng xếp hạng");
await C.evaluate(()=>openContact());await C.fill("#cMsg","góp ý thử");await C.click("#modal form button");await C.waitForFunction(()=>!document.querySelector("#mask").classList.contains("on"));ok(1,"khách gửi góp ý");
// đăng xuất rồi người khác đăng nhập cùng máy
await B.evaluate(()=>logout());await B.waitForFunction(()=>!store.get("user"));ok((await S(B,"pts")||0)===0&&(await B.evaluate(()=>notes.length))===0,"đăng xuất dọn dữ liệu trên máy");
await B.evaluate(()=>openAuth("reg"));await B.fill("#aName","Hai");await B.fill("#aMail","b"+mail);await B.fill("#aPass","matkhau2");await B.click("#modal form button");await B.waitForFunction(()=>store.get("user")&&!document.querySelector("#mask").classList.contains("on"));await sync(B);ok(!(await S(B,"pts")),"tài khoản khác không lẫn dữ liệu");
// quên mật khẩu
await C.evaluate(()=>openReset());await C.fill("#aMail",mail);await C.click("#modal form button");await C.waitForSelector("text=Kiểm tra hộp thư");ok(1,"gửi đặt lại mật khẩu");
// quyền
const T=await(await fetch("http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({email:"b"+mail,password:"matkhau2",returnSecureToken:true})})).json();
const uidA=(await S(A,"user")).uid,D="http://127.0.0.1:8080/v1/projects/demo-htv/databases/(default)/documents/",H={authorization:"Bearer "+T.idToken,"content-type":"application/json"};
const st=async(u,o={})=>(await fetch(D+u,{headers:H,...o})).status;
ok(await st("users/"+uidA)===403&&await st("users/"+uidA+"/s/p1")===403,"không đọc được dữ liệu người khác");
ok(await st("feedback")===403,"không đọc được góp ý");
const body=p=>({method:"PATCH",body:JSON.stringify({fields:{name:{stringValue:"z"},pts:{integerValue:p},streak:{integerValue:1}}})});
ok(await st("board/2027-01-04/p/"+uidA,body(5))===403&&await st("board/2027-01-04/p/"+T.localId,body(999999))===403,"không sửa được điểm người khác, không ghi điểm quá mức");
// xóa tài khoản
await A.evaluate(()=>openDelete());await A.fill("#aPass","matkhau1");await A.click("#modal form button");await A.waitForFunction(()=>!store.get("user"));
const adm=await fetch(D+"users/"+uidA,{headers:{authorization:"Bearer owner"}});ok(adm.status===404,"xóa tài khoản xóa cả dữ liệu");
await A.evaluate(()=>{for(const h of["home","chinhta","luyenthi","nhc-1"])location.hash=h});await A.waitForTimeout(500);
a.deepEqual(errs,[]);ok(1,"không có lỗi JavaScript");
}catch(e){console.log("FAIL",e.message.slice(0,1500),errs);process.exitCode=1}finally{await br.close();srv.close()}
