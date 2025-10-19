import React, { useEffect, useState } from "react";
import { detectLang, t } from "./i18n";
import { Dumbbell, Apple, TrendingUp, Brain } from "lucide-react";

const STORAGE = "aurafarming_v3";

function load(){
  try{ return JSON.parse(localStorage.getItem(STORAGE)) || { treinos:[], history:[], nutri:{} } }catch(e){ return { treinos:[], history:[], nutri:{} } }
}
function save(state){ localStorage.setItem(STORAGE, JSON.stringify(state)); }

export default function App(){
  const [lang, setLang] = useState(detectLang());
  const [view, setView] = useState("treinos");
  const [state, setState] = useState(load());

  useEffect(()=> save(state), [state]);

  const PLANS = [
    { id:'p1', name:{pt:"Iniciante - Corpo Todo", en:"Starter - Full Body"}, tag:'Grátis', desc:{pt:"3x/sem - full body", en:"3x/wk full body"}, items:[
      {nome:"Agachamento", reps:"3x12"}, {nome:"Flexão", reps:"3x8"}, {nome:"Prancha", reps:"3x30s"}
    ]},
    { id:'p2', name:{pt:"Hipertrofia - 8 semanas", en:"Hypertrophy - 8 weeks"}, tag:'Premium', desc:{pt:"Volume progressivo", en:"Progressive volume"}, items:[
      {nome:"Supino", reps:"4x8"}, {nome:"Agachamento", reps:"4x8"}
    ]},
  ];

  function applyPlan(plan){
    const items = plan.items.map(it=>({
      id: Date.now()+Math.random()*1000,
      nome: it.nome,
      repeticoes: it.reps,
      progresso: 0,
      created: new Date().toISOString()
    }));
    setState(prev => ({ ...prev, treinos: prev.treinos.concat(items) }));
    setView("treinos");
    alert((lang==='pt'? "Plano aplicado: ":"Plan applied: ") + (plan.name[lang] || plan.name.pt));
  }

  return (
    <div className="app">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <div className="badge">AF</div>
          <div>
            <div style={{fontWeight:700}}>AuraFarming</div>
            <div className="muted">Fitness Tech</div>
          </div>
        </div>

        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <select value={lang} onChange={e=>setLang(e.target.value)} style={{background:"transparent",color:"inherit",border:"1px solid rgba(255,255,255,0.03)",padding:"6px",borderRadius:8}}>
            <option value="pt">Português</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      <div className="card" style={{marginTop:12, display: view==="treinos" ? "block": "none"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h3 style={{margin:0}}>{t(lang, "meusTreinos")}</h3>
          <div className="muted">{state.treinos.length} • {state.history.length} snaps</div>
        </div>

        <div style={{height:12}}/>
        <div id="treino-list">
          {state.treinos.length===0 ? <div className="muted">{lang==='pt' ? 'Nenhum treino salvo.' : 'No workouts yet.'}</div> :
            state.treinos.slice().reverse().map(tr => (
              <div key={tr.id} className="item" style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <div style={{fontWeight:700}}>{tr.nome}</div>
                    <div className="muted">{tr.repeticoes}</div>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <button className="btn" onClick={()=>{
                      const newName = prompt(lang==='pt' ? "Editar nome:" : "Edit name:", tr.nome);
                      if(newName===null) return;
                      setState(prev => ({ ...prev, treinos: prev.treinos.map(x => x.id===tr.id ? {...x, nome:newName} : x) }));
                    }}>Editar</button>
                    <button className="btn" onClick={()=>{
                      if(!confirm(lang==='pt' ? "Excluir treino?" : "Delete workout?")) return;
                      setState(prev => ({ ...prev, treinos: prev.treinos.filter(x=>x.id!==tr.id) }));
                    }}>Excluir</button>
                  </div>
                </div>
                <div style={{marginTop:8}}>
                  <div className="progress-bar"><div className="progress-fill" style={{width: `${tr.progresso || 0}%`}}/></div>
                  <div className="muted" style={{marginTop:6}}>{tr.progresso || 0}%</div>
                </div>
              </div>
            ))
          }
        </div>

        <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:8}}>
          <button className="btn" onClick={()=>{
            if(!confirm(lang==='pt' ? 'Remover todos os treinos?' : 'Remove all workouts?')) return;
            setState(prev => ({ ...prev, treinos: [] }));
          }}>{lang==='pt' ? 'Limpar todos' : 'Clear all'}</button>
          <button className="primary" onClick={()=>applyPlan(PLANS[0])}>{t(lang,'simularPlano')}</button>
        </div>
      </div>

      <div className="card" style={{marginTop:12, display: view==="planos" ? "block": "none"}}>
        <h3 style={{margin:0}}>{t(lang,"planos")}</h3>
        <p className="muted">{lang==='pt' ? 'Escolha um plano pronto' : 'Choose a ready plan'}</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:8}}>
          {PLANS.map(p => (
            <div key={p.id} className="plan">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{fontWeight:700}}>{p.name[lang] || p.name.pt}</div>
                <div style={{color: 'var(--neon)', fontWeight:700}}>{p.tag}</div>
              </div>
              <div className="muted" style={{marginTop:6}}>{p.desc[lang] || p.desc.pt}</div>
              <ul style={{marginTop:8}}>{p.items.map((it,i)=> <li key={i} className="muted">{it.nome} — {it.reps}</li>)}</ul>
              <div style={{display:"flex",gap:8,marginTop:8}}>
                <button className="primary" onClick={()=>applyPlan(p)}>{t(lang,'aplicarPlano')}</button>
                <button className="ghost" onClick={()=> alert((lang==='pt'?'Preview: ':'Preview: ')+ (p.name[lang]||p.name.pt) )}>{lang==='pt'?'Ver':'View'}</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{marginTop:12, display: view==="nutricao" ? "block": "none"}}>
        <h3 style={{margin:0}}>{t(lang,'nutric')}</h3>
        <p className="muted">{lang==='pt' ? 'Calculadora rápida de necessidades' : 'Quick needs calculator'}</p>
        <div style={{height:8}}/>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <input className="input" placeholder={lang==='pt'?'Peso (kg)':'Weight (kg)'} id="peso"/>
          <input className="input" placeholder={lang==='pt'?'Altura (cm)':'Height (cm)'} id="altura"/>
          <input className="input" placeholder={lang==='pt'?'Idade':'Age'} id="idade"/>
          <select className="input" id="sexo">
            <option value="male">{lang==='pt'?'Masculino':'Male'}</option>
            <option value="female">{lang==='pt'?'Feminino':'Female'}</option>
          </select>
          <select className="input" id="obj">
            <option value="manter">{lang==='pt'?'Manter':'Maintain'}</option>
            <option value="perder">{lang==='pt'?'Perder':'Lose'}</option>
            <option value="ganhar">{lang==='pt'?'Ganhar':'Gain'}</option>
          </select>
        </div>
        <div style={{height:8}}/>
        <div style={{display:"flex",gap:8}}>
          <button className="primary" onClick={()=>{
            const peso = Number(document.getElementById('peso').value) || 0;
            const alt = Number(document.getElementById('altura').value) || 0;
            const idade = Number(document.getElementById('idade').value) || 30;
            const sexo = document.getElementById('sexo').value;
            if(!peso||!alt) return alert(lang==='pt'?'Informe peso e altura':'Enter weight and height');
            let bmr = sexo==='male' ? 10*peso + 6.25*alt - 5*idade + 5 : 10*peso + 6.25*alt - 5*idade -161;
            const tdee = Math.round(bmr * 1.4);
            let target = tdee;
            const obj = document.getElementById('obj').value;
            if(obj==='perder') target = tdee - 400;
            if(obj==='ganhar') target = tdee + 400;
            setState(prev => ({ ...prev, nutri: { peso, alt, idade, sexo, tdee, target } }));
            alert((lang==='pt'?'TDEE estimado: ':'TDEE estimated: ') + tdee + ' kcal');
          }}>{t(lang,'calcular')}</button>
          <button className="ghost" onClick={()=>{
            ['peso','altura','idade'].forEach(id=>document.getElementById(id).value='');
            setState(prev=>({...prev, nutri:{}}));
          }}>{lang==='pt'?'Limpar':'Clear'}</button>
        </div>
      </div>

      <div className="card" style={{marginTop:12, display: view==='progresso' ? 'block' : 'none'}}>
        <h3 style={{margin:0}}>{t(lang,'progresso')}</h3>
        <p className="muted">{lang==='pt'?'Registre snapshots de peso':'Record weight snapshots'}</p>
        <div style={{height:8}}/>
        <div style={{display:'flex',gap:8}}>
          <input className="input full" id="in-snap" placeholder={lang==='pt'?'Peso atual (kg)':'Current weight (kg)'}/>
          <button className="primary" onClick={()=>{
            const v = Number(document.getElementById('in-snap').value) || 0;
            if(!v) return alert(lang==='pt'?'Informe peso':'Enter weight');
            setState(prev => ({ ...prev, history: prev.history.concat({ at: new Date().toISOString(), peso: v }) }));
            document.getElementById('in-snap').value='';
          }}>{t(lang,'registrar')}</button>
        </div>
        <div style={{height:12}}/>
        <div>
          {state.history.length===0 ? <div className="muted">{lang==='pt'?'Nenhum snapshot ainda':'No snapshots yet'}</div> :
            <div>
              <div style={{display:'flex',gap:8,alignItems:'end',height:120}}>
                {(()=> {
                  const max = Math.max(...state.history.map(h=>h.peso));
                  const min = Math.min(...state.history.map(h=>h.peso));
                  const range = Math.max(1, max-min);
                  return state.history.map((h,i)=>{
                    const hPerc = Math.round(((h.peso - min) / range) * 100) + 20;
                    return <div key={i} style={{width:18,height:hPerc,background:'linear-gradient(180deg,var(--neon),var(--accent))',borderRadius:6,textAlign:'center',paddingTop:4}} title={`${new Date(h.at).toLocaleDateString()} — ${h.peso}kg`}><small style={{color:'#001418'}}>{h.peso}</small></div>
                  })
                })()}
              </div>
              <div style={{marginTop:8}} className="muted">
                {state.history.map((h,i)=> <div key={i}>{new Date(h.at).toLocaleDateString()}: {h.peso} kg</div>)}
              </div>
            </div>
          }
        </div>
      </div>

      <div className="card" style={{marginTop:12, display: view==='sugestoes' ? 'block' : 'none'}}>
        <h3 style={{margin:0}}>{t(lang,'sugestoes')}</h3>
        <div style={{height:8}}/>
        <div style={{display:'grid',gap:8}}>
          <div className="muted"><strong>Força:</strong> 4–6 reps, cargas altas, 2–3 min descanso.</div>
          <div className="muted"><strong>Hipertrofia:</strong> 6–12 reps, 60–80% 1RM, 1–2 min descanso.</div>
          <div className="muted"><strong>Cardio:</strong> 150 min/semana intensidade moderada (OMS).</div>
        </div>
      </div>

      <div className="nav">
        <div className={`nav-btn ${view==='treinos'?'active':''}`} onClick={()=>setView('treinos')}><Dumbbell size={18}/> <div style={{fontSize:12}}>{t(lang,'treinos')}</div></div>
        <div className={`nav-btn ${view==='planos'?'active':''}`} onClick={()=>setView('planos')}><Apple size={18}/> <div style={{fontSize:12}}>{t(lang,'planos')}</div></div>
        <div className={`nav-btn ${view==='nutricao'?'active':''}`} onClick={()=>setView('nutricao')}><TrendingUp size={18}/> <div style={{fontSize:12}}>{t(lang,'nutric')}</div></div>
        <div className={`nav-btn ${view==='progresso'?'active':''}`} onClick={()=>setView('progresso')}><TrendingUp size={18}/> <div style={{fontSize:12}}>{t(lang,'progresso')}</div></div>
        <div className={`nav-btn ${view==='sugestoes'?'active':''}`} onClick={()=>setView('sugestoes')}><Brain size={18}/> <div style={{fontSize:12}}>{t(lang,'sugestoes')}</div></div>
      </div>
    </div>
  );
}
