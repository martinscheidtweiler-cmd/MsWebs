const {app,BrowserWindow,session,shell,Menu}=require("electron");
const ORIGIN="https://www.mswebdesign.be",START=ORIGIN+"/stable";
const permitted=(raw)=>{try{const u=new URL(raw);return u.origin===ORIGIN&&(u.pathname==="/stable"||u.pathname.startsWith("/stable/"));}catch{return false;}};
const external=(raw)=>{try{const u=new URL(raw);if(u.origin===ORIGIN&&u.protocol==="https:"&&!permitted(raw))void shell.openExternal(u.href);}catch{}};
let win;
function createWindow(){
 win=new BrowserWindow({width:1360,height:850,minWidth:760,minHeight:520,show:false,backgroundColor:"#f8f8f7",title:"MS Stable",webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,webSecurity:true,allowRunningInsecureContent:false,partition:"persist:ms-stable"}});
 const wc=win.webContents;
 wc.setWindowOpenHandler(({url})=>{external(url);return {action:"deny"};});
 wc.on("will-navigate",(event,url)=>{if(!permitted(url)){event.preventDefault();external(url);}});
 wc.on("will-redirect",(event,url)=>{if(!permitted(url)){event.preventDefault();external(url);}});
 wc.on("will-attach-webview",event=>event.preventDefault());
 wc.on("did-fail-load",(_e,code,_description,_url,isMainFrame)=>{if(isMainFrame&&code!==-3){win?.setTitle("MS Stable — verbinding niet beschikbaar");}});
 const sess=wc.session;
 sess.setPermissionRequestHandler((_w,_permission,callback)=>callback(false));
 sess.setPermissionCheckHandler(()=>false);
 Menu.setApplicationMenu(Menu.buildFromTemplate([{label:"MS Stable",submenu:[{label:"Opnieuw laden",accelerator:"CmdOrCtrl+R",click:()=>win?.loadURL(START)}, {type:"separator"},{role:"quit"}]},{role:"editMenu"},{role:"windowMenu"}]));
 win.once("ready-to-show",()=>win?.show());win.on("closed",()=>{win=null;});
 win.loadURL(START).catch(()=>{win?.show();});
}
app.whenReady().then(()=>{createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit();});
