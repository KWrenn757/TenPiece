const base='https://fbitkxvykcqdbtgaxdda.supabase.co',key='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZiaXRreHZ5a2NxZGJ0Z2F4ZGRhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwNzI2MTEsImV4cCI6MjExMzY0ODYxMX0.UcOANnjRD9j33k_n-mW3CdsSr52_yViws42sJIElrvc';
const $=id=>document.getElementById(id), status=m=>$('status').textContent=m;
let session=null,busy=false;
async function request(path,method='GET',body,token,extra={}){
 const r=await fetch(base+path,{method,headers:{apikey:key,'Content-Type':'application/json',Authorization:'Bearer '+(token||key),...extra},...(body?{body:JSON.stringify(body)}:{})});
 const raw=await r.text();let data;try{data=raw?JSON.parse(raw):null}catch{throw Error('Unexpected server response.')}
 if(!r.ok)throw Error(data?.msg||data?.message||data?.error_description||'Request failed. Please try again.');
 return data;
}
async function run(fn){if(busy)return;busy=true;document.querySelectorAll('button').forEach(b=>b.disabled=true);try{await fn()}catch(e){status(e.message)}finally{busy=false;document.querySelectorAll('button').forEach(b=>b.disabled=false)}}
async function enter(s){if(!s?.access_token||!s?.user?.id)throw Error('Sign in after verifying your email.');session=s;const rows=await request('/rest/v1/profiles?id=eq.'+encodeURIComponent(s.user.id),'GET',null,s.access_token);const p=rows[0];$('username').value=p?.username||'';$('display').value=p?.display_name||'';$('bio').value=p?.bio||'';$('accent').value=p?.accent_color||'#b9e34b';$('password').value='';$('login').hidden=true;$('profile').hidden=false;status(p?'Welcome back.':'Choose your username and save your profile.')}
$('credentials').onsubmit=e=>{e.preventDefault();run(async()=>{status('Signing in…');await enter(await request('/auth/v1/token?grant_type=password','POST',{email:$('email').value.trim(),password:$('password').value}))})};
$('signup').onclick=()=>{if(!$('credentials').reportValidity())return;run(async()=>{status('Creating account…');await request('/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+'/account.html'),'POST',{email:$('email').value.trim(),password:$('password').value});$('password').value='';status('Check your email for a verification link, then return here and sign in.')})};
$('details').onsubmit=e=>{e.preventDefault();run(async()=>{if(!session)throw Error('Sign in first.');await request('/rest/v1/profiles?on_conflict=id','POST',{id:session.user.id,username:$('username').value.trim().toLowerCase(),display_name:$('display').value.trim(),bio:$('bio').value,accent_color:$('accent').value,is_private:true},session.access_token,{Prefer:'resolution=merge-duplicates,return=minimal'});status('Private profile saved.')})};
$('logout').onclick=()=>run(async()=>{try{if(session)await request('/auth/v1/logout','POST',null,session.access_token)}finally{session=null;$('details').reset();$('credentials').reset();$('profile').hidden=true;$('login').hidden=false;status('Signed out.')}});
if(location.hash){history.replaceState(null,'',location.pathname);status('Email link received. Sign in to continue.')}
