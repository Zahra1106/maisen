import React,{useState,useEffect,useRef} from 'react';
import ReactDOM from 'react-dom/client';
import htm from 'htm';
import './index.css';
import {IMG} from './images.js';
const html=htm.bind(React.createElement);
const CATS=['All','Starters','Main Course','Fast Food','Desserts','Drinks'];
const DISHES=[
{id:1,c:'Starters',n:'Seared Scallops',d:'Hokkaido scallops, cauliflower purée, brown butter, caviar.',p:28,t:'Chef’s pick'},
{id:2,c:'Starters',n:'Burrata & Heirloom',d:'Creamy burrata, heirloom tomatoes, basil oil, aged balsamic.',p:19},
{id:3,c:'Starters',n:'Truffle Velouté',d:'Silky wild mushroom soup, black truffle, toasted brioche.',p:16},
{id:4,c:'Main Course',n:'Wagyu Ribeye',d:'A5 wagyu, bone-marrow jus, smoked potato, charred greens.',p:84,t:'Signature'},
{id:5,c:'Main Course',n:'Saffron Lobster Risotto',d:'Butter-poached lobster, Persian saffron, parmesan crisp.',p:52},
{id:6,c:'Main Course',n:'Mughlai Lamb Shank',d:'Slow-braised 12 hours, royal gravy, saffron pilaf.',p:46},
{id:7,c:'Fast Food',n:'Aurelia Wagyu Burger',d:'Wagyu patty, aged cheddar, truffle mayo, brioche bun.',p:24,t:'Popular'},
{id:8,c:'Fast Food',n:'Gold Truffle Fries',d:'Hand-cut fries, parmesan, truffle salt, garlic aioli.',p:12},
{id:9,c:'Fast Food',n:'Smoked Chicken Wrap',d:'Charred chicken, pickled slaw, harissa yoghurt.',p:15},
{id:10,c:'Desserts',n:'Gold Leaf Fondant',d:'Molten Valrhona chocolate, 24k gold leaf, vanilla bean gelato.',p:18,t:'Signature'},
{id:11,c:'Desserts',n:'Pistachio Crème Brûlée',d:'Sicilian pistachio custard, caramelised sugar crust.',p:14},
{id:12,c:'Desserts',n:'Berry Pavlova',d:'Crisp meringue, whipped cream, macerated summer berries.',p:13},
{id:13,c:'Drinks',n:'Smoked Old Fashioned',d:'Bourbon, demerara, orange bitters, applewood smoke.',p:17},
{id:14,c:'Drinks',n:'Rose Champagne Coupe',d:'Brut rosé, rose syrup, dried petals.',p:21},
{id:15,c:'Drinks',n:'Saffron Chai Latte',d:'Kashmiri saffron, cardamom, steamed milk, honey.',p:7}];
const REVIEWS=[
{n:'Sara Khan',r:5,t:'The wagyu ribeye was the best I’ve had anywhere. Service felt effortless and the room is breathtaking.'},
{n:'James Whitaker',r:5,t:'Gold leaf fondant is pure theatre. We came for an anniversary and left already planning the next visit.'},
{n:'Ayesha Malik',r:5,t:'Authentic flavours elevated beautifully. The lamb shank tasted like home, plated like art.'}];
const NAV=['About','Menu','Offers','Gallery','Reserve','Reviews','Contact'];
const go=id=>document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:'smooth'});

const Img=({src,alt='',cls='',style})=>{const[bad,sb]=useState(false);return html`<div className=${'img '+cls} style=${style}>${!bad&&html`<img src=${src} alt=${alt} loading="lazy" onError=${()=>sb(true)}/>`}</div>`};
const Plate=({src,alt,cls='',style})=>html`<div className=${'plate '+cls} style=${style}><${Img} src=${src} alt=${alt}/></div>`;
function Reveal({children,cls=''}){const r=useRef();useEffect(()=>{const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){r.current.classList.add('in');o.disconnect()}},{threshold:.12});o.observe(r.current);return()=>o.disconnect()},[]);return html`<div ref=${r} className=${'rv '+cls}>${children}</div>`}
const Head=({e,t,p})=>html`<${Reveal} cls="hd"><span className="eyebrow">${e}</span><h2 dangerouslySetInnerHTML=${{__html:t}}/>${p&&html`<p>${p}</p>`}<//>`;

function Nav({count,openCart}){const[o,so]=useState(false),[s,ss]=useState(false);
useEffect(()=>{const f=()=>ss(scrollY>60);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
return html`<nav className=${s?'sc':''}><a className="logo" href="#" onClick=${e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})}}>Maison <span>Aurelia</span></a>
<div className=${'links'+(o?' on':'')}>${NAV.map(l=>html`<a key=${l} href=${'#'+l.toLowerCase()} onClick=${e=>{e.preventDefault();so(false);go(l)}}>${l}</a>`)}</div>
<div style=${{display:'flex',gap:16,alignItems:'center'}}><button className="cartb" aria-label="Cart" onClick=${openCart}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>${count>0&&html`<b>${count}</b>`}</button>
<button className=${'burger'+(o?' x':'')} aria-label="Menu" onClick=${()=>so(!o)}><i/><i/><i/></button></div></nav>`}

const Hero=()=>html`<header className="hero" id="home"><div className="hero-bg"><${Img} src=${IMG.hero} alt="Gourmet dish"/></div>
<${Plate} src=${IMG.heroPlates[0]} alt="Signature dish" cls="fl" style=${{width:'min(22vw,260px)',left:'4%',top:'22%'}}/>
<${Plate} src=${IMG.heroPlates[1]} alt="Chef special" cls="fl" style=${{width:'min(18vw,210px)',right:'5%',top:'18%'}}/>
<${Plate} src=${IMG.heroPlates[2]} alt="Dessert" cls="fl" style=${{width:'min(15vw,170px)',right:'12%',bottom:'10%'}}/>
<span className="eyebrow" style=${{position:'relative',zIndex:2}}>Luxury fine dining · Est. 2012</span>
<h1 className="big">Maison<br/><em>Aurelia</em></h1><p className="t">Where fire meets finesse — an evening you’ll remember.</p>
<div className="cta"><button className="btn" onClick=${()=>go('menu')}>Explore Menu →</button><button className="btn ghost" onClick=${()=>go('reserve')}>Book a Table</button></div>
<div className="scroll">Scroll ↓</div></header>`;

const About=()=>html`<section id="about"><div className="wrap about">
<${Reveal}><span className="eyebrow">Our story</span><h2>A table where <em>craft</em> meets celebration</h2>
<p>Since 2012, Maison Aurelia has brought together French technique and the bold spices of the subcontinent. Every plate is built from ingredients sourced within hours — and finished at the pass with gold-standard care.</p>
<p>Our dining room, draped in velvet and candlelight, seats just sixty guests so every evening feels private.</p>
<div className="chef"><div className="avatar"><${Img} src=${IMG.chef} alt="Chef Rafael Moreau"/></div><div><h3 style=${{fontSize:22}}>Chef Rafael Moreau</h3><small style=${{color:'var(--mu)'}}>Two Michelin stars · Paris, Dubai, Lahore</small></div></div>
<div className="stats"><div><b>12+</b><span>Years</span></div><div><b>60</b><span>Seats</span></div><div><b>4.9★</b><span>Rating</span></div></div><//>
<${Reveal} cls="collage">${IMG.about.map((t,i)=>html`<div key=${t.label} className="tile" style=${{marginTop:i%2?30:0}}><${Img} src=${t.src} alt=${t.label}/><small>${t.label}</small></div>`)}<//></div></section>`;

function Menu({cart,add,setQty}){const[cat,setCat]=useState('All');const list=DISHES.filter(d=>cat==='All'||d.c===cat);
return html`<section className="menu" id="menu"><div className="wrap"><${Head} e="The menu" t="Dishes worth <em>the journey</em>" p="Seasonal, sourced with care, and cooked over open fire."/>
<div className="tabs">${CATS.map(c=>html`<button key=${c} className=${'tab'+(cat===c?' on':'')} onClick=${()=>setCat(c)}>${c}</button>`)}</div>
<div className="grid">${list.map((d,i)=>{const q=cart[d.id]||0;return html`<div className="card" key=${cat+d.id} style=${{animationDelay:i*70+'ms'}}>${d.t&&html`<span className="tag">${d.t}</span>`}
<${Plate} src=${IMG.dish(d.id)} alt=${d.n}/><h3>${d.n}</h3><p>${d.d}</p><div className="row"><span className="pr">$${d.p}</span>
${q?html`<div className="qty"><button onClick=${()=>setQty(d.id,q-1)}>−</button><span>${q}</span><button onClick=${()=>setQty(d.id,q+1)}>+</button></div>`:html`<button className="btn sm" onClick=${()=>add(d)}>Add to cart</button>`}</div></div>`})}</div></div></section>`}

function Offers({add,toast}){const sp=DISHES[3];
return html`<section className="offers" id="offers"><div className="wrap"><${Head} e="Special offers" t="Indulge for <em>less</em>"/>
<div className="og"><${Reveal} cls="special"><${Plate} src=${IMG.special} alt="Today’s special"/><div><span className="eyebrow">Today’s special · 15% off</span><h3>Wagyu Ribeye with bone-marrow jus</h3><p style=${{margin:'12px 0 22px'}}>Only 12 portions tonight. <s>$${sp.p}</s> <b>$${Math.round(sp.p*.85)}</b></p>
<button className="btn" onClick=${()=>add({...sp,p:Math.round(sp.p*.85)})}>Add special →</button></div><//>
<${Reveal} cls="promo"><b>20% OFF</b><h3 style=${{fontSize:24,margin:'6px 0'}}>Your first reservation</h3><p>Dine with us for the first time and enjoy a welcome discount.</p><button className="code" onClick=${()=>{navigator.clipboard?.writeText('AURELIA20').catch(()=>{});toast('Code AURELIA20 copied')}}>AURELIA20</button><//>
<${Reveal} cls="promo"><b>Free dessert</b><h3 style=${{fontSize:24,margin:'6px 0'}}>Sunday tasting menu</h3><p>Six courses with wine pairing, and a gold-leaf fondant on us.</p><button className="btn sm ghost" style=${{marginTop:14}} onClick=${()=>go('reserve')}>Reserve Sunday</button><//></div></div></section>`}

function Gallery(){const[o,so]=useState(null);return html`<section id="gallery"><div className="wrap"><${Head} e="Gallery" t="A feast for <em>the eyes</em>"/>
<div className="gal">${IMG.gallery.map((g,i)=>html`<div key=${i} className="tile" onClick=${()=>so(g)} style=${{minHeight:i%3?190:290}}><${Img} src=${g.src} alt=${g.label}/><small>${g.label}</small></div>`)}</div></div>
${o&&html`<div className="lb" onClick=${()=>so(null)}><div><${Img} src=${o.src} alt=${o.label}/><small>${o.label}</small></div></div>`}</section>`}

function Reserve({toast}){const E={name:'',phone:'',email:'',date:'',time:'',guests:'2',note:''};const[f,sf]=useState(E),[er,se]=useState({}),[busy,sb]=useState(false);
const set=k=>e=>sf({...f,[k]:e.target.value});const today=new Date().toISOString().slice(0,10);
const check=()=>{const x={};if(f.name.trim().length<2)x.name='Please enter your full name';if(!/^\+?[\d\s-]{9,15}$/.test(f.phone))x.phone='Enter a valid phone number';if(!/^\S+@\S+\.\S+$/.test(f.email))x.email='Enter a valid email';
if(!f.date||f.date<today)x.date='Choose today or a future date';if(!f.time)x.time='Select a time';return x};
const submit=e=>{e.preventDefault();const x=check();se(x);if(Object.keys(x).length){toast('Please fix the highlighted fields',1);return}sb(true);setTimeout(()=>{sb(false);sf(E);toast(`Table booked for ${f.guests} on ${f.date} at ${f.time}. See you soon!`)},1400)};
const Fld=({k,l,t='text',w,children})=>html`<div className=${'f'+(w?' w':'')+(er[k]?' bad':'')}><label>${l}</label>${children||html`<input type=${t} value=${f[k]} onChange=${set(k)} min=${k==='date'?today:undefined}/>`}${er[k]&&html`<span className="err">${er[k]}</span>`}</div>`;
return html`<section className="reserve" id="reserve"><div className="wrap rg"><${Reveal}><span className="eyebrow">Reservations</span><h2>Reserve <em>your evening</em></h2><p style=${{color:'var(--cr2)',marginBottom:24}}>Tables fill quickly on weekends. For parties over 10, call us and we’ll arrange a private room.</p>
<ul className="info"><li>Mon – Thu<b>6 PM – 11 PM</b></li><li>Fri – Sat<b>6 PM – 1 AM</b></li><li>Sunday brunch<b>12 PM – 4 PM</b></li><li>Dress code<b>Smart elegant</b></li></ul><//>
<${Reveal}><form onSubmit=${submit} noValidate><${Fld} k="name" l="Full name"/><${Fld} k="phone" l="Phone" t="tel"/><${Fld} k="email" l="Email" t="email" w=${1}/><${Fld} k="date" l="Date" t="date"/>
<${Fld} k="time" l="Time"><select value=${f.time} onChange=${set('time')}><option value="">Select</option>${['18:00','19:00','20:00','21:00','22:00'].map(t=>html`<option key=${t}>${t}</option>`)}</select><//>
<${Fld} k="guests" l="Guests" w=${1}><select value=${f.guests} onChange=${set('guests')}>${[1,2,3,4,5,6,7,8,9,10].map(n=>html`<option key=${n}>${n}</option>`)}</select><//>
<div className="f w"><label>Special requests</label><textarea rows="3" value=${f.note} onChange=${set('note')}/></div>
<div className="f w"><button className="btn" disabled=${busy}>${busy?'Booking…':'Confirm reservation'}</button></div></form><//></div></section>`}

const Reviews=()=>html`<section id="reviews"><div className="wrap"><${Head} e="Guest reviews" t="Words from <em>our table</em>"/><div className="rvs">${REVIEWS.map((r,i)=>html`<${Reveal} key=${r.n} cls="rev"><div className="stars">${'★'.repeat(r.r)}</div><p>${r.t}</p><div className="who"><${Img} src=${IMG.reviewer(i)} alt=${r.n} cls="av"/><h4>${r.n}</h4></div><//>`)}</div></div></section>`;

function Contact({toast}){const[f,sf]=useState({n:'',m:''});const send=e=>{e.preventDefault();if(!f.n||!/^\S+@\S+\.\S+$/.test(f.e)||f.m.length<5)return toast('Please complete all fields correctly',1);sf({n:'',m:''});toast('Message sent — we’ll reply within a day')};
return html`<section id="contact" style=${{background:'var(--bk2)'}}><div className="wrap"><${Head} e="Contact" t="Find <em>Maison Aurelia</em>"/><div className="cg"><${Reveal}>
<div className="cl"><span>Visit</span>18 Gulberg Boulevard, Lahore, Pakistan</div><div className="cl"><span>Call</span>+92 42 3500 1800</div><div className="cl"><span>Email</span>reserve@maisonaurelia.com</div>
<form onSubmit=${send} noValidate style=${{marginTop:20,gridTemplateColumns:'1fr'}}><input placeholder="Your name" value=${f.n} onChange=${e=>sf({...f,n:e.target.value})}/><input placeholder="Email" value=${f.e} onChange=${e=>sf({...f,e:e.target.value})}/><textarea rows="3" placeholder="Message" value=${f.m} onChange=${e=>sf({...f,m:e.target.value})}/><div><button className="btn">Send message</button></div></form>
<div className="soc">${['IG','FB','X','YT'].map(s=>html`<a key=${s} href="#" onClick=${e=>e.preventDefault()}>${s}</a>`)}</div><//>
<${Reveal} cls="map"><div><p className="serif" style=${{fontSize:24}}>Gulberg, Lahore</p><a className="btn sm" style=${{marginTop:14}} href="https://www.google.com/maps/search/?api=1&query=Gulberg+Boulevard+Lahore" target="_blank" rel="noopener">Open in Google Maps</a></div><//></div></div></section>`}

const Footer=()=>html`<footer><div className="fg"><div><a className="logo" href="#">Maison <span>Aurelia</span></a><p style=${{marginTop:12}}>Luxury fine dining. Fire, spice and finesse since 2012.</p></div>
<div><h5>Explore</h5>${NAV.slice(0,5).map(l=>html`<a key=${l} href=${'#'+l.toLowerCase()} onClick=${e=>{e.preventDefault();go(l)}}>${l}</a>`)}</div>
<div><h5>Hours</h5><p>Mon–Thu 6–11 PM</p><p>Fri–Sat 6 PM–1 AM</p><p>Sun 12–4 PM</p></div><div><h5>Contact</h5><p>18 Gulberg Blvd, Lahore</p><p>+92 42 3500 1800</p><p>reserve@maisonaurelia.com</p></div></div>
<div className="cp">© 2026 Maison Aurelia. All rights reserved.</div></footer>`;

function Cart({open,close,cart,setQty,toast,clear}){const rows=DISHES.map(d=>({...d,q:cart[d.id]||0})).filter(d=>d.q);const tot=rows.reduce((a,d)=>a+d.q*(cart['p'+d.id]||d.p),0);
return html`<div><div className=${'ov'+(open?' on':'')} onClick=${close}/><aside className=${'drawer'+(open?' on':'')}><div className="dh"><h3>Your order</h3><button onClick=${close} aria-label="Close">×</button></div>
<div className="items">${rows.length?rows.map(d=>html`<div className="it" key=${d.id}><${Plate} src=${IMG.dish(d.id)} alt=${d.n}/><div><b>${d.n}</b><small>$${cart['p'+d.id]||d.p}</small></div><div className="qty"><button onClick=${()=>setQty(d.id,d.q-1)}>−</button><span>${d.q}</span><button onClick=${()=>setQty(d.id,d.q+1)}>+</button></div></div>`):html`<p style=${{textAlign:'center',marginTop:60,color:'var(--mu)'}}>Your cart is empty.<br/>Add a dish from the menu.</p>`}</div>
<div className="df"><div className="tot"><span>Total</span><span>$${tot}</span></div><button className="btn" onClick=${()=>{if(!rows.length)return toast('Add something first',1);clear();close();toast('Order placed! Ready in 30 minutes')}}>Place order</button></div></aside></div>`}

function App(){const[ld,sl]=useState(true),[cart,sc]=useState({}),[open,so]=useState(false),[ts,st]=useState([]);
useEffect(()=>{setTimeout(()=>sl(false),1500)},[]);
const toast=(m,er)=>{const id=Math.random();st(t=>[...t,{id,m,er}]);setTimeout(()=>st(t=>t.filter(x=>x.id!==id)),3200)};
const setQty=(id,q)=>sc(c=>{const n={...c};if(q<=0){delete n[id];delete n['p'+id]}else n[id]=q;return n});
const add=d=>{sc(c=>({...c,[d.id]:(c[d.id]||0)+1,['p'+d.id]:d.p}));toast(d.n+' added to cart')};
const count=DISHES.reduce((a,d)=>a+(cart[d.id]||0),0);
return html`<div><div className=${'loader'+(ld?'':' off')}><div><b>Maison Aurelia</b><i/><small style=${{letterSpacing:'.3em',color:'var(--mu)'}}>PREPARING YOUR TABLE</small></div></div>
<${Nav} count=${count} openCart=${()=>so(true)}/><${Hero}/><${About}/><${Menu} cart=${cart} add=${add} setQty=${setQty}/><${Offers} add=${add} toast=${toast}/><${Gallery}/><${Reserve} toast=${toast}/><${Reviews}/><${Contact} toast=${toast}/><${Footer}/>
<${Cart} open=${open} close=${()=>so(false)} cart=${cart} setQty=${setQty} toast=${toast} clear=${()=>sc({})}/>
<div className="toasts">${ts.map(t=>html`<div key=${t.id} className=${'toast'+(t.er?' er':'')}>${t.m}</div>`)}</div></div>`}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
