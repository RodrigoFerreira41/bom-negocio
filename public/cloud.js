export class CloudClient {
  constructor(notify=()=>{},fetcher=(...args)=>globalThis.fetch(...args)){this.notify=notify;this.fetcher=fetcher;this.user=null;this.config={authEnabled:false,registrationEnabled:false,providers:[]};this.revision=0;this.pending=null;this.running=null;this.timer=null;this.blocked=false;}
  async api(path,options={}){
    let response;
    try{response=await this.fetcher('/api'+path,{credentials:'same-origin',...options,headers:{'Content-Type':'application/json',...options.headers},signal:options.signal||AbortSignal.timeout(65000)});}catch{throw new Error('Não foi possível acessar o servidor. Nenhuma repetição automática foi feita.');}
    let data;try{data=await response.json();}catch{throw new Error('O servidor ainda não disponibiliza esta operação.');}
    if(!response.ok){const error=new Error(data.error||'Não foi possível concluir a operação.');error.status=response.status;throw error;}
    return data;
  }
  async initialize(){try{this.config=await this.api('/status',{signal:AbortSignal.timeout(6000)});if(this.config.authEnabled){const {user}=await this.api('/me');if(user)return await this.activate(user);}}catch{/* O espaço local continua utilizável sem servidor. */}return null;}
  async activate(user){const data=await this.api('/state');this.user=user;this.revision=data.revision;this.pending=null;this.blocked=false;return data.state;}
  queue(state){if(!this.user)return;this.pending=JSON.stringify(state);clearTimeout(this.timer);this.timer=setTimeout(()=>this.flush().catch(()=>{}),800);this.notify('pending');}
  async flush(){
    clearTimeout(this.timer);if(this.running)return this.running;if(this.blocked)throw new Error('Sincronização bloqueada. Exporte seus dados e recarregue a página.');
    this.running=(async()=>{while(this.pending&&this.user){const snapshot=this.pending;try{const data=await this.api('/state',{method:'PUT',body:JSON.stringify({state:JSON.parse(snapshot),revision:this.revision})});this.revision=data.revision;if(this.pending===snapshot)this.pending=null;this.notify(this.pending?'pending':'saved');}catch(error){if(error.status===409||error.status===401)this.blocked=true;this.notify('error',error.message);throw error;}}})();
    try{return await this.running;}finally{this.running=null;}
  }
  reset(){clearTimeout(this.timer);this.user=null;this.revision=0;this.pending=null;this.blocked=false;}
}
