const express=require('express'),http=require('http'),{Server}=require('socket.io'),path=require('path');
const app=express(),server=http.createServer(app),io=new Server(server);app.use(express.static(path.join(__dirname,'public')));
const players=new Map();io.on('connection',s=>{
s.on('join-world',name=>{const p={id:s.id,name:String(name||'Spieler').replace(/[<>]/g,'').slice(0,16),x:Math.random()*12-6,y:1,z:Math.random()*12-6};players.set(s.id,p);s.emit('world-state',[...players.values()]);s.broadcast.emit('player-joined',p)});
s.on('move',v=>{const p=players.get(s.id);if(!p||!v)return;const x=Number(v.x),y=Number(v.y),z=Number(v.z);if(![x,y,z].every(Number.isFinite)||Math.hypot(x-p.x,y-p.y,z-p.z)>8)return;Object.assign(p,{x,y,z});s.broadcast.emit('player-moved',p)});
s.on('disconnect',()=>{players.delete(s.id);io.emit('player-left',s.id)});
});server.listen(process.env.PORT||10000,'0.0.0.0',()=>console.log('Wildlands online server ready'));