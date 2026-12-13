/* A lista contém apenas metadados; mapas e imagens são lidos por projeto. */
const projectsDialog=$('#projectsDialog');
let db=null,currentProject=null,saveQueue=Promise.resolve(),saveError=null,revision=0,releaseProjectLock=null,creating=false,pendingSaves=0;
const emptyMap=()=>({version:1,nodes:[],edges:[]});
function openDatabase(){return new Promise((resolve,reject)=>{const req=indexedDB.open('azimute-projects',1);req.onupgradeneeded=()=>{req.result.createObjectStore('projects',{keyPath:'id'});req.result.createObjectStore('maps')};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('O banco está bloqueado por outra aba.'))})}
function transaction(stores,mode,work){return new Promise((resolve,reject)=>{let tx;try{tx=db.transaction(stores,mode);work(tx)}catch(e){reject(e);return}tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error||Error('Falha no armazenamento'));tx.onabort=()=>reject(tx.error||Error('Operação cancelada'))})}
function read(store,key){return new Promise((resolve,reject)=>{const tx=db.transaction(store,'readonly'),req=key===undefined?tx.objectStore(store).getAll():tx.objectStore(store).get(key);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);tx.onabort=()=>reject(tx.error)})}
function storageMessage(error){return error?.name==='QuotaExceededError'?'Espaço do navegador esgotado. Exporte o mapa em JSON e libere espaço.':'Não foi possível salvar neste navegador. Exporte o mapa em JSON antes de sair.'}
function saveCurrentProject(){
 if(!currentProject)return;
 const id=currentProject.id, snapshot=structuredClone(state), version=++revision;pendingSaves++;
 $('#status').textContent='Salvando…';
 saveQueue=saveQueue.catch(()=>{}).then(()=>transaction(['projects','maps'],'readwrite',tx=>{
  const projects=tx.objectStore('projects'),req=projects.get(id);
  req.onsuccess=()=>{if(!req.result){tx.abort();return}projects.put({...req.result,updatedAt:Date.now()});tx.objectStore('maps').put(snapshot,id)};
 })).then(()=>{if(version===revision){saveError=null;$('#status').textContent='Salvo neste navegador'}},error=>{saveError=error;$('#status').textContent=storageMessage(error)}).finally(()=>{pendingSaves--});
}
async function flushProject(){await saveQueue;if(saveError){alert(storageMessage(saveError));return false}return true}
function unlockProject(){if(releaseProjectLock){releaseProjectLock();releaseProjectLock=null}}
async function acquireProject(id){
 if(!navigator.locks)return ()=>{};
 return new Promise((resolve,reject)=>{let settled=false;navigator.locks.request('azimute-project-'+id,{ifAvailable:true},lock=>{
  if(!lock){settled=true;resolve(false);return}
  return new Promise(release=>{settled=true;resolve(release)})
 }).catch(e=>{if(!settled)reject(e)})})
}
function resetEditor(){
 selected=null;selectedPortal=null;portalSource=null;source=null;mode=false;drag=null;
 history=[];future=[];lastSnapshot=JSON.stringify(state);restoring=false;
 $('#connect').classList.remove('active');$('#instruction').textContent='Arraste os cartões ou ligue as bolinhas dos portais.';
 $('#search').value='';viewport.scrollLeft=0;viewport.scrollTop=0;
 createLibrary();render();historyButtons();
}
async function showProjects(){
 if(currentProject&&!await flushProject())return;
 try{await renderProjects();$('#returnProject').hidden=!currentProject;projectsDialog.showModal()}catch(e){alert('Não foi possível listar os projetos: '+e.message)}
}
async function renderProjects(){
 const projects=await read('projects');
 const root=$('#projectList');root.replaceChildren();
 $('#projectsStatus').textContent='';
 if(!projects.length){const p=document.createElement('p');p.textContent='Nenhum projeto criado ainda.';root.append(p)}
 projects.sort((a,b)=>b.updatedAt-a.updatedAt);
 for(const project of projects){
  const card=document.createElement('article');card.className='project-card';
  const info=document.createElement('div'),title=document.createElement('h3'),date=document.createElement('p');
  title.textContent=project.name;date.textContent='Atualizado em '+new Date(project.updatedAt).toLocaleString('pt-BR');info.append(title,date);
  const actions=document.createElement('div');actions.className='project-actions';
  const button=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;actions.append(b)};
  button('Abrir',()=>openProject(project));
  button('Renomear',()=>renameProject(project));
  button('Excluir',()=>deleteProject(project));
  card.append(info,actions);root.append(card);
 }
 try{const raw=localStorage.getItem(KEY);const map=raw&&JSON.parse(raw);$('#legacyProject').hidden=!(map&&map.version===1&&Array.isArray(map.nodes)&&Array.isArray(map.edges))}catch{$('#legacyProject').hidden=true}
}
async function createProject(name,map=emptyMap()){
 if(creating)return;
 name=name.trim();if(!name){$('#projectsStatus').textContent='Informe um nome para o projeto.';return}
 const project={id:uid(),name:name.slice(0,100),updatedAt:Date.now()};creating=true;
 try{await transaction(['projects','maps'],'readwrite',tx=>{tx.objectStore('projects').add(project);tx.objectStore('maps').add(map,project.id)});$('#projectName').value='';await renderProjects();await openProject(project)}
 catch(e){$('#projectsStatus').textContent='Não foi possível criar o projeto. '+storageMessage(e)}finally{creating=false}
}
async function openProject(project){
 if(currentProject?.id===project.id){projectsDialog.close();return}
 try{
  const release=await acquireProject(project.id);if(!release){alert('Este projeto já está aberto em outra aba.');return}
  let map;try{map=await read('maps',project.id);if(!map)throw Error('Dados do projeto não encontrados.')}catch(e){release();throw e}
  unlockProject();releaseProjectLock=release;unlockPreviousAndOpen(project,map);
 }catch(e){$('#projectsStatus').textContent='Não foi possível abrir o projeto: '+e.message}
}
function unlockPreviousAndOpen(project,map){
 currentProject=project;state=map;saveError=null;revision=0;
 $('#currentProject').textContent=project.name;$('#status').textContent='Salvo neste navegador';
 resetEditor();projectsDialog.close();
}
async function renameProject(project){
 const name=prompt('Novo nome do projeto:',project.name);if(name===null)return;
 if(!name.trim()){alert('Informe um nome para o projeto.');return}
 try{project.name=name.trim().slice(0,100);await transaction(['projects'],'readwrite',tx=>tx.objectStore('projects').put(project));if(currentProject?.id===project.id){currentProject.name=project.name;$('#currentProject').textContent=project.name}await renderProjects()}
 catch(e){$('#projectsStatus').textContent='Não foi possível renomear: '+e.message}
}
async function deleteProject(project){
 if(!confirm('Excluir o projeto “'+project.name+'” e seus dados salvos? Esta ação não pode ser desfeita.'))return;
 let temporaryRelease=null;
 if(currentProject?.id===project.id){if(!await flushProject())return}
 else {temporaryRelease=await acquireProject(project.id);if(!temporaryRelease){alert('Este projeto está aberto em outra aba.');return}}
 try{await transaction(['projects','maps'],'readwrite',tx=>{tx.objectStore('projects').delete(project.id);tx.objectStore('maps').delete(project.id)});
  if(currentProject?.id===project.id){currentProject=null;state=emptyMap();resetEditor();$('#currentProject').textContent='';$('#returnProject').hidden=true}
  if(temporaryRelease)temporaryRelease();else unlockProject();await renderProjects()
 }catch(e){if(temporaryRelease)temporaryRelease();$('#projectsStatus').textContent='Não foi possível excluir: '+e.message}
}
$('#createProject').onclick=()=>createProject($('#projectName').value);
$('#projectName').addEventListener('keydown',e=>{if(e.key==='Enter')createProject(e.target.value)});
$('#importLegacy').onclick=()=>{try{const map=JSON.parse(localStorage.getItem(KEY));createProject('Mapa anterior',map)}catch(e){$('#projectsStatus').textContent='Não foi possível ler o mapa anterior.'}};
window.addEventListener('beforeunload',e=>{if(pendingSaves||saveError){e.preventDefault();e.returnValue=''}});
$('#projectManager').onclick=showProjects;
$('#returnProject').onclick=()=>projectsDialog.close();
projectsDialog.addEventListener('cancel',e=>{if(!currentProject)e.preventDefault()});
(async()=>{projectsDialog.showModal();try{db=await openDatabase();await renderProjects()}catch(e){$('#projectsStatus').textContent='Não foi possível abrir o armazenamento de projetos. Verifique as configurações do navegador: '+e.message;$('#createProject').disabled=true}})();
