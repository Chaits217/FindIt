import { useCallback, useEffect, useState } from "react";
import { Search, Plus, PackageSearch, MapPin, CalendarDays, Pencil, Trash2, Sparkles, X, HeartHandshake } from "lucide-react";
import { api } from "./api.js";

const blank = { type:"lost", title:"", category:"Electronics", description:"", location:"", date:new Date().toISOString().slice(0,10), contactName:"", contactEmail:"", imageUrl:"" };
const categories = ["Electronics","Bags & Wallets","Keys","Documents","Clothing","Accessories","Books","Other"];

function ReportForm({ initial, close, save }) {
  const [form,setForm] = useState(initial || blank);
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  function change(e) { setForm(p => ({...p,[e.target.name]:e.target.value})); }
  async function submit(e) {
    e.preventDefault(); setError("");
    if (form.title.trim().length < 2) return setError("Item name must be at least 2 characters.");
    if (form.description.trim().length < 5) return setError("Description must be at least 5 characters.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) return setError("Enter a valid email address.");
    if (form.imageUrl && !/^https?:\/\/.+/i.test(form.imageUrl)) return setError("Image URL must begin with http:// or https://");
    setBusy(true);
    try { await save(form); } catch(err) { setError(err.message); } finally { setBusy(false); }
  }
  return <div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&close()}><section className="modal">
    <div className="modal-head"><div><small>COMMUNITY REPORT</small><h2>{initial ? "Edit report" : "Report an item"}</h2></div><button className="icon" onClick={close}><X/></button></div>
    <form onSubmit={submit} className="form-grid">
      <label>Report type<select name="type" value={form.type} onChange={change}><option value="lost">I lost an item</option><option value="found">I found an item</option></select></label>
      <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
      <label className="wide">Item name *<input name="title" required minLength="2" maxLength="80" value={form.title} onChange={change} placeholder="e.g. Black backpack"/></label>
      <label className="wide">Description *<textarea name="description" required minLength="5" maxLength="1000" rows="3" value={form.description} onChange={change} placeholder="Describe identifying features..."/></label>
      <label>Location *<input name="location" required value={form.location} onChange={change} placeholder="Where was it lost/found?"/></label>
      <label>Date *<input type="date" name="date" required max={new Date().toISOString().slice(0,10)} value={form.date.slice(0,10)} onChange={change}/></label>
      <label>Contact name *<input name="contactName" required value={form.contactName} onChange={change}/></label>
      <label>Contact email *<input type="email" name="contactEmail" required value={form.contactEmail} onChange={change}/></label>
      <label className="wide">Image URL (optional)<input type="url" name="imageUrl" value={form.imageUrl||""} onChange={change} placeholder="https://..."/></label>
      {error && <p className="form-error wide">{error}</p>}
      <div className="form-actions wide"><button type="button" className="btn light" onClick={close}>Cancel</button><button className="btn primary" disabled={busy}>{busy?"Saving...":initial?"Save changes":"Publish report"}</button></div>
    </form>
  </section></div>;
}

export default function App() {
  const [items,setItems] = useState([]);
  const [search,setSearch] = useState("");
  const [type,setType] = useState("all");
  const [category,setCategory] = useState("all");
  const [status,setStatus] = useState("open");
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [form,setForm] = useState(null);
  const [matches,setMatches] = useState(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const data=await api.list({search,type:type==="all"?"":type,category:category==="all"?"":category,status:status==="all"?"":status}); setItems(data.items); }
    catch(err) { setError(err.message); }
    finally { setLoading(false); }
  },[search,type,category,status]);
  useEffect(()=>{load();},[load]);

  async function save(payload) {
    if(form?._id) await api.update(form._id,payload); else await api.create(payload);
    setForm(null); setNotice(form?._id?"Report updated.":"Your report was published."); await load();
  }
  async function remove(item) {
    if(!window.confirm("Delete "+item.title+"?")) return;
    try { await api.remove(item._id); setNotice("Report deleted."); await load(); } catch(err) { setError(err.message); }
  }
  async function returned(item) {
    try { await api.update(item._id,{status:"returned"}); setNotice("Item marked as returned."); await load(); } catch(err) { setError(err.message); }
  }
  async function findMatches(item) {
    try { setMatches(await api.matches(item._id)); } catch(err) { setError(err.message); }
  }
  const counts = {total:items.length,lost:items.filter(i=>i.type==="lost").length,found:items.filter(i=>i.type==="found").length,returned:items.filter(i=>i.status==="returned").length};

  return <div className="page">
    <header className="nav"><a className="logo" href="#"><span className="logo-icon"><PackageSearch/></span><span>find<span>it</span><small>LOST & FOUND COMMUNITY</small></span></a><nav><a href="#browse">Browse reports</a><a href="#how">How it works</a></nav><button className="btn primary" onClick={()=>setForm(blank)}><Plus size={17}/> Report an item</button></header>
    <main>
      <section className="hero"><div><span className="tag"><Sparkles size={14}/> A little help goes a long way</span><h1>Lost something?<br/><em>Let's find it together.</em></h1><p>A community platform to report lost belongings, share found items and help them get back to their owners.</p><div className="hero-buttons"><button className="btn primary" onClick={()=>setForm(blank)}><Plus size={17}/> Create a report</button><a className="btn light" href="#browse">Explore reports</a></div><small className="trust"><HeartHandshake size={15}/> Community-powered. Simple. Helpful.</small></div><div className="hero-visual"><div className="orb"></div><div className="hero-icon"><PackageSearch size={76}/></div><div className="float one">👛 <span><b>Wallet found</b><small>Library entrance</small></span></div><div className="float two">🔑 <span><b>Keys reported</b><small>Student center</small></span></div></div></section>
      <section className="stats"><div><b>{counts.total}</b><small>Visible reports</small></div><div><b>{counts.lost}</b><small>Lost reports</small></div><div><b>{counts.found}</b><small>Found reports</small></div><div><b>{counts.returned}</b><small>Returned items</small></div></section>
      <section id="browse" className="browse"><div className="section-head"><div><small>COMMUNITY BOARD</small><h2>Explore reported items</h2><p>Search the board and see if something looks familiar.</p></div><button className="btn light" onClick={load}>↻ Refresh</button></div>
        <div className="filters"><div className="search"><Search size={18}/><input placeholder="Search item, category or location..." value={search} onChange={e=>setSearch(e.target.value)}/></div><select value={type} onChange={e=>setType(e.target.value)}><option value="all">All reports</option><option value="lost">Lost only</option><option value="found">Found only</option></select><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select><select value={status} onChange={e=>setStatus(e.target.value)}><option value="open">Open reports</option><option value="returned">Returned</option><option value="all">All statuses</option></select></div>
        {notice&&<div className="notice">{notice}<button onClick={()=>setNotice("")}>×</button></div>}{error&&<div className="error">{error}<button onClick={load}>Retry</button></div>}
        {loading?<div className="empty">Loading reports...</div>:items.length===0?<div className="empty"><PackageSearch size={38}/><h3>No reports found</h3><p>Try changing filters or create the first report.</p><button className="btn primary" onClick={()=>setForm(blank)}>Report an item</button></div>:<div className="cards">{items.map(item=><article className="item" key={item._id}><div className="item-labels"><span className={"pill "+item.type}>{item.type} item</span><span className="state">{item.status}</span></div>{item.imageUrl?<img src={item.imageUrl} alt={item.title} onError={e=>e.currentTarget.style.display="none"}/>:<div className="no-image"><PackageSearch size={30}/><small>No image provided</small></div>}<div className="item-body"><small className="category">{item.category}</small><h3>{item.title}</h3><p>{item.description}</p><small className="meta"><MapPin size={14}/>{item.location}</small><small className="meta"><CalendarDays size={14}/>{new Date(item.date).toLocaleDateString()}</small><div className="actions"><button className="match" onClick={()=>findMatches(item)}><Sparkles size={14}/> Find matches</button><button className="icon" title="Edit" onClick={()=>setForm(item)}><Pencil size={15}/></button>{item.status==="open"&&<button className="icon" title="Mark returned" onClick={()=>returned(item)}>✓</button>}<button className="icon red" title="Delete" onClick={()=>remove(item)}><Trash2 size={15}/></button></div></div></article>)}</div>}
      </section>
      <section id="how" className="how"><small>THREE SIMPLE STEPS</small><h2>Good things find their way back.</h2><div className="steps"><div><b>01</b><h3>Post a report</h3><p>Share what went missing or what you found, with useful details.</p></div><div><b>02</b><h3>Browse & match</h3><p>Search reports and check suggestions by category and location.</p></div><div><b>03</b><h3>Reconnect</h3><p>Use the report contact details to coordinate a safe return.</p></div></div></section>
    </main>
    <footer><a className="logo" href="#">find<span>it</span></a><span>Built to make lost things found again.</span><span>Use sample contact details in public demos.</span></footer>
    {form&&<ReportForm initial={form._id?form:null} close={()=>setForm(null)} save={save}/>}
    {matches&&<div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&setMatches(null)}><section className="modal"><div className="modal-head"><div><small>SMART MATCH</small><h2>Possible matches</h2><p>Rule-based suggestions using category, location and similar names.</p></div><button className="icon" onClick={()=>setMatches(null)}><X/></button></div>{matches.matches.length===0?<div className="empty">No possible matches yet. Check again after more reports are added.</div>:matches.matches.map(m=><div className="match-row" key={m.item._id}><div><b>{m.item.title}</b><p>{m.item.type} · {m.item.category} · {m.item.location}</p><small>{m.reasons.join(" · ")}</small></div><strong>{m.score}% match</strong></div>)}</section></div>}
  </div>;
}