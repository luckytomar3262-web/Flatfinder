import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search, MapPin, Home, Users, Shield, Star, Heart,
  Filter, X, LogOut, Eye, EyeOff, Plus, Trash2,
  Phone, Mail, Building, CheckCircle, ArrowRight, Lock,
  Bed, Calendar, Check, Wifi, Car, Wind,
  Monitor, Settings, User, Menu, AlertCircle, DollarSign, TrendingUp,
  Camera, ChevronLeft, ChevronRight, MessageCircle, Send, Lock as LockIcon
} from "lucide-react";
import {
  BarChart as RBC, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, CartesianGrid
} from "recharts";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const ROOMS_INITIAL = [
  { id:1, title:"Modern Studio near Metro", loc:"Karol Bagh, New Delhi", price:11000, type:"Studio", beds:1, baths:1, sqft:380, rating:4.7, reviews:18, available:true, amenities:["WiFi","AC","TV","Kitchen"], desc:"Bright and airy studio apartment with modern interiors. Walking distance from Karol Bagh Metro station. Fully furnished with all basic amenities included. Ideal for working professionals.", color:"#6366f1", owner:{name:"Priya Mehta",phone:"+91 98100 12345",email:"priya@email.com"}, posted:"10 Jan 2024", verified:true, featured:true },
  { id:2, title:"Spacious 2BHK with Parking", loc:"Lajpat Nagar, New Delhi", price:22000, type:"2BHK", beds:2, baths:2, sqft:900, rating:4.9, reviews:31, available:true, amenities:["WiFi","AC","Parking","TV","Kitchen","Washing Machine"], desc:"Excellent 2BHK on the 3rd floor with dedicated parking. Two well-ventilated bedrooms, spacious living area, and modular kitchen. Gated society with 24/7 security.", color:"#10b981", owner:{name:"Amit Singh",phone:"+91 99110 23456",email:"amit@email.com"}, posted:"8 Jan 2024", verified:true, featured:true },
  { id:3, title:"Affordable PG Room for Girls", loc:"Mayur Vihar, New Delhi", price:7500, type:"PG", beds:1, baths:1, sqft:150, rating:4.3, reviews:45, available:true, amenities:["WiFi","Kitchen"], desc:"Safe and comfortable PG accommodation for working women. Meals provided (breakfast & dinner). CCTV surveillance. No brokerage. Close to Mayur Vihar Metro.", color:"#ec4899", owner:{name:"Mrs. Kapoor",phone:"+91 95550 34567",email:"kapoor@email.com"}, posted:"12 Jan 2024", verified:false, featured:false },
  { id:4, title:"Luxury 3BHK South Delhi", loc:"Greater Kailash, New Delhi", price:45000, type:"3BHK", beds:3, baths:3, sqft:1600, rating:5.0, reviews:12, available:true, amenities:["WiFi","AC","Parking","TV","Kitchen"], desc:"Premium 3BHK in one of South Delhi's most sought-after localities. Fully furnished with high-end fittings. Luxury gated complex with gym, pool, and clubhouse.", color:"#f59e0b", owner:{name:"Rajesh Gupta",phone:"+91 98210 45678",email:"rajesh@email.com"}, posted:"5 Jan 2024", verified:true, featured:true },
  { id:5, title:"Bachelor Room in Rohini", loc:"Rohini Sector 7, Delhi", price:6000, type:"Single Room", beds:1, baths:1, sqft:120, rating:4.1, reviews:27, available:true, amenities:["WiFi","Kitchen"], desc:"Affordable single room for bachelors. Separate washroom, 24hr water supply, ground floor. Friendly landlord on premises.", color:"#3b82f6", owner:{name:"Suresh Kumar",phone:"+91 94440 56789",email:"suresh@email.com"}, posted:"14 Jan 2024", verified:false, featured:false },
  { id:6, title:"1BHK with Balcony & Park Views", loc:"Dwarka Sector 12, Delhi", price:14500, type:"1BHK", beds:1, baths:1, sqft:550, rating:4.6, reviews:22, available:false, amenities:["WiFi","AC","TV","Kitchen"], desc:"Charming 1BHK with a beautiful balcony overlooking a park. Semi-furnished. Peaceful locality. Metro connectivity within 5 min walk.", color:"#8b5cf6", owner:{name:"Neha Agarwal",phone:"+91 97770 67890",email:"neha@email.com"}, posted:"28 Dec 2023", verified:true, featured:false },
  { id:7, title:"Shared Room in Noida IT Hub", loc:"Sector 62, Noida", price:5500, type:"Shared", beds:1, baths:1, sqft:100, rating:4.0, reviews:38, available:true, amenities:["WiFi","AC","Kitchen"], desc:"Triple sharing room near IT hub. Ideal for software engineers. All utilities included. 5-min walk from Noida Electronic City Metro.", color:"#14b8a6", owner:{name:"IT Hub PG",phone:"+91 96660 78901",email:"ithub@email.com"}, posted:"11 Jan 2024", verified:true, featured:false },
  { id:8, title:"Premium 2BHK in Gurugram", loc:"DLF Phase 2, Gurugram", price:35000, type:"2BHK", beds:2, baths:2, sqft:1100, rating:4.8, reviews:16, available:true, amenities:["WiFi","AC","Parking","TV","Kitchen"], desc:"Well-maintained 2BHK in DLF Phase 2. Walking distance from Cyber Hub. Furnished with quality furniture. Society has gym and jogging track.", color:"#f43f5e", owner:{name:"DLF Estates",phone:"+91 98880 89012",email:"dlf@email.com"}, posted:"9 Jan 2024", verified:true, featured:true },
  { id:9, title:"1RK near Delhi University", loc:"North Campus, Delhi", price:9000, type:"1RK", beds:1, baths:1, sqft:280, rating:4.4, reviews:29, available:true, amenities:["WiFi","Kitchen","TV"], desc:"Perfect for students. Close to Delhi University North Campus. Safe neighborhood with 24hr electricity and water supply. Owner stays on ground floor.", color:"#22c55e", owner:{name:"DU Rentals",phone:"+91 99990 90123",email:"du@email.com"}, posted:"13 Jan 2024", verified:false, featured:false },
  { id:10, title:"Furnished Studio in Noida", loc:"Sector 137, Noida", price:16000, type:"Studio", beds:1, baths:1, sqft:420, rating:4.7, reviews:14, available:true, amenities:["WiFi","AC","Parking","TV","Kitchen"], desc:"Ultra-modern studio apartment with full furnishing. New construction, never occupied. Part of a gated township with all amenities included.", color:"#f97316", owner:{name:"Noida Properties",phone:"+91 98760 01234",email:"noida@email.com"}, posted:"7 Jan 2024", verified:true, featured:true },
  { id:11, title:"3BHK Independent House", loc:"Vaishali, Ghaziabad", price:28000, type:"3BHK", beds:3, baths:2, sqft:1800, rating:4.5, reviews:8, available:false, amenities:["AC","Parking","Kitchen"], desc:"Entire ground floor of an independent house. Has a private garden area. Very spacious for families. Vegetarians preferred.", color:"#a855f7", owner:{name:"Garg Family",phone:"+91 93330 12345",email:"garg@email.com"}, posted:"2 Jan 2024", verified:true, featured:false },
  { id:12, title:"Room with Attached Bath in Saket", loc:"Saket, New Delhi", price:13000, type:"Single Room", beds:1, baths:1, sqft:200, rating:4.6, reviews:20, available:true, amenities:["WiFi","AC","TV"], desc:"Private room with attached bathroom in a 3BHK flat. Sharing with 2 working professionals. Very hygienic and well-maintained. Close to Saket Metro.", color:"#ef4444", owner:{name:"Anjali Roy",phone:"+91 88880 23456",email:"anjali@email.com"}, posted:"15 Jan 2024", verified:true, featured:false },
];

const USERS_INITIAL = [
  { id:1, name:"Admin User", email:"admin@flatfinder.com", password:"admin123", role:"admin", joined:"Jun 2023", avatar:"AU", savedRooms:[] },
  { id:2, name:"John Doe", email:"john@example.com", password:"password123", role:"user", joined:"Sep 2023", avatar:"JD", savedRooms:[1,4,8] },
  { id:3, name:"Priya Sharma", email:"priya@example.com", password:"user123", role:"user", joined:"Nov 2023", avatar:"PS", savedRooms:[2,7] },
  { id:4, name:"Rahul Verma", email:"rahul@example.com", password:"rahul123", role:"user", joined:"Jan 2024", avatar:"RV", savedRooms:[] },
];

const ROOM_TYPES = ["All","Studio","1RK","1BHK","2BHK","3BHK","PG","Shared","Single Room"];
const AMENITY_ICONS = { WiFi:Wifi, AC:Wind, TV:Monitor, Parking:Car, Kitchen:Home };
const PIE_COLORS = ["#6366f1","#10b981","#f59e0b","#ef4444","#8b5cf6","#14b8a6","#f43f5e","#3b82f6"];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const Stars = ({ rating }) => (
  <span className="inline-flex items-center gap-0.5">
    {[1,2,3,4,5].map(i => (
      <Star key={i} size={13} style={{color: i <= Math.floor(rating) ? "#facc15" : "#e5e7eb", fill: i <= Math.floor(rating) ? "#facc15" : "#e5e7eb"}} />
    ))}
    <span style={{fontSize:12,color:"#6b7280",marginLeft:3}}>{rating}</span>
  </span>
);

const Badge = ({ text, green, red, blue, gray }) => {
  const bg = red ? "#fee2e2" : green ? "#dcfce7" : blue ? "#dbeafe" : gray ? "#f3f4f6" : "#e0e7ff";
  const fg = red ? "#b91c1c" : green ? "#15803d" : blue ? "#1d4ed8" : gray ? "#6b7280" : "#4338ca";
  return <span style={{background:bg,color:fg,fontSize:11,fontWeight:500,padding:"2px 8px",borderRadius:20,whiteSpace:"nowrap"}}>{text}</span>;
};

const AmenityTag = ({ name }) => {
  const Icon = AMENITY_ICONS[name] || Check;
  return (
    <span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"4px 8px",background:"#eef2ff",color:"#4338ca",borderRadius:6,fontSize:11}}>
      <Icon size={10} />{name}
    </span>
  );
};

const Avatar = ({ initials, size=36, bg="#e0e7ff", fg="#4338ca" }) => (
  <div style={{width:size,height:size,borderRadius:"50%",background:bg,color:fg,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:size*0.35,flexShrink:0}}>
    {initials}
  </div>
);

const RoomCard = ({ room, saved, onSave, onView, user }) => (
  <div onClick={() => onView(room)} style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",boxShadow:"0 1px 4px rgba(0,0,0,0.06)",overflow:"hidden",cursor:"pointer",transition:"box-shadow 0.2s"}}
    onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.12)"}
    onMouseLeave={e=>e.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.06)"}>
    <div style={{height:160,background:room.color,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}>
      {room.images && room.images.length > 0
        ? <img src={room.images[0]} alt={room.title} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
        : <div style={{textAlign:"center",color:"#fff"}}>
            <Building size={36} style={{margin:"0 auto 6px",opacity:0.85}} />
            <span style={{fontSize:13,fontWeight:500,opacity:0.9}}>{room.type}</span>
          </div>
      }
      {room.images && room.images.length > 1 && (
        <span style={{position:"absolute",bottom:7,right:8,background:"rgba(0,0,0,0.55)",color:"#fff",fontSize:10,padding:"2px 7px",borderRadius:12,fontWeight:500,zIndex:1}}>
          📷 {room.images.length}
        </span>
      )}
      <div style={{position:"absolute",top:10,left:10,display:"flex",gap:6}}>
        {room.verified && <span style={{background:"rgba(255,255,255,0.92)",color:"#4338ca",fontSize:10,padding:"2px 7px",borderRadius:20,fontWeight:600,display:"flex",alignItems:"center",gap:3}}><CheckCircle size={9}/>Verified</span>}
        {!room.available && <span style={{background:"#ef4444",color:"#fff",fontSize:10,padding:"2px 7px",borderRadius:20,fontWeight:600}}>Occupied</span>}
      </div>
      {user && (
        <button onClick={e=>{e.stopPropagation();onSave(room.id);}} style={{position:"absolute",top:10,right:10,background:"rgba(255,255,255,0.9)",border:"none",borderRadius:"50%",width:30,height:30,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <Heart size={14} style={{color:saved?"#ef4444":"#94a3b8",fill:saved?"#ef4444":"none"}} />
        </button>
      )}
    </div>
    <div style={{padding:"14px 16px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,marginBottom:4}}>
        <h3 style={{fontSize:13,fontWeight:600,color:"#111827",lineHeight:1.35,margin:0}}>{room.title}</h3>
        <span style={{color:"#4338ca",fontWeight:700,fontSize:13,whiteSpace:"nowrap"}}>₹{room.price.toLocaleString()}/mo</span>
      </div>
      <p style={{fontSize:11,color:"#94a3b8",display:"flex",alignItems:"center",gap:3,margin:"0 0 8px"}}><MapPin size={9}/>{room.loc}</p>
      <div style={{display:"flex",gap:12,fontSize:11,color:"#64748b",marginBottom:10}}>
        <span style={{display:"flex",alignItems:"center",gap:3}}><Bed size={10}/>{room.beds} Bed</span>
        <span>{room.baths} Bath</span>
        <span>{room.sqft} sqft</span>
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:10}}>
        {room.amenities.slice(0,3).map(a=><AmenityTag key={a} name={a}/>)}
        {room.amenities.length>3 && <span style={{fontSize:11,color:"#94a3b8",alignSelf:"center"}}>+{room.amenities.length-3}</span>}
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <Stars rating={room.rating}/>
        <span style={{fontSize:11,color:"#94a3b8"}}>{room.reviews} reviews</span>
      </div>
    </div>
  </div>
);

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

const Navbar = ({ user, page, onNav, onLogout }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const lnk = (p,label) => (
    <button onClick={()=>{onNav(p);setMobileOpen(false);}}
      style={{background:"none",border:"none",cursor:"pointer",fontSize:14,fontWeight:500,color:page===p?"#4338ca":"#374151",padding:"6px 4px",borderBottom:page===p?"2px solid #4338ca":"2px solid transparent"}}>
      {label}
    </button>
  );
  return (
    <nav style={{background:"#fff",borderBottom:"1px solid #f1f5f9",position:"sticky",top:0,zIndex:100}}>
      <div style={{maxWidth:1200,margin:"0 auto",padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:60}}>
        <button onClick={()=>onNav("home")} style={{display:"flex",alignItems:"center",gap:8,background:"none",border:"none",cursor:"pointer",fontWeight:800,fontSize:20,color:"#4338ca"}}>
          <Building size={22}/> FlatFinder
        </button>
        <div style={{display:"flex",gap:20,alignItems:"center"}}>
          {lnk("home","Home")} {lnk("listings","Browse Rooms")}
          {user?.role==="admin" && lnk("admin","Admin Panel")}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          {user ? (
            <>
              <button onClick={()=>onNav("dashboard")} style={{display:"flex",alignItems:"center",gap:8,background:"none",border:"none",cursor:"pointer",padding:"4px 10px",borderRadius:8}}>
                <Avatar initials={user.avatar} size={32}/>
                <span style={{fontSize:14,fontWeight:500,color:"#374151"}}>{user.name.split(" ")[0]}</span>
              </button>
              <button onClick={onLogout} title="Logout" style={{background:"none",border:"none",cursor:"pointer",color:"#94a3b8",padding:6,borderRadius:6,display:"flex"}}>
                <LogOut size={18}/>
              </button>
            </>
          ) : (
            <>
              <button onClick={()=>onNav("login")} style={{background:"none",border:"none",cursor:"pointer",fontSize:14,fontWeight:500,color:"#374151",padding:"8px 12px"}}>Login</button>
              <button onClick={()=>onNav("register")} style={{background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",fontSize:14,fontWeight:500,padding:"8px 16px",borderRadius:8}}>Get Started</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────

const LandingPage = ({ rooms, savedRooms, user, onSave, onViewRoom, onNav, onSearch }) => {
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");
  const featured = rooms.filter(r=>r.featured).slice(0,4);

  return (
    <div>
      {/* Hero */}
      <div style={{background:"linear-gradient(135deg,#3730a3 0%,#4338ca 40%,#6d28d9 100%)",padding:"72px 20px",textAlign:"center"}}>
        <div style={{maxWidth:700,margin:"0 auto"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:6,background:"rgba(255,255,255,0.12)",color:"#c7d2fe",fontSize:13,padding:"6px 16px",borderRadius:20,marginBottom:20}}>
            <MapPin size={12}/> Available across Delhi NCR, Noida & Gurugram
          </div>
          <h1 style={{color:"#fff",fontSize:42,fontWeight:800,margin:"0 0 14px",lineHeight:1.2}}>
            Find Your Perfect <span style={{color:"#fde68a"}}>Flat & Room</span> Near You
          </h1>
          <p style={{color:"#c7d2fe",fontSize:17,margin:"0 0 32px"}}>Browse 1,200+ verified listings. Zero brokerage. Move in today.</p>
          <div style={{background:"#fff",borderRadius:16,padding:8,display:"flex",gap:8,maxWidth:620,margin:"0 auto",boxShadow:"0 8px 32px rgba(0,0,0,0.2)"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,flex:1,padding:"0 12px"}}>
              <Search size={16} style={{color:"#94a3b8",flexShrink:0}}/>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search rooms, flats, PG…"
                style={{flex:1,border:"none",outline:"none",fontSize:14,color:"#111827",background:"transparent"}}
                onKeyDown={e=>e.key==="Enter"&&onSearch(q,loc)}/>
            </div>
            <div style={{width:1,background:"#e5e7eb"}}/>
            <div style={{display:"flex",alignItems:"center",gap:8,flex:1,padding:"0 12px"}}>
              <MapPin size={16} style={{color:"#94a3b8",flexShrink:0}}/>
              <input value={loc} onChange={e=>setLoc(e.target.value)} placeholder="Location (e.g. Karol Bagh)"
                style={{flex:1,border:"none",outline:"none",fontSize:14,color:"#111827",background:"transparent"}}
                onKeyDown={e=>e.key==="Enter"&&onSearch(q,loc)}/>
            </div>
            <button onClick={()=>onSearch(q,loc)}
              style={{background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",borderRadius:10,padding:"10px 20px",fontSize:14,fontWeight:600,display:"flex",alignItems:"center",gap:6}}>
              <Search size={15}/> Search
            </button>
          </div>
          <div style={{display:"flex",gap:24,justifyContent:"center",marginTop:24}}>
            {[["1,200+","Listings"],["850+","Verified"],["4.8★","Rating"],["₹0","Brokerage"]].map(([n,l])=>(
              <div key={l} style={{textAlign:"center"}}>
                <div style={{color:"#fde68a",fontWeight:700,fontSize:18}}>{n}</div>
                <div style={{color:"#a5b4fc",fontSize:12}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured */}
      <div style={{maxWidth:1200,margin:"0 auto",padding:"48px 20px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:24}}>
          <div>
            <h2 style={{fontSize:26,fontWeight:700,color:"#111827",margin:"0 0 4px"}}>Featured Listings</h2>
            <p style={{fontSize:14,color:"#6b7280",margin:0}}>Top-rated, verified properties</p>
          </div>
          <button onClick={()=>onNav("listings")} style={{background:"none",border:"none",cursor:"pointer",color:"#4338ca",fontSize:14,fontWeight:500,display:"flex",alignItems:"center",gap:4}}>
            View all <ArrowRight size={15}/>
          </button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:20}}>
          {featured.map(r=><RoomCard key={r.id} room={r} saved={savedRooms.has(r.id)} onSave={onSave} onView={onViewRoom} user={user}/>)}
        </div>
      </div>

      {/* How it works */}
      <div style={{background:"#f8fafc",padding:"48px 20px",textAlign:"center"}}>
        <h2 style={{fontSize:26,fontWeight:700,color:"#111827",margin:"0 0 6px"}}>How FlatFinder Works</h2>
        <p style={{color:"#6b7280",margin:"0 0 40px"}}>Find your room in 3 simple steps — no agents, no brokerage</p>
        <div style={{maxWidth:900,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:32}}>
          {[
            [Search,"Search & Filter","Browse by location, price, type, and amenities near you"],
            [CheckCircle,"Verify & Shortlist","View verified listings with real ratings and owner details"],
            [Phone,"Contact & Move In","Directly contact the owner with zero brokerage and move in"],
          ].map(([Icon,title,desc],i)=>(
            <div key={i}>
              <div style={{width:64,height:64,background:"#e0e7ff",borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
                <Icon size={28} style={{color:"#4338ca"}}/>
              </div>
              <h3 style={{fontSize:16,fontWeight:600,color:"#111827",margin:"0 0 8px"}}>{title}</h3>
              <p style={{fontSize:13,color:"#6b7280",lineHeight:1.6,margin:0}}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{background:"#4338ca",padding:"56px 20px",textAlign:"center"}}>
        <h2 style={{color:"#fff",fontSize:28,fontWeight:700,margin:"0 0 10px"}}>Ready to Find Your Room?</h2>
        <p style={{color:"#a5b4fc",fontSize:15,margin:"0 0 28px"}}>Join 10,000+ happy tenants who found their home on FlatFinder</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <button onClick={()=>onNav("register")} style={{background:"#fff",color:"#4338ca",border:"none",cursor:"pointer",fontWeight:600,fontSize:14,padding:"12px 24px",borderRadius:10}}>Create Free Account</button>
          <button onClick={()=>onNav("listings")} style={{background:"transparent",color:"#fff",border:"1px solid rgba(255,255,255,0.3)",cursor:"pointer",fontWeight:600,fontSize:14,padding:"12px 24px",borderRadius:10}}>Browse Rooms</button>
        </div>
      </div>

      {/* Footer */}
      <footer style={{background:"#0f172a",color:"#64748b",padding:"32px 20px",textAlign:"center"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,color:"#fff",fontWeight:700,fontSize:18,marginBottom:10}}>
          <Building size={18}/> FlatFinder
        </div>
        <p style={{fontSize:13,margin:0}}>© 2024 FlatFinder · Zero brokerage · Genuine listings across Delhi NCR</p>
      </footer>
    </div>
  );
};

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────

const AuthPage = ({ mode, onAuth, onNav }) => {
  const isLogin = mode==="login";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const inp = (label,type,value,setter,placeholder,icon) => (
    <div style={{marginBottom:16}}>
      <label style={{display:"block",fontSize:13,fontWeight:500,color:"#374151",marginBottom:6}}>{label}</label>
      <div style={{position:"relative"}}>
        <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"#94a3b8",pointerEvents:"none",display:"flex"}}>
          {icon}
        </span>
        <input type={type} value={value} onChange={e=>setter(e.target.value)} placeholder={placeholder}
          onKeyDown={e=>e.key==="Enter"&&handleSubmit()}
          style={{width:"100%",padding:"11px 12px 11px 38px",border:"1px solid #e2e8f0",borderRadius:10,fontSize:14,outline:"none",boxSizing:"border-box",color:"#111827"}}
          onFocus={e=>e.target.style.borderColor="#6366f1"}
          onBlur={e=>e.target.style.borderColor="#e2e8f0"}/>
        {label==="Password" && (
          <button onClick={()=>setShowPass(!showPass)} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"#94a3b8",display:"flex"}}>
            {showPass?<EyeOff size={15}/>:<Eye size={15}/>}
          </button>
        )}
      </div>
    </div>
  );

  const handleSubmit = () => {
    setError("");
    if (!email||!pass) return setError("Please fill in all fields.");
    if (!isLogin&&!name) return setError("Please enter your name.");
    if (!isLogin&&pass!==confirmPass) return setError("Passwords do not match.");
    if (!isLogin&&pass.length<6) return setError("Password must be at least 6 characters.");
    setLoading(true);
    setTimeout(()=>{
      setLoading(false);
      const err = onAuth(mode,{name,email,pass});
      if (err) setError(err);
    },500);
  };

  return (
    <div style={{minHeight:"100vh",background:"#f8fafc",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{width:"100%",maxWidth:420}}>
        <div style={{textAlign:"center",marginBottom:28}}>
          <button onClick={()=>onNav("home")} style={{background:"none",border:"none",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:8,color:"#4338ca",fontWeight:800,fontSize:22,marginBottom:16}}>
            <Building size={24}/> FlatFinder
          </button>
          <h1 style={{fontSize:24,fontWeight:700,color:"#111827",margin:"0 0 6px"}}>{isLogin?"Welcome back":"Create your account"}</h1>
          <p style={{fontSize:14,color:"#6b7280",margin:0}}>{isLogin?"Sign in to access your account":"Join thousands finding rooms daily"}</p>
        </div>

        <div style={{background:"#fff",borderRadius:20,border:"1px solid #e5e7eb",boxShadow:"0 2px 16px rgba(0,0,0,0.06)",padding:32}}>
          {error && (
            <div style={{background:"#fef2f2",border:"1px solid #fecaca",color:"#dc2626",fontSize:13,padding:"10px 14px",borderRadius:8,marginBottom:16,display:"flex",alignItems:"center",gap:8}}>
              <AlertCircle size={14}/>{error}
            </div>
          )}

          {!isLogin && inp("Full Name","text",name,setName,"Enter your full name",<User size={15}/>)}
          {inp("Email Address","email",email,setEmail,"you@example.com",<Mail size={15}/>)}
          {inp("Password",showPass?"text":"password",pass,setPass,"Enter password",<Lock size={15}/>)}
          {!isLogin && (
            <div style={{marginBottom:16}}>
              <label style={{display:"block",fontSize:13,fontWeight:500,color:"#374151",marginBottom:6}}>Confirm Password</label>
              <div style={{position:"relative"}}>
                <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"#94a3b8",display:"flex"}}><Lock size={15}/></span>
                <input type={showPass?"text":"password"} value={confirmPass} onChange={e=>setConfirmPass(e.target.value)} placeholder="Confirm password"
                  onKeyDown={e=>e.key==="Enter"&&handleSubmit()}
                  style={{width:"100%",padding:"11px 12px 11px 38px",border:"1px solid #e2e8f0",borderRadius:10,fontSize:14,outline:"none",boxSizing:"border-box",color:"#111827"}}
                  onFocus={e=>e.target.style.borderColor="#6366f1"}
                  onBlur={e=>e.target.style.borderColor="#e2e8f0"}/>
              </div>
            </div>
          )}

          <button onClick={handleSubmit} disabled={loading}
            style={{width:"100%",background:loading?"#818cf8":"#4338ca",color:"#fff",border:"none",cursor:loading?"not-allowed":"pointer",fontWeight:600,fontSize:15,padding:"12px",borderRadius:10,marginBottom:16,transition:"background 0.2s"}}>
            {loading?"Please wait…":isLogin?"Sign In":"Create Account"}
          </button>

          {isLogin && (
            <div style={{background:"#f8fafc",borderRadius:10,padding:12,fontSize:12,color:"#6b7280",marginBottom:16}}>
              <p style={{fontWeight:600,color:"#374151",margin:"0 0 4px"}}>Demo credentials:</p>
              <p style={{margin:"0 0 2px"}}>Admin: admin@flatfinder.com / admin123</p>
              <p style={{margin:0}}>User: john@example.com / password123</p>
            </div>
          )}

          <p style={{textAlign:"center",fontSize:13,color:"#6b7280",margin:0}}>
            {isLogin?"Don't have an account? ":"Already have an account? "}
            <button onClick={()=>onNav(isLogin?"register":"login")}
              style={{background:"none",border:"none",cursor:"pointer",color:"#4338ca",fontWeight:600,fontSize:13}}>
              {isLogin?"Sign up free":"Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

// ─── LISTINGS PAGE ────────────────────────────────────────────────────────────

const ListingsPage = ({ rooms, savedRooms, user, onSave, onViewRoom, initialQuery, initialLoc }) => {
  const [search, setSearch] = useState(initialQuery||"");
  const [selType, setSelType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [onlyAvail, setOnlyAvail] = useState(false);
  const [onlyVerif, setOnlyVerif] = useState(false);
  const [sort, setSort] = useState("rating");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(()=>{
    let r = rooms.filter(rm=>{
      if (search && !rm.title.toLowerCase().includes(search.toLowerCase()) && !rm.loc.toLowerCase().includes(search.toLowerCase()) && !rm.type.toLowerCase().includes(search.toLowerCase())) return false;
      if (selType!=="All" && rm.type!==selType) return false;
      if (rm.price>maxPrice) return false;
      if (onlyAvail && !rm.available) return false;
      if (onlyVerif && !rm.verified) return false;
      return true;
    });
    if (sort==="price-low") r=[...r].sort((a,b)=>a.price-b.price);
    else if (sort==="price-high") r=[...r].sort((a,b)=>b.price-a.price);
    else if (sort==="rating") r=[...r].sort((a,b)=>b.rating-a.rating);
    else r=[...r].sort((a,b)=>b.id-a.id);
    return r;
  },[rooms,search,selType,maxPrice,onlyAvail,onlyVerif,sort]);

  const SidebarFilters = () => (
    <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
        <span style={{fontWeight:600,fontSize:15,color:"#111827"}}>Filters</span>
        <button onClick={()=>{setSelType("All");setMaxPrice(50000);setOnlyAvail(false);setOnlyVerif(false);}}
          style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:"#6366f1",fontWeight:500}}>Clear all</button>
      </div>
      <div style={{marginBottom:20}}>
        <p style={{fontSize:13,fontWeight:500,color:"#374151",marginBottom:10}}>Room Type</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
          {ROOM_TYPES.map(t=>(
            <button key={t} onClick={()=>setSelType(t)}
              style={{fontSize:12,padding:"6px 8px",borderRadius:8,border:"1px solid",cursor:"pointer",background:selType===t?"#4338ca":"#fff",color:selType===t?"#fff":"#374151",borderColor:selType===t?"#4338ca":"#e5e7eb"}}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div style={{marginBottom:20}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:13,fontWeight:500,color:"#374151",marginBottom:10}}>
          <span>Max Price</span><span style={{color:"#4338ca"}}>₹{maxPrice.toLocaleString()}</span>
        </div>
        <input type="range" min={3000} max={50000} step={1000} value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))} style={{width:"100%",accentColor:"#4338ca"}}/>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#94a3b8",marginTop:4}}>
          <span>₹3,000</span><span>₹50,000</span>
        </div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {[["Available now",onlyAvail,setOnlyAvail],["Verified only",onlyVerif,setOnlyVerif]].map(([l,v,s])=>(
          <label key={l} style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13,color:"#374151"}}>
            <input type="checkbox" checked={v} onChange={e=>s(e.target.checked)} style={{accentColor:"#4338ca",width:15,height:15}}/>{l}
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{maxWidth:1200,margin:"0 auto",padding:"32px 20px"}}>
      <div style={{display:"flex",gap:28}}>
        <div style={{width:240,flexShrink:0}}>
          <SidebarFilters/>
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",gap:10,marginBottom:20}}>
            <div style={{flex:1,display:"flex",alignItems:"center",gap:8,background:"#fff",border:"1px solid #e5e7eb",borderRadius:10,padding:"0 12px"}}>
              <Search size={15} style={{color:"#94a3b8",flexShrink:0}}/>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search rooms, locations…"
                style={{flex:1,border:"none",outline:"none",fontSize:14,color:"#111827",padding:"10px 0",background:"transparent"}}/>
              {search && <button onClick={()=>setSearch("")} style={{background:"none",border:"none",cursor:"pointer",color:"#94a3b8",display:"flex"}}><X size={14}/></button>}
            </div>
            <select value={sort} onChange={e=>setSort(e.target.value)}
              style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:10,padding:"0 12px",fontSize:13,color:"#374151",outline:"none",cursor:"pointer"}}>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
          <p style={{fontSize:13,color:"#6b7280",marginBottom:16}}>
            <strong style={{color:"#111827"}}>{filtered.length}</strong> rooms found
            {selType!=="All" && <> · {selType}</>}
            {onlyAvail && " · Available now"}
            {onlyVerif && " · Verified"}
          </p>
          {filtered.length===0 ? (
            <div style={{textAlign:"center",padding:"64px 20px",color:"#94a3b8"}}>
              <Search size={48} style={{margin:"0 auto 16px",opacity:0.3,display:"block"}}/>
              <p style={{fontWeight:500,fontSize:16,color:"#374151",margin:"0 0 6px"}}>No rooms match your filters</p>
              <p style={{fontSize:13}}>Try adjusting your search criteria or clearing filters</p>
            </div>
          ) : (
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:18}}>
              {filtered.map(r=><RoomCard key={r.id} room={r} saved={savedRooms.has(r.id)} onSave={onSave} onView={onViewRoom} user={user}/>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── ROOM DETAIL ──────────────────────────────────────────────────────────────

const RoomDetailPage = ({ room, savedRooms, user, onSave, onNav, onChat }) => {
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const saved = savedRooms.has(room.id);

  const handleSend = () => {
    if (!user){onNav("login");return;}
    if (!msg.trim()) return;
    setSent(true);setMsg("");
  };

  const InfoRow = ({label,value}) => (
    <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid #f8fafc",fontSize:13}}>
      <span style={{color:"#6b7280"}}>{label}</span>
      <span style={{fontWeight:500,color:"#111827"}}>{value}</span>
    </div>
  );

  return (
    <div style={{maxWidth:1100,margin:"0 auto",padding:"32px 20px"}}>
      <button onClick={()=>onNav("listings")} style={{background:"none",border:"none",cursor:"pointer",color:"#6b7280",fontSize:13,display:"flex",alignItems:"center",gap:6,marginBottom:20,padding:0}}>
        ← Back to listings
      </button>
      <div style={{display:"grid",gridTemplateColumns:"1fr 340px",gap:28,alignItems:"start"}}>
        {/* Left */}
        <div>
          {room.images && room.images.length > 0 ? (
            <div style={{borderRadius:20,overflow:"hidden",marginBottom:20,background:"#0f172a"}}>
              <div style={{height:300,position:"relative"}}>
                <img src={room.images[activeImg]} alt={`Photo ${activeImg+1}`} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                {room.images.length > 1 && (
                  <>
                    <button onClick={()=>setActiveImg(p=>(p-1+room.images.length)%room.images.length)}
                      style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,0.55)",border:"none",color:"#fff",width:38,height:38,borderRadius:"50%",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <ChevronLeft size={20}/>
                    </button>
                    <button onClick={()=>setActiveImg(p=>(p+1)%room.images.length)}
                      style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,0.55)",border:"none",color:"#fff",width:38,height:38,borderRadius:"50%",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <ChevronRight size={20}/>
                    </button>
                    <span style={{position:"absolute",bottom:12,right:14,background:"rgba(0,0,0,0.6)",color:"#fff",fontSize:12,padding:"3px 10px",borderRadius:20,fontWeight:500}}>
                      {activeImg+1} / {room.images.length}
                    </span>
                  </>
                )}
                <div style={{position:"absolute",bottom:12,left:12,display:"flex",gap:6}}>
                  {room.verified && <span style={{background:"rgba(255,255,255,0.92)",color:"#4338ca",fontSize:10,padding:"3px 8px",borderRadius:20,fontWeight:600,display:"flex",alignItems:"center",gap:3}}><CheckCircle size={9}/>Verified</span>}
                  {!room.available && <span style={{background:"#ef4444",color:"#fff",fontSize:10,padding:"3px 8px",borderRadius:20,fontWeight:600}}>Occupied</span>}
                </div>
              </div>
              {room.images.length > 1 && (
                <div style={{display:"flex",gap:6,padding:"8px 12px",background:"#0f172a",overflowX:"auto"}}>
                  {room.images.map((img,i)=>(
                    <div key={i} onClick={()=>setActiveImg(i)}
                      style={{width:64,height:48,borderRadius:8,overflow:"hidden",flexShrink:0,cursor:"pointer",border:i===activeImg?"2.5px solid #6366f1":"1.5px solid transparent",transition:"border 0.15s",opacity:i===activeImg?1:0.6}}>
                      <img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div style={{borderRadius:20,overflow:"hidden",height:280,background:room.color,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>
              <div style={{textAlign:"center",color:"#fff"}}>
                <Building size={64} style={{margin:"0 auto 10px",opacity:0.8,display:"block"}}/>
                <p style={{fontSize:18,fontWeight:600,margin:"0 0 4px",opacity:0.9}}>{room.type}</p>
                <p style={{fontSize:13,opacity:0.7,margin:0}}>{room.sqft} sq ft · {room.loc}</p>
              </div>
            </div>
          )}

          <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:24,marginBottom:16}}>
            <div style={{display:"flex",gap:8,marginBottom:12}}>
              <Badge text={room.type}/>
              {room.verified && <Badge text="✓ Verified" green/>}
              {room.available ? <Badge text="Available Now" green/> : <Badge text="Currently Occupied" red/>}
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
              <h1 style={{fontSize:22,fontWeight:700,color:"#111827",margin:0,lineHeight:1.3}}>{room.title}</h1>
              <div style={{textAlign:"right"}}>
                <p style={{fontSize:24,fontWeight:800,color:"#4338ca",margin:0}}>₹{room.price.toLocaleString()}</p>
                <p style={{fontSize:11,color:"#94a3b8",margin:0}}>per month</p>
              </div>
            </div>
            <p style={{fontSize:13,color:"#6b7280",display:"flex",alignItems:"center",gap:4,margin:"0 0 16px"}}>
              <MapPin size={13}/>{room.loc}
            </p>
            <div style={{display:"flex",gap:20,paddingTop:14,borderTop:"1px solid #f1f5f9"}}>
              {[["Beds",room.beds],["Baths",room.baths],["Area",`${room.sqft}ft²`],["Rating",room.rating],["Reviews",room.reviews]].map(([l,v])=>(
                <div key={l} style={{textAlign:"center"}}>
                  <p style={{fontSize:18,fontWeight:700,color:"#111827",margin:"0 0 2px"}}>{v}</p>
                  <p style={{fontSize:11,color:"#94a3b8",margin:0}}>{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:24,marginBottom:16}}>
            <h2 style={{fontSize:16,fontWeight:600,color:"#111827",margin:"0 0 12px"}}>About this property</h2>
            <p style={{fontSize:14,color:"#4b5563",lineHeight:1.7,margin:0}}>{room.desc}</p>
          </div>

          <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:24}}>
            <h2 style={{fontSize:16,fontWeight:600,color:"#111827",margin:"0 0 16px"}}>Amenities</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:10}}>
              {room.amenities.map(a=>{
                const Icon = AMENITY_ICONS[a]||Check;
                return (
                  <div key={a} style={{display:"flex",alignItems:"center",gap:10,background:"#f8fafc",borderRadius:10,padding:"10px 12px"}}>
                    <div style={{width:32,height:32,background:"#e0e7ff",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <Icon size={15} style={{color:"#4338ca"}}/>
                    </div>
                    <span style={{fontSize:13,color:"#374151"}}>{a}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:20,boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
            <h3 style={{fontSize:15,fontWeight:600,color:"#111827",margin:"0 0 14px"}}>Contact Owner</h3>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
              <div style={{position:"relative"}}>
                <Avatar initials={room.owner.name.split(" ").map(n=>n[0]).join("").slice(0,2)} size={48}/>
                <span style={{position:"absolute",bottom:0,right:0,width:13,height:13,background:"#22c55e",borderRadius:"50%",border:"2px solid #fff"}}/>
              </div>
              <div>
                <p style={{fontSize:14,fontWeight:600,color:"#111827",margin:"0 0 3px"}}>{room.owner.name}</p>
                <p style={{fontSize:12,color:"#16a34a",display:"flex",alignItems:"center",gap:4,margin:"0 0 2px"}}><CheckCircle size={11}/>Owner verified · Online</p>
                <p style={{fontSize:11,color:"#94a3b8",margin:0,display:"flex",alignItems:"center",gap:3}}><Shield size={10}/>Contact details protected</p>
              </div>
            </div>
            <div style={{background:"#f8fafc",border:"1px solid #e5e7eb",borderRadius:10,padding:"9px 12px",marginBottom:14,display:"flex",alignItems:"center",gap:8}}>
              <Lock size={13} style={{color:"#94a3b8",flexShrink:0}}/>
              <p style={{fontSize:11,color:"#6b7280",margin:0}}>Phone & email are hidden. Use the secure chat below to connect — numbers are masked for privacy.</p>
            </div>
            <button onClick={()=>onChat(room)}
              style={{width:"100%",background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",fontWeight:700,fontSize:14,padding:"13px",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:8,boxShadow:"0 2px 12px rgba(67,56,202,0.25)",transition:"background 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.background="#3730a3"}
              onMouseLeave={e=>e.currentTarget.style.background="#4338ca"}>
              <MessageCircle size={17}/> {user?"Chat with Owner":"Login to Chat"}
            </button>
            {!user && (
              <p style={{fontSize:11,color:"#94a3b8",textAlign:"center",margin:0}}>Free account required to message owners</p>
            )}
          </div>

          {user && (
            <button onClick={()=>onSave(room.id)}
              style={{width:"100%",background:saved?"#fef2f2":"#fff",color:saved?"#dc2626":"#374151",border:`1px solid ${saved?"#fecaca":"#e5e7eb"}`,cursor:"pointer",fontWeight:500,fontSize:14,padding:"11px",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"all 0.2s"}}>
              <Heart size={15} style={{color:saved?"#ef4444":"#94a3b8",fill:saved?"#ef4444":"none"}}/>
              {saved?"Saved":"Save Property"}
            </button>
          )}

          <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:20}}>
            <h3 style={{fontSize:15,fontWeight:600,color:"#111827",margin:"0 0 12px"}}>Property Details</h3>
            <InfoRow label="Type" value={room.type}/>
            <InfoRow label="Floor area" value={`${room.sqft} sqft`}/>
            <InfoRow label="Bedrooms" value={`${room.beds} Bed`}/>
            <InfoRow label="Bathrooms" value={`${room.baths} Bath`}/>
            <InfoRow label="Posted on" value={room.posted}/>
            <InfoRow label="Status" value={room.available?"Available":"Occupied"}/>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── CHAT MODAL ───────────────────────────────────────────────────────────────

const OWNER_REPLIES = [
  "Thank you for your interest! The property is still available.",
  "You are welcome to schedule a visit at your convenience.",
  "Happy to answer any questions about the property.",
  "Yes, the property is ready to move in immediately.",
  "Please let me know a convenient time for a site visit.",
  "The society has great amenities and 24x7 security.",
  "Utilities like water and electricity are available around the clock.",
  "We can discuss the rental terms when you visit the property.",
  "The area is very well connected to public transport.",
  "Feel free to bring your family for a visit anytime!",
];

const ChatModal = ({ user, room, messages, setMessages, onClose }) => {
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages, typing]);
  useEffect(() => { setTimeout(()=>inputRef.current?.focus(), 100); }, []);

  const maskNumbers = (text) => text.replace(/[0-9]/g, "★"); // ★

  const handleChange = (e) => setInput(maskNumbers(e.target.value));

  const sendMsg = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages(prev=>[...prev,{id:Date.now(),from:"user",text:trimmed,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}]);
    setInput("");
    setTyping(true);
    setTimeout(()=>{
      setTyping(false);
      setMessages(prev=>[...prev,{id:Date.now()+1,from:"owner",text:OWNER_REPLIES[Math.floor(Math.random()*OWNER_REPLIES.length)],time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}]);
    }, 1000 + Math.random()*1200);
  };

  const ownerInitials = room.owner.name.split(" ").map(n=>n[0]).join("").slice(0,2);

  return (
    <div style={{position:"fixed",bottom:0,right:100,width:350,zIndex:400,boxShadow:"0 -6px 40px rgba(0,0,0,0.18)",borderRadius:"18px 18px 0 0",display:"flex",flexDirection:"column",border:"1px solid #e5e7eb",borderBottom:"none",background:"#fff",maxHeight:530}}>
      <style>{`@keyframes chatBounce{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}`}</style>

      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#4338ca 0%,#6366f1 100%)",borderRadius:"18px 18px 0 0",padding:"14px 16px",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <div style={{position:"relative"}}>
          <div style={{width:40,height:40,borderRadius:"50%",background:"rgba(255,255,255,0.22)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:15,color:"#fff"}}>{ownerInitials}</div>
          <span style={{position:"absolute",bottom:1,right:1,width:10,height:10,background:"#4ade80",borderRadius:"50%",border:"2px solid #4338ca"}}/>
        </div>
        <div style={{flex:1}}>
          <p style={{color:"#fff",fontWeight:700,fontSize:14,margin:0}}>{room.owner.name}</p>
          <p style={{color:"#c7d2fe",fontSize:11,margin:0}}>● Online · Property Owner</p>
        </div>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.18)",border:"none",cursor:"pointer",color:"#fff",width:30,height:30,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <X size={15}/>
        </button>
      </div>

      {/* Property context strip */}
      <div style={{background:"#f0f4ff",padding:"7px 14px",display:"flex",alignItems:"center",gap:8,borderBottom:"1px solid #dbeafe",flexShrink:0}}>
        <div style={{width:28,height:28,borderRadius:6,background:room.color,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <Building size={13} style={{color:"#fff"}}/>
        </div>
        <div style={{flex:1,minWidth:0}}>
          <p style={{fontSize:11,fontWeight:600,color:"#374151",margin:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{room.title}</p>
          <p style={{fontSize:10,color:"#6b7280",margin:0}}>₹{room.price.toLocaleString()}/mo · {room.type}</p>
        </div>
      </div>

      {/* Privacy notice */}
      <div style={{background:"#fffbeb",padding:"5px 14px",display:"flex",alignItems:"center",gap:6,borderBottom:"1px solid #fde68a",flexShrink:0}}>
        <Shield size={10} style={{color:"#92400e",flexShrink:0}}/>
        <p style={{fontSize:10,color:"#92400e",margin:0}}>Numbers you type are replaced with ★ · Contact details hidden for privacy</p>
      </div>

      {/* Messages area */}
      <div style={{flex:1,overflowY:"auto",padding:"12px 14px",display:"flex",flexDirection:"column",gap:10,minHeight:0}}>
        {messages.map(msg=>{
          const isMe = msg.from==="user";
          return (
            <div key={msg.id} style={{display:"flex",justifyContent:isMe?"flex-end":"flex-start",gap:7,alignItems:"flex-end"}}>
              {!isMe && (
                <div style={{width:28,height:28,borderRadius:"50%",background:"#e0e7ff",color:"#4338ca",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{ownerInitials}</div>
              )}
              <div style={{maxWidth:"78%"}}>
                <div style={{background:isMe?"#4338ca":"#f3f4f6",color:isMe?"#fff":"#111827",padding:"9px 12px",fontSize:13,lineHeight:1.5,wordBreak:"break-word",borderRadius:isMe?"16px 16px 2px 16px":"16px 16px 16px 2px"}}>
                  {msg.text}
                </div>
                <p style={{fontSize:10,color:"#94a3b8",margin:"3px 0 0",textAlign:isMe?"right":"left"}}>{msg.time}</p>
              </div>
              {isMe && (
                <div style={{width:28,height:28,borderRadius:"50%",background:"#dbeafe",color:"#1d4ed8",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{user.avatar}</div>
              )}
            </div>
          );
        })}

        {/* Typing indicator */}
        {typing && (
          <div style={{display:"flex",alignItems:"flex-end",gap:7}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:"#e0e7ff",color:"#4338ca",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{ownerInitials}</div>
            <div style={{background:"#f3f4f6",padding:"12px 16px",borderRadius:"16px 16px 16px 2px",display:"flex",alignItems:"center",gap:5}}>
              {[0,1,2].map(i=>(
                <div key={i} style={{width:8,height:8,borderRadius:"50%",background:"#9ca3af",animation:`chatBounce 1.4s ease-in-out ${i*0.2}s infinite`}}/>
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {/* Input row */}
      <div style={{padding:"10px 12px 16px",borderTop:"1px solid #f1f5f9",display:"flex",gap:8,alignItems:"center",flexShrink:0}}>
        <input ref={inputRef} value={input} onChange={handleChange}
          onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&sendMsg()}
          placeholder="Type a message... (numbers → ★)"
          style={{flex:1,border:"1px solid #e2e8f0",borderRadius:12,padding:"9px 13px",fontSize:13,outline:"none",color:"#111827",background:"#f8fafc",boxSizing:"border-box"}}
          onFocus={e=>e.target.style.borderColor="#6366f1"}
          onBlur={e=>e.target.style.borderColor="#e2e8f0"}/>
        <button onClick={sendMsg} disabled={!input.trim()}
          style={{width:38,height:38,borderRadius:"50%",background:input.trim()?"#4338ca":"#e5e7eb",border:"none",cursor:input.trim()?"pointer":"not-allowed",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all 0.15s"}}>
          <Send size={16} style={{color:input.trim()?"#fff":"#94a3b8"}}/>
        </button>
      </div>
    </div>
  );
};


// ─── BUDGET SUGGESTION ENGINE ─────────────────────────────────────────────────

const PRICE_BASE = { "Shared":4500, "PG":6500, "Single Room":8500, "1RK":9000, "Studio":11000, "1BHK":14000, "2BHK":23000, "3BHK":36000 };
const LOC_MULTIPLIER = {
  "gurugram":1.6,"dlf":1.6,"cyber hub":1.55,"south delhi":1.5,"greater kailash":1.5,"saket":1.4,
  "hauz khas":1.45,"vasant kunj":1.4,"lajpat nagar":1.35,"defence colony":1.4,
  "noida":1.1,"sector 62":1.15,"sector 137":1.1,"dwarka":1.05,"rohini":0.9,
  "ghaziabad":0.85,"vaishali":0.9,"karol bagh":1.15,"mayur vihar":1.0,"north campus":1.05,
};
const AMENITY_BONUS = { WiFi:800, AC:1800, Parking:2200, TV:600, Kitchen:1000, "Washing Machine":700, Gym:1200, "Swimming Pool":2500, Security:500 };
const SQFT_RATE = { "Shared":8, "PG":12, "Single Room":18, "1RK":22, "Studio":24, "1BHK":26, "2BHK":22, "3BHK":20 };

function suggestBudget(type, loc, sqft, amenities, furnished) {
  if (!type || !loc) return null;
  const base = PRICE_BASE[type] || 10000;
  const locKey = loc.toLowerCase();
  let mult = 1.0;
  for (const [k,v] of Object.entries(LOC_MULTIPLIER)) {
    if (locKey.includes(k)) { mult = v; break; }
  }
  const sqftBonus = sqft ? (Number(sqft) * (SQFT_RATE[type] || 20)) * 0.18 : 0;
  const amenBonus = amenities.reduce((s,a)=>s+(AMENITY_BONUS[a]||400), 0);
  const furnBonus = furnished === "Fully Furnished" ? base*0.2 : furnished === "Semi Furnished" ? base*0.1 : 0;
  const raw = Math.round((base * mult + sqftBonus + amenBonus + furnBonus) / 500) * 500;
  const low  = Math.round(raw * 0.88 / 500) * 500;
  const high = Math.round(raw * 1.12 / 500) * 500;
  return { suggested: raw, low, high, breakdown: { base: Math.round(base*mult), sqft: Math.round(sqftBonus), amenities: amenBonus, furnishing: Math.round(furnBonus) } };
}

const ALL_AMENITIES = ["WiFi","AC","Parking","TV","Kitchen","Washing Machine","Gym","Swimming Pool","Security"];
const FURNISH_OPTS = ["Unfurnished","Semi Furnished","Fully Furnished"];
const ROOM_COLORS = ["#6366f1","#10b981","#f59e0b","#ef4444","#8b5cf6","#14b8a6","#f43f5e","#3b82f6","#22c55e","#f97316"];

// ─── PHOTO UPLOAD STEP ───────────────────────────────────────────────────────

const PhotoStep = ({ images, onImagesChange }) => {
  const [dragging, setDragging] = useState(false);
  const [imgError, setImgError] = useState("");
  const fileRef = useRef(null);

  const processFiles = (fileList) => {
    setImgError("");
    const valid = [];
    for (const f of Array.from(fileList)) {
      if (!f.type.startsWith("image/")) { setImgError("Only image files are allowed (JPG, PNG, WEBP)."); continue; }
      if (f.size > 5 * 1024 * 1024) { setImgError(`"${f.name}" is too large — max 5MB per photo.`); continue; }
      if (images.length + valid.length >= 8) { setImgError("Maximum 8 photos allowed."); break; }
      valid.push({ url: URL.createObjectURL(f), name: f.name });
    }
    if (valid.length) onImagesChange(prev => [...prev, ...valid]);
  };

  return (
    <div>
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple style={{display:"none"}}
        onChange={e => { processFiles(e.target.files); e.target.value = ""; }}/>

      <div onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)}
        onDrop={e=>{e.preventDefault();setDragging(false);processFiles(e.dataTransfer.files);}}
        onClick={()=>fileRef.current?.click()}
        style={{border:`2px dashed ${dragging?"#4338ca":"#c7d2fe"}`,borderRadius:14,background:dragging?"#eef2ff":"#f8fafc",padding:"36px 20px",textAlign:"center",cursor:"pointer",transition:"all 0.2s",marginBottom:14}}>
        <div style={{width:56,height:56,background:"#e0e7ff",borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}>
          <Camera size={26} style={{color:"#4338ca"}}/>
        </div>
        <p style={{fontWeight:700,color:dragging?"#4338ca":"#374151",fontSize:15,margin:"0 0 4px"}}>{dragging?"Drop photos here!":"Add photos of your property"}</p>
        <p style={{fontSize:12,color:"#94a3b8",margin:"0 0 14px"}}>Listings with photos get <strong style={{color:"#4338ca"}}>5× more</strong> inquiries</p>
        <span style={{background:"#4338ca",color:"#fff",fontSize:13,fontWeight:600,padding:"9px 22px",borderRadius:10,display:"inline-block"}}>Browse Photos</span>
        <p style={{fontSize:11,color:"#94a3b8",margin:"12px 0 0"}}>JPG · PNG · WEBP &nbsp;·&nbsp; Max 5MB each &nbsp;·&nbsp; Up to 8 photos</p>
      </div>

      {imgError && (
        <div style={{background:"#fef2f2",border:"1px solid #fecaca",color:"#dc2626",fontSize:12,padding:"9px 12px",borderRadius:8,marginBottom:12,display:"flex",alignItems:"center",gap:6}}>
          <AlertCircle size={13}/>{imgError}
        </div>
      )}

      {images.length > 0 ? (
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <p style={{fontSize:13,fontWeight:600,color:"#374151",margin:0}}>{images.length} photo{images.length!==1?"s":""} added</p>
            <span style={{fontSize:11,color:"#6366f1",fontWeight:500}}>First photo = cover image</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
            {images.map((img,i)=>(
              <div key={i} style={{position:"relative",borderRadius:10,overflow:"hidden",aspectRatio:"1",background:"#f1f5f9",border:i===0?"2px solid #4338ca":"1px solid #e5e7eb"}}>
                <img src={img.url} alt={img.name} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                {i===0 && <span style={{position:"absolute",bottom:4,left:4,background:"#4338ca",color:"#fff",fontSize:9,padding:"2px 6px",borderRadius:4,fontWeight:700,letterSpacing:0.5}}>COVER</span>}
                <button onClick={e=>{e.stopPropagation();onImagesChange(prev=>prev.filter((_,j)=>j!==i));}}
                  style={{position:"absolute",top:4,right:4,background:"rgba(0,0,0,0.65)",border:"none",cursor:"pointer",color:"#fff",width:22,height:22,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",padding:0}}>
                  <X size={11}/>
                </button>
              </div>
            ))}
            {images.length < 8 && (
              <div onClick={e=>{e.stopPropagation();fileRef.current?.click();}}
                style={{borderRadius:10,border:"1.5px dashed #c7d2fe",aspectRatio:"1",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",background:"#f8fafc",gap:6}}>
                <Plus size={18} style={{color:"#6366f1"}}/>
                <span style={{fontSize:10,color:"#94a3b8",fontWeight:500}}>Add more</span>
              </div>
            )}
          </div>
          <p style={{fontSize:11,color:"#94a3b8",marginTop:10,textAlign:"center"}}>Tip: Add bedroom, living room, kitchen, bathroom & building exterior photos</p>
        </div>
      ) : (
        <div style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:10,padding:"10px 14px",fontSize:12,color:"#78350f",textAlign:"center"}}>
          📸 <strong>Pro tip:</strong> Listings with 4+ photos get rented <strong>3× faster</strong> on FlatFinder
        </div>
      )}
    </div>
  );
};

// ─── POST PROPERTY PANEL ──────────────────────────────────────────────────────

const PostPropertyPanel = ({ user, onPublish }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title:"", type:"1BHK", loc:"", sqft:"", beds:1, baths:1,
    furnished:"Semi Furnished", amenities:[], desc:"", phone:"", price:"",
    floor:"Ground", facing:"East", preferredTenants:"Anyone",
    availableFrom:"Immediately", securityDeposit:"", maintenance:"",
    petFriendly:false, parking:"None", propertyAge:"0-1 years"
  });
  const [images, setImages] = useState([]);
  const [published, setPublished] = useState(false);
  const [useCustom, setUseCustom] = useState(false);

  const suggestion = useMemo(()=>suggestBudget(form.type,form.loc,form.sqft,form.amenities,form.furnished),[form.type,form.loc,form.sqft,form.amenities,form.furnished]);
  const set = (k,v) => setForm(p=>({...p,[k]:v}));
  const toggleAmenity = (a) => set("amenities", form.amenities.includes(a)?form.amenities.filter(x=>x!==a):[...form.amenities,a]);

  const inp = (label,key,type="text",placeholder="") => (
    <div>
      <label style={{display:"block",fontSize:12,fontWeight:500,color:"#374151",marginBottom:5}}>{label}</label>
      <input type={type} value={form[key]} onChange={e=>set(key,e.target.value)} placeholder={placeholder}
        style={{width:"100%",padding:"9px 12px",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,outline:"none",boxSizing:"border-box",color:"#111827"}}
        onFocus={e=>e.target.style.borderColor="#6366f1"} onBlur={e=>e.target.style.borderColor="#e2e8f0"}/>
    </div>
  );

  const sel = (label,key,options) => (
    <div>
      <label style={{display:"block",fontSize:12,fontWeight:500,color:"#374151",marginBottom:5}}>{label}</label>
      <select value={form[key]} onChange={e=>set(key,e.target.value)}
        style={{width:"100%",padding:"9px 12px",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,outline:"none",color:"#111827",background:"#fff",boxSizing:"border-box"}}>
        {options.map(o=><option key={o}>{o}</option>)}
      </select>
    </div>
  );

  const handlePublish = () => {
    const finalPrice = useCustom ? Number(form.price) : (suggestion?.suggested || 10000);
    const color = ROOM_COLORS[Math.floor(Math.random()*ROOM_COLORS.length)];
    const newRoom = {
      id:Date.now(), title:form.title||"My Property", loc:form.loc, price:finalPrice,
      type:form.type, beds:Number(form.beds), baths:Number(form.baths), sqft:Number(form.sqft)||300,
      rating:0, reviews:0, available:true, amenities:form.amenities,
      desc:form.desc||"Property listed by owner.", color,
      owner:{name:user.name, phone:form.phone||"+91 00000 00000", email:user.email},
      posted:"Today", verified:false, featured:false, postedBy:user.id,
      images:images.map(img=>img.url),
      floor:form.floor, facing:form.facing, preferredTenants:form.preferredTenants,
      availableFrom:form.availableFrom,
      securityDeposit:Number(form.securityDeposit)||(finalPrice*2),
      maintenance:Number(form.maintenance)||0,
      petFriendly:form.petFriendly, parking:form.parking, propertyAge:form.propertyAge
    };
    onPublish(newRoom);
    setPublished(true);
  };

  const resetForm = () => {
    setPublished(false); setStep(1); setImages([]); setUseCustom(false);
    setForm({title:"",type:"1BHK",loc:"",sqft:"",beds:1,baths:1,furnished:"Semi Furnished",amenities:[],desc:"",phone:"",price:"",floor:"Ground",facing:"East",preferredTenants:"Anyone",availableFrom:"Immediately",securityDeposit:"",maintenance:"",petFriendly:false,parking:"None",propertyAge:"0-1 years"});
  };

  if (published) return (
    <div style={{textAlign:"center",padding:"56px 24px"}}>
      <div style={{width:72,height:72,background:"#dcfce7",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}>
        <CheckCircle size={36} style={{color:"#16a34a"}}/>
      </div>
      <h3 style={{fontSize:20,fontWeight:700,color:"#111827",margin:"0 0 8px"}}>Property listed successfully! 🎉</h3>
      <p style={{fontSize:14,color:"#6b7280",margin:"0 0 4px"}}>Your property is now live and visible to thousands of users.</p>
      <p style={{fontSize:13,color:"#94a3b8",margin:"0 0 8px"}}>Pending admin verification</p>
      {images.length > 0 && <p style={{fontSize:13,color:"#4338ca",fontWeight:500,margin:"0 0 24px"}}>📷 {images.length} photo{images.length!==1?"s":""} uploaded</p>}
      <button onClick={resetForm} style={{background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",fontWeight:600,fontSize:14,padding:"11px 24px",borderRadius:10}}>
        List Another Property
      </button>
    </div>
  );

  const stepDot = (n,label) => (
    <div style={{display:"flex",alignItems:"center",gap:6,flexShrink:0}}>
      <div style={{width:26,height:26,borderRadius:"50%",background:step>=n?"#4338ca":"#e5e7eb",color:step>=n?"#fff":"#94a3b8",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,transition:"background 0.2s"}}>
        {step>n?<Check size={12}/>:n}
      </div>
      <span style={{fontSize:11,fontWeight:500,color:step>=n?"#4338ca":"#94a3b8",whiteSpace:"nowrap"}}>{label}</span>
    </div>
  );

  return (
    <div>
      {/* 4-step indicator */}
      <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:28,overflowX:"auto",paddingBottom:2}}>
        {stepDot(1,"Basic Info")}
        <div style={{flex:1,height:1,background:step>1?"#4338ca":"#e5e7eb",minWidth:16,transition:"background 0.3s"}}/>
        {stepDot(2,"Photos")}
        <div style={{flex:1,height:1,background:step>2?"#4338ca":"#e5e7eb",minWidth:16,transition:"background 0.3s"}}/>
        {stepDot(3,"Details")}
        <div style={{flex:1,height:1,background:step>3?"#4338ca":"#e5e7eb",minWidth:16,transition:"background 0.3s"}}/>
        {stepDot(4,"Set Price")}
      </div>

      {/* ── Step 1: Basic Info ── */}
      {step===1 && (
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {inp("Property Title","title","text","e.g. Sunny 2BHK near Metro")}
            {sel("Room Type","type",["Shared","PG","Single Room","1RK","Studio","1BHK","2BHK","3BHK"])}
            {inp("Location / Area","loc","text","e.g. Karol Bagh, New Delhi")}
            {inp("Area (sqft)","sqft","number","e.g. 650")}
            {sel("Bedrooms","beds",["1","2","3","4","5"])}
            {sel("Bathrooms","baths",["1","2","3"])}
            {sel("Floor","floor",["Basement","Ground","1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th+"])}
            {sel("Property Age","propertyAge",["New / Under construction","0-1 years","1-3 years","3-5 years","5-10 years","10+ years"])}
          </div>
          {inp("Contact Phone","phone","tel","+91 98765 00000")}
          <div>
            <label style={{display:"block",fontSize:12,fontWeight:500,color:"#374151",marginBottom:5}}>Description</label>
            <textarea value={form.desc} onChange={e=>set("desc",e.target.value)} rows={3}
              placeholder="Describe your property — society name, nearby metro, special features…"
              style={{width:"100%",padding:"9px 12px",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,outline:"none",resize:"vertical",boxSizing:"border-box",color:"#111827"}}
              onFocus={e=>e.target.style.borderColor="#6366f1"} onBlur={e=>e.target.style.borderColor="#e2e8f0"}/>
          </div>
          <button onClick={()=>setStep(2)} disabled={!form.title||!form.loc}
            style={{background:(!form.title||!form.loc)?"#c7d2fe":"#4338ca",color:"#fff",border:"none",cursor:(!form.title||!form.loc)?"not-allowed":"pointer",fontWeight:600,fontSize:14,padding:"11px",borderRadius:10}}>
            Next: Add Photos →
          </button>
        </div>
      )}

      {/* ── Step 2: Photos ── */}
      {step===2 && (
        <div>
          <PhotoStep images={images} onImagesChange={setImages}/>
          <div style={{display:"flex",gap:10,marginTop:16}}>
            <button onClick={()=>setStep(1)} style={{flex:1,background:"#fff",color:"#374151",border:"1px solid #e5e7eb",cursor:"pointer",fontWeight:500,fontSize:14,padding:"11px",borderRadius:10}}>← Back</button>
            <button onClick={()=>setStep(3)} style={{flex:2,background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",fontWeight:600,fontSize:14,padding:"11px",borderRadius:10}}>
              {images.length>0 ? `Continue with ${images.length} photo${images.length!==1?"s":""} →` : "Skip & Continue →"}
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: Amenities & Details ── */}
      {step===3 && (
        <div>
          <div style={{marginBottom:20}}>
            <p style={{fontSize:13,fontWeight:500,color:"#374151",margin:"0 0 10px"}}>Furnishing Status</p>
            <div style={{display:"flex",gap:8}}>
              {FURNISH_OPTS.map(f=>(
                <button key={f} onClick={()=>set("furnished",f)}
                  style={{flex:1,padding:"9px",borderRadius:8,border:"1px solid",cursor:"pointer",fontSize:12,fontWeight:500,transition:"all 0.15s",background:form.furnished===f?"#4338ca":"#fff",color:form.furnished===f?"#fff":"#374151",borderColor:form.furnished===f?"#4338ca":"#e5e7eb"}}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div style={{marginBottom:20}}>
            <p style={{fontSize:13,fontWeight:500,color:"#374151",margin:"0 0 10px"}}>Amenities <span style={{fontWeight:400,color:"#94a3b8"}}>(select all that apply)</span></p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
              {ALL_AMENITIES.map(a=>{
                const Icon=AMENITY_ICONS[a]||Check;
                const selected=form.amenities.includes(a);
                return (
                  <button key={a} onClick={()=>toggleAmenity(a)}
                    style={{display:"flex",alignItems:"center",gap:8,padding:"10px 12px",borderRadius:10,border:"1px solid",cursor:"pointer",transition:"all 0.15s",background:selected?"#eef2ff":"#fff",borderColor:selected?"#6366f1":"#e5e7eb",color:selected?"#4338ca":"#374151"}}>
                    <div style={{width:28,height:28,borderRadius:6,background:selected?"#e0e7ff":"#f3f4f6",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <Icon size={13} style={{color:selected?"#4338ca":"#94a3b8"}}/>
                    </div>
                    <span style={{fontSize:12,fontWeight:selected?600:400}}>{a}</span>
                    {selected && <Check size={11} style={{marginLeft:"auto",color:"#4338ca"}}/>}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
            {sel("Preferred Tenants","preferredTenants",["Anyone","Family","Students","Working Professionals","Girls Only","Boys Only","Bachelors"])}
            {sel("Available From","availableFrom",["Immediately","Within 15 days","Within 1 month","Within 2 months","After 3 months"])}
            {sel("Facing","facing",["East","West","North","South","North-East","North-West","South-East","South-West"])}
            {sel("Parking","parking",["None","2-Wheeler","4-Wheeler","Both 2 & 4 Wheeler"])}
            {inp("Security Deposit (₹)","securityDeposit","number","e.g. 25000")}
            {inp("Monthly Maintenance (₹)","maintenance","number","e.g. 1500")}
          </div>

          <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13,color:"#374151",marginBottom:16}}>
            <input type="checkbox" checked={form.petFriendly} onChange={e=>set("petFriendly",e.target.checked)} style={{accentColor:"#4338ca",width:15,height:15}}/>
            Pet Friendly 🐾
          </label>

          {suggestion && (
            <div style={{background:"linear-gradient(135deg,#eef2ff,#f0fdf4)",border:"1px solid #c7d2fe",borderRadius:12,padding:14,marginBottom:16,display:"flex",alignItems:"center",gap:12}}>
              <span style={{fontSize:22}}>💡</span>
              <div>
                <p style={{fontSize:12,color:"#6b7280",margin:"0 0 2px"}}>Suggested rent based on your inputs:</p>
                <p style={{fontSize:15,fontWeight:700,color:"#4338ca",margin:0}}>₹{suggestion.low.toLocaleString()} – ₹{suggestion.high.toLocaleString()} / mo</p>
              </div>
            </div>
          )}

          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setStep(2)} style={{flex:1,background:"#fff",color:"#374151",border:"1px solid #e5e7eb",cursor:"pointer",fontWeight:500,fontSize:14,padding:"11px",borderRadius:10}}>← Back</button>
            <button onClick={()=>setStep(4)} style={{flex:2,background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",fontWeight:600,fontSize:14,padding:"11px",borderRadius:10}}>Next: Set Price →</button>
          </div>
        </div>
      )}

      {/* ── Step 4: Set Price ── */}
      {step===4 && (
        <div>
          {suggestion ? (
            <>
              <div style={{background:"#f0f4ff",border:"2px solid #6366f1",borderRadius:16,padding:22,marginBottom:20,textAlign:"center"}}>
                <p style={{fontSize:12,fontWeight:600,color:"#6366f1",margin:"0 0 6px",textTransform:"uppercase",letterSpacing:1}}>💡 FlatFinder Recommended Price</p>
                <p style={{fontSize:36,fontWeight:800,color:"#4338ca",margin:"0 0 4px"}}>₹{suggestion.suggested.toLocaleString()}<span style={{fontSize:15,fontWeight:400,color:"#6b7280"}}>/mo</span></p>
                <p style={{fontSize:13,color:"#6b7280",margin:"0 0 16px"}}>Market range: <strong style={{color:"#374151"}}>₹{suggestion.low.toLocaleString()} – ₹{suggestion.high.toLocaleString()}</strong></p>
                <div style={{background:"#fff",borderRadius:12,padding:16,textAlign:"left"}}>
                  <p style={{fontSize:12,fontWeight:600,color:"#374151",margin:"0 0 12px"}}>How we calculated this:</p>
                  {[["Base rent (type + location)",suggestion.breakdown.base,"#6366f1"],["Size bonus (sqft)",suggestion.breakdown.sqft,"#10b981"],["Amenities bonus",suggestion.breakdown.amenities,"#f59e0b"],["Furnishing premium",suggestion.breakdown.furnishing,"#ec4899"]].filter(([,v])=>v>0).map(([label,val,color])=>{
                    const pct=Math.min(100,Math.round((val/suggestion.suggested)*100));
                    return (
                      <div key={label} style={{marginBottom:10}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#374151",marginBottom:4}}><span>{label}</span><span style={{fontWeight:600}}>+₹{val.toLocaleString()}</span></div>
                        <div style={{height:6,background:"#f1f5f9",borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",width:`${pct}%`,background:color,borderRadius:4,transition:"width 0.6s"}}/></div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {form.securityDeposit && (
                <div style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:10,padding:"10px 14px",fontSize:12,color:"#15803d",marginBottom:14,display:"flex",alignItems:"center",gap:6}}>
                  <CheckCircle size={13}/>Security deposit set to <strong>₹{Number(form.securityDeposit).toLocaleString()}</strong>
                  {Number(form.securityDeposit)<suggestion.suggested&&<span style={{color:"#b45309"}}> · Consider at least 2 months rent (₹{(suggestion.suggested*2).toLocaleString()})</span>}
                </div>
              )}

              <div style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:12,padding:14,marginBottom:20}}>
                <p style={{fontSize:12,fontWeight:600,color:"#92400e",margin:"0 0 8px"}}>📊 Pricing tips for your listing:</p>
                <ul style={{margin:0,paddingLeft:16,fontSize:12,color:"#78350f",lineHeight:1.8}}>
                  {form.amenities.includes("AC")&&<li>AC-equipped rooms command 15–20% higher rent in summer months</li>}
                  {form.amenities.includes("Parking")&&<li>Parking adds ₹1,500–2,500 in metro cities — highlight it prominently</li>}
                  {form.furnished==="Fully Furnished"&&<li>Fully furnished properties rent 15–25% faster — great choice!</li>}
                  {form.preferredTenants!=="Anyone"&&<li>Narrowing tenant preference reduces your pool — price competitively</li>}
                  {form.petFriendly&&<li>Pet-friendly listings are rare — you can charge a ₹500–1,000 premium</li>}
                  {images.length>0&&<li>Your {images.length} photo{images.length!==1?"s":""} will make this listing stand out significantly</li>}
                  {images.length===0&&<li>Add photos in Step 2 to get 5× more inquiries</li>}
                  <li>Verified listings get 3× more inquiries — submit ID docs to admin</li>
                </ul>
              </div>

              <div style={{marginBottom:20}}>
                <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13,color:"#374151",marginBottom:12}}>
                  <input type="checkbox" checked={useCustom} onChange={e=>setUseCustom(e.target.checked)} style={{accentColor:"#4338ca",width:15,height:15}}/>
                  Set a custom price instead
                </label>
                {useCustom && (
                  <div style={{position:"relative"}}>
                    <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:14,fontWeight:600,color:"#374151"}}>₹</span>
                    <input type="number" value={form.price} onChange={e=>set("price",e.target.value)} placeholder={String(suggestion.suggested)}
                      style={{width:"100%",padding:"11px 12px 11px 30px",border:"1px solid #6366f1",borderRadius:10,fontSize:15,fontWeight:600,outline:"none",boxSizing:"border-box",color:"#4338ca"}}/>
                    {form.price&&Number(form.price)<suggestion.low&&<p style={{fontSize:12,color:"#dc2626",margin:"4px 0 0",display:"flex",alignItems:"center",gap:4}}><AlertCircle size={11}/>Below market rate — you may lose revenue</p>}
                    {form.price&&Number(form.price)>suggestion.high&&<p style={{fontSize:12,color:"#b45309",margin:"4px 0 0",display:"flex",alignItems:"center",gap:4}}><AlertCircle size={11}/>Above market rate — may take longer to rent</p>}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div style={{background:"#f8fafc",border:"1px dashed #e2e8f0",borderRadius:12,padding:20,textAlign:"center",marginBottom:20}}>
              <p style={{fontSize:14,color:"#6b7280"}}>Add location and room type in step 1 to get a price suggestion</p>
            </div>
          )}

          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setStep(3)} style={{flex:1,background:"#fff",color:"#374151",border:"1px solid #e5e7eb",cursor:"pointer",fontWeight:500,fontSize:14,padding:"12px",borderRadius:10}}>← Back</button>
            <button onClick={handlePublish} disabled={useCustom&&!form.price}
              style={{flex:2,background:(useCustom&&!form.price)?"#c7d2fe":"#4338ca",color:"#fff",border:"none",cursor:(useCustom&&!form.price)?"not-allowed":"pointer",fontWeight:700,fontSize:14,padding:"12px",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
              <CheckCircle size={16}/> Publish Listing
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── USER DASHBOARD ───────────────────────────────────────────────────────────

const UserDashboard = ({ user, rooms, savedRooms, onSave, onViewRoom, setRooms }) => {
  const [tab, setTab] = useState("saved");
  const saved = rooms.filter(r=>savedRooms.has(r.id));
  const myListings = rooms.filter(r=>r.postedBy===user.id);

  const handlePublish = (room) => {
    setRooms(prev=>[room,...prev]);
    setTab("mylistings");
  };

  const tabBtn = (key, label, count) => (
    <button onClick={()=>setTab(key)}
      style={{padding:"10px 16px",fontSize:13,fontWeight:500,background:"none",border:"none",cursor:"pointer",whiteSpace:"nowrap",
        borderBottom:`2px solid ${tab===key?"#4338ca":"transparent"}`,color:tab===key?"#4338ca":"#6b7280",display:"flex",alignItems:"center",gap:6}}>
      {label}
      {count!=null && <span style={{background:tab===key?"#e0e7ff":"#f3f4f6",color:tab===key?"#4338ca":"#6b7280",fontSize:11,fontWeight:600,padding:"1px 7px",borderRadius:20}}>{count}</span>}
    </button>
  );

  return (
    <div style={{maxWidth:1100,margin:"0 auto",padding:"32px 20px"}}>
      <h1 style={{fontSize:24,fontWeight:700,color:"#111827",margin:"0 0 24px"}}>My Account</h1>
      <div style={{display:"grid",gridTemplateColumns:"260px 1fr",gap:24,alignItems:"start"}}>
        {/* Sidebar */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:24,textAlign:"center"}}>
            <Avatar initials={user.avatar} size={64} bg="#e0e7ff" fg="#4338ca"/>
            <h2 style={{fontSize:17,fontWeight:700,color:"#111827",margin:"12px 0 4px"}}>{user.name}</h2>
            <p style={{fontSize:13,color:"#6b7280",margin:"0 0 12px"}}>{user.email}</p>
            <Badge text="Active Member" green/>
          </div>
          <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:20}}>
            <h3 style={{fontSize:14,fontWeight:600,color:"#111827",margin:"0 0 12px"}}>Quick Stats</h3>
            {[["Joined",user.joined,Calendar],["Saved",saved.length+" rooms",Heart],["Listed",myListings.length+" properties",Building]].map(([l,v,Icon])=>(
              <div key={l} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid #f8fafc"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"#6b7280"}}><Icon size={13} style={{color:"#6366f1"}}/>{l}</div>
                <span style={{fontSize:13,fontWeight:500,color:"#111827"}}>{v}</span>
              </div>
            ))}
          </div>
          <button onClick={()=>setTab("post")}
            style={{background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",fontWeight:600,fontSize:14,padding:"12px",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <Plus size={16}/> Post Your Property
          </button>
        </div>

        {/* Main content */}
        <div>
          <div style={{display:"flex",borderBottom:"1px solid #e5e7eb",marginBottom:24,overflowX:"auto"}}>
            {tabBtn("saved","Saved Rooms",saved.length)}
            {tabBtn("mylistings","My Listings",myListings.length)}
            {tabBtn("post","Post Property",null)}
            {tabBtn("inquiries","Inquiries",null)}
          </div>

          {tab==="saved" && (
            saved.length===0 ? (
              <div style={{textAlign:"center",padding:"56px 20px",color:"#94a3b8"}}>
                <Heart size={48} style={{margin:"0 auto 14px",opacity:0.2,display:"block"}}/>
                <p style={{fontWeight:500,color:"#374151",fontSize:16,margin:"0 0 6px"}}>No saved rooms yet</p>
                <p style={{fontSize:13}}>Browse listings and tap the heart icon to save your favorites</p>
              </div>
            ) : (
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:16}}>
                {saved.map(r=><RoomCard key={r.id} room={r} saved={savedRooms.has(r.id)} onSave={onSave} onView={onViewRoom} user={user}/>)}
              </div>
            )
          )}

          {tab==="mylistings" && (
            myListings.length===0 ? (
              <div style={{textAlign:"center",padding:"56px 20px",color:"#94a3b8"}}>
                <Building size={48} style={{margin:"0 auto 14px",opacity:0.2,display:"block"}}/>
                <p style={{fontWeight:500,color:"#374151",fontSize:16,margin:"0 0 6px"}}>No properties listed yet</p>
                <p style={{fontSize:13,margin:"0 0 20px"}}>List your property and reach thousands of tenants instantly</p>
                <button onClick={()=>setTab("post")} style={{background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",fontWeight:600,fontSize:13,padding:"10px 20px",borderRadius:10,display:"inline-flex",alignItems:"center",gap:6}}>
                  <Plus size={14}/> Post Your First Property
                </button>
              </div>
            ) : (
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                {myListings.map(r=>(
                  <div key={r.id} style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:14,padding:"14px 18px",display:"flex",alignItems:"center",gap:16}}>
                    <div style={{width:48,height:48,borderRadius:12,background:r.color,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <Building size={22} style={{color:"#fff"}}/>
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
                        <p style={{fontWeight:600,fontSize:14,color:"#111827",margin:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.title}</p>
                        {r.verified?<Badge text="✓ Verified" green/>:<Badge text="Pending review" gray/>}
                      </div>
                      <p style={{fontSize:12,color:"#6b7280",margin:0,display:"flex",alignItems:"center",gap:4}}><MapPin size={10}/>{r.loc}</p>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <p style={{fontSize:16,fontWeight:700,color:"#4338ca",margin:"0 0 2px"}}>₹{r.price.toLocaleString()}/mo</p>
                      <Badge text={r.available?"Available":"Occupied"} green={r.available} red={!r.available}/>
                    </div>
                    <button onClick={()=>onViewRoom(r)} style={{background:"#f3f4f6",border:"none",cursor:"pointer",color:"#374151",fontSize:12,padding:"7px 12px",borderRadius:8,fontWeight:500,flexShrink:0}}>
                      View
                    </button>
                  </div>
                ))}
              </div>
            )
          )}

          {tab==="post" && (
            <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:28}}>
              <div style={{marginBottom:22}}>
                <h2 style={{fontSize:18,fontWeight:700,color:"#111827",margin:"0 0 6px"}}>List Your Property</h2>
                <p style={{fontSize:13,color:"#6b7280",margin:0}}>Fill in the details and our engine will suggest the right rent based on location, size, and market data.</p>
              </div>
              <PostPropertyPanel user={user} onPublish={handlePublish}/>
            </div>
          )}

          {tab==="inquiries" && (
            <div style={{textAlign:"center",padding:"56px 20px",color:"#94a3b8"}}>
              <Mail size={48} style={{margin:"0 auto 14px",opacity:0.2,display:"block"}}/>
              <p style={{fontWeight:500,color:"#374151",fontSize:16,margin:"0 0 6px"}}>No inquiries yet</p>
              <p style={{fontSize:13}}>Contact property owners from any listing to start a conversation</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── ADMIN PAGE ───────────────────────────────────────────────────────────────

const AdminPage = ({ rooms, users, setRooms, setUsers }) => {
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newRoom, setNewRoom] = useState({title:"",loc:"",price:"",type:"Studio",beds:1,baths:1,sqft:"",available:true,verified:false,desc:""});

  const stats = {total:rooms.length,available:rooms.filter(r=>r.available).length,verified:rooms.filter(r=>r.verified).length,users:users.filter(u=>u.role==="user").length};

  const chartData=[{m:"Aug",v:45},{m:"Sep",v:62},{m:"Oct",v:78},{m:"Nov",v:91},{m:"Dec",v:85},{m:"Jan",v:rooms.length}];
  const typeData=Object.entries(rooms.reduce((a,r)=>{a[r.type]=(a[r.type]||0)+1;return a;},{})).map(([name,value])=>({name,value}));

  const filteredRooms=rooms.filter(r=>!search||r.title.toLowerCase().includes(search.toLowerCase())||r.loc.toLowerCase().includes(search.toLowerCase()));

  const handleAdd=()=>{
    if (!newRoom.title||!newRoom.loc||!newRoom.price) return;
    const colors=["#6366f1","#10b981","#f59e0b","#ef4444","#8b5cf6","#14b8a6","#f43f5e","#3b82f6"];
    setRooms(prev=>[...prev,{...newRoom,id:Date.now(),price:Number(newRoom.price),sqft:Number(newRoom.sqft)||300,rating:0,reviews:0,color:colors[Math.floor(Math.random()*colors.length)],owner:{name:"FlatFinder Admin",phone:"+91 98765 00000",email:"admin@flatfinder.com"},posted:"Today",featured:false,amenities:[]}]);
    setShowAdd(false);
    setNewRoom({title:"",loc:"",price:"",type:"Studio",beds:1,baths:1,sqft:"",available:true,verified:false,desc:""});
  };

  const StatCard = ({label,value,Icon,c}) => {
    const cs={indigo:{bg:"#e0e7ff",ic:"#4338ca"},green:{bg:"#dcfce7",ic:"#15803d"},blue:{bg:"#dbeafe",ic:"#1d4ed8"},purple:{bg:"#f3e8ff",ic:"#7e22ce"}};
    return (
      <div style={{background:"#fff",borderRadius:14,border:"1px solid #f1f5f9",padding:20}}>
        <div style={{width:40,height:40,background:cs[c].bg,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:12}}>
          <Icon size={20} style={{color:cs[c].ic}}/>
        </div>
        <p style={{fontSize:26,fontWeight:700,color:"#111827",margin:"0 0 2px"}}>{value}</p>
        <p style={{fontSize:13,color:"#6b7280",margin:0}}>{label}</p>
      </div>
    );
  };

  const fieldStyle={width:"100%",padding:"9px 12px",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,outline:"none",boxSizing:"border-box",color:"#111827"};

  return (
    <div style={{maxWidth:1200,margin:"0 auto",padding:"32px 20px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <div>
          <h1 style={{fontSize:24,fontWeight:700,color:"#111827",margin:"0 0 4px"}}>Admin Dashboard</h1>
          <p style={{fontSize:13,color:"#6b7280",margin:0}}>Manage all listings, users, and settings</p>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6,background:"#e0e7ff",padding:"6px 14px",borderRadius:20}}>
          <Shield size={15} style={{color:"#4338ca"}}/><span style={{fontSize:13,fontWeight:600,color:"#4338ca"}}>Administrator</span>
        </div>
      </div>

      <div style={{display:"flex",borderBottom:"1px solid #e5e7eb",marginBottom:24}}>
        {[["overview","Overview"],["listings","Listings"],["users","Users"]].map(([k,v])=>(
          <button key={k} onClick={()=>setTab(k)}
            style={{padding:"10px 20px",fontSize:14,fontWeight:500,background:"none",border:"none",cursor:"pointer",borderBottom:`2px solid ${tab===k?"#4338ca":"transparent"}`,color:tab===k?"#4338ca":"#6b7280"}}>
            {v}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab==="overview" && (
        <div style={{display:"flex",flexDirection:"column",gap:20}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:14}}>
            <StatCard label="Total Listings" value={stats.total} Icon={Building} c="indigo"/>
            <StatCard label="Available Now" value={stats.available} Icon={CheckCircle} c="green"/>
            <StatCard label="Verified" value={stats.verified} Icon={Shield} c="blue"/>
            <StatCard label="Total Users" value={stats.users} Icon={Users} c="purple"/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
            <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:20}}>
              <h3 style={{fontSize:15,fontWeight:600,color:"#111827",margin:"0 0 16px"}}>Monthly Listings Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <RBC data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6"/>
                  <XAxis dataKey="m" tick={{fontSize:12}}/>
                  <YAxis tick={{fontSize:12}}/>
                  <Tooltip/>
                  <Bar dataKey="v" name="Listings" fill="#6366f1" radius={[4,4,0,0]}/>
                </RBC>
              </ResponsiveContainer>
            </div>
            <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:20}}>
              <h3 style={{fontSize:15,fontWeight:600,color:"#111827",margin:"0 0 16px"}}>Listings by Room Type</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={typeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75}
                    label={({name,percent})=>`${name} ${Math.round(percent*100)}%`} labelLine={false} fontSize={10}>
                    {typeData.map((_,i)=><Cell key={i} fill={PIE_COLORS[i%PIE_COLORS.length]}/>)}
                  </Pie>
                  <Tooltip/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",padding:20}}>
            <h3 style={{fontSize:15,fontWeight:600,color:"#111827",margin:"0 0 14px"}}>Recent Listings</h3>
            {rooms.slice(0,6).map(r=>(
              <div key={r.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"1px solid #f8fafc"}}>
                <div style={{width:36,height:36,borderRadius:10,background:r.color,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Building size={16} style={{color:"#fff"}}/>
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <p style={{fontSize:13,fontWeight:500,color:"#111827",margin:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.title}</p>
                  <p style={{fontSize:11,color:"#6b7280",margin:0}}>{r.loc}</p>
                </div>
                <div style={{textAlign:"right"}}>
                  <p style={{fontSize:13,fontWeight:700,color:"#4338ca",margin:"0 0 2px"}}>₹{r.price.toLocaleString()}</p>
                  <Badge text={r.available?"Available":"Occupied"} green={r.available} red={!r.available}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Listings */}
      {tab==="listings" && (
        <div>
          <div style={{display:"flex",gap:10,marginBottom:16}}>
            <div style={{flex:1,display:"flex",alignItems:"center",gap:8,background:"#fff",border:"1px solid #e5e7eb",borderRadius:10,padding:"0 12px"}}>
              <Search size={14} style={{color:"#94a3b8"}}/> <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search listings…" style={{flex:1,border:"none",outline:"none",fontSize:14,padding:"10px 0",background:"transparent",color:"#111827"}}/>
            </div>
            <button onClick={()=>setShowAdd(!showAdd)}
              style={{background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",fontWeight:600,fontSize:13,padding:"0 16px",borderRadius:10,display:"flex",alignItems:"center",gap:6}}>
              <Plus size={15}/> Add Listing
            </button>
          </div>

          {showAdd && (
            <div style={{background:"#f0f4ff",border:"1px solid #c7d2fe",borderRadius:14,padding:20,marginBottom:16}}>
              <h3 style={{fontSize:15,fontWeight:600,color:"#111827",margin:"0 0 14px"}}>Add New Listing</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[["Title","title","text","e.g. Modern Studio"],["Location","loc","text","e.g. Karol Bagh"],["Price (₹/mo)","price","number","e.g. 12000"],["Area (sqft)","sqft","number","e.g. 350"]].map(([l,k,t,p])=>(
                  <div key={k}>
                    <label style={{fontSize:12,fontWeight:500,color:"#374151",display:"block",marginBottom:4}}>{l}</label>
                    <input type={t} value={newRoom[k]} onChange={e=>setNewRoom(v=>({...v,[k]:e.target.value}))} placeholder={p} style={fieldStyle}/>
                  </div>
                ))}
                <div>
                  <label style={{fontSize:12,fontWeight:500,color:"#374151",display:"block",marginBottom:4}}>Type</label>
                  <select value={newRoom.type} onChange={e=>setNewRoom(v=>({...v,type:e.target.value}))} style={{...fieldStyle,background:"#fff"}}>
                    {ROOM_TYPES.filter(t=>t!=="All").map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{fontSize:12,fontWeight:500,color:"#374151",display:"block",marginBottom:4}}>Description</label>
                  <input value={newRoom.desc} onChange={e=>setNewRoom(v=>({...v,desc:e.target.value}))} placeholder="Brief description" style={fieldStyle}/>
                </div>
              </div>
              <div style={{display:"flex",gap:16,margin:"12px 0 14px"}}>
                {[["Available",newRoom.available,"available"],["Verified",newRoom.verified,"verified"]].map(([l,v,k])=>(
                  <label key={k} style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",fontSize:13,color:"#374151"}}>
                    <input type="checkbox" checked={v} onChange={e=>setNewRoom(p=>({...p,[k]:e.target.checked}))} style={{accentColor:"#4338ca"}}/>{l}
                  </label>
                ))}
              </div>
              <div style={{display:"flex",gap:8}}>
                <button onClick={handleAdd} style={{background:"#4338ca",color:"#fff",border:"none",cursor:"pointer",fontWeight:600,fontSize:13,padding:"9px 18px",borderRadius:8}}>Add Listing</button>
                <button onClick={()=>setShowAdd(false)} style={{background:"#fff",color:"#374151",border:"1px solid #e5e7eb",cursor:"pointer",fontSize:13,padding:"9px 18px",borderRadius:8}}>Cancel</button>
              </div>
            </div>
          )}

          <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",overflow:"hidden"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
              <thead style={{background:"#f8fafc",borderBottom:"1px solid #e5e7eb"}}>
                <tr>{["Property","Location","Price","Available","Verified","Action"].map(h=><th key={h} style={{textAlign:"left",padding:"10px 14px",fontSize:12,fontWeight:600,color:"#6b7280"}}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {filteredRooms.map(r=>(
                  <tr key={r.id} style={{borderBottom:"1px solid #f8fafc"}}
                    onMouseEnter={e=>e.currentTarget.style.background="#fafafe"}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                    <td style={{padding:"10px 14px"}}>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        <div style={{width:32,height:32,borderRadius:8,background:r.color,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                          <Building size={14} style={{color:"#fff"}}/>
                        </div>
                        <div>
                          <p style={{fontWeight:500,color:"#111827",margin:0,fontSize:12}}>{r.title}</p>
                          <p style={{color:"#94a3b8",margin:0,fontSize:11}}>{r.type}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{padding:"10px 14px",color:"#4b5563",maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.loc}</td>
                    <td style={{padding:"10px 14px",fontWeight:700,color:"#4338ca"}}>₹{r.price.toLocaleString()}</td>
                    <td style={{padding:"10px 14px"}}>
                      <button onClick={()=>setRooms(p=>p.map(x=>x.id===r.id?{...x,available:!x.available}:x))}
                        style={{fontSize:11,padding:"3px 10px",borderRadius:20,border:"none",cursor:"pointer",fontWeight:500,background:r.available?"#dcfce7":"#fee2e2",color:r.available?"#15803d":"#b91c1c"}}>
                        {r.available?"Available":"Occupied"}
                      </button>
                    </td>
                    <td style={{padding:"10px 14px"}}>
                      <button onClick={()=>setRooms(p=>p.map(x=>x.id===r.id?{...x,verified:!x.verified}:x))}
                        style={{fontSize:11,padding:"3px 10px",borderRadius:20,border:"none",cursor:"pointer",fontWeight:500,background:r.verified?"#dbeafe":"#f3f4f6",color:r.verified?"#1d4ed8":"#6b7280"}}>
                        {r.verified?"✓ Verified":"Unverified"}
                      </button>
                    </td>
                    <td style={{padding:"10px 14px"}}>
                      {deleteConfirm===r.id ? (
                        <div style={{display:"flex",gap:4}}>
                          <button onClick={()=>{setRooms(p=>p.filter(x=>x.id!==r.id));setDeleteConfirm(null);}} style={{background:"#dc2626",color:"#fff",border:"none",cursor:"pointer",fontSize:11,padding:"3px 8px",borderRadius:6}}>Delete</button>
                          <button onClick={()=>setDeleteConfirm(null)} style={{background:"#f3f4f6",color:"#374151",border:"none",cursor:"pointer",fontSize:11,padding:"3px 8px",borderRadius:6}}>Cancel</button>
                        </div>
                      ) : (
                        <button onClick={()=>setDeleteConfirm(r.id)} style={{background:"none",border:"none",cursor:"pointer",color:"#94a3b8",padding:4,borderRadius:6,display:"flex"}}
                          onMouseEnter={e=>{e.currentTarget.style.color="#ef4444";e.currentTarget.style.background="#fef2f2";}}
                          onMouseLeave={e=>{e.currentTarget.style.color="#94a3b8";e.currentTarget.style.background="none";}}>
                          <Trash2 size={14}/>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users */}
      {tab==="users" && (
        <div style={{background:"#fff",borderRadius:16,border:"1px solid #f1f5f9",overflow:"hidden"}}>
          <div style={{padding:"14px 18px",borderBottom:"1px solid #f1f5f9"}}>
            <h3 style={{fontSize:15,fontWeight:600,color:"#111827",margin:0}}>Registered Users ({users.length})</h3>
          </div>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
            <thead style={{background:"#f8fafc",borderBottom:"1px solid #e5e7eb"}}>
              <tr>{["User","Email","Role","Joined","Action"].map(h=><th key={h} style={{textAlign:"left",padding:"10px 16px",fontSize:12,fontWeight:600,color:"#6b7280"}}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {users.map(u=>(
                <tr key={u.id} style={{borderBottom:"1px solid #f8fafc"}}
                  onMouseEnter={e=>e.currentTarget.style.background="#fafafe"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"12px 16px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <Avatar initials={u.avatar} size={36}/>
                      <span style={{fontWeight:500,color:"#111827"}}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{padding:"12px 16px",color:"#4b5563"}}>{u.email}</td>
                  <td style={{padding:"12px 16px"}}><Badge text={u.role==="admin"?"Admin":"User"} blue={u.role==="admin"} gray={u.role!=="admin"}/></td>
                  <td style={{padding:"12px 16px",color:"#6b7280"}}>{u.joined}</td>
                  <td style={{padding:"12px 16px"}}>
                    {u.role!=="admin" && (
                      <button onClick={()=>setUsers(p=>p.filter(x=>x.id!==u.id))}
                        style={{background:"none",border:"none",cursor:"pointer",color:"#94a3b8",padding:4,borderRadius:6,display:"flex"}}
                        onMouseEnter={e=>{e.currentTarget.style.color="#ef4444";e.currentTarget.style.background="#fef2f2";}}
                        onMouseLeave={e=>{e.currentTarget.style.color="#94a3b8";e.currentTarget.style.background="none";}}>
                        <Trash2 size={14}/>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function FlatFinder() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [rooms, setRooms] = useState(ROOMS_INITIAL);
  const [users, setUsers] = useState(USERS_INITIAL);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [savedRooms, setSavedRooms] = useState(new Set());
  const [searchQ, setSearchQ] = useState("");
  const [searchL, setSearchL] = useState("");

  const goTo = (p) => {
    if (p==="admin" && user?.role!=="admin") return;
    setPage(p);
    if (p!=="room") setSelectedRoom(null);
  };

  const handleAuth = (mode, {name,email,pass}) => {
    if (mode==="login") {
      const found = users.find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===pass);
      if (!found) return "Invalid email or password. Check the demo credentials below.";
      setUser(found);
      setSavedRooms(new Set(found.savedRooms||[]));
      setPage(found.role==="admin"?"admin":"home");
      return null;
    } else {
      if (users.some(u=>u.email.toLowerCase()===email.toLowerCase())) return "This email is already registered.";
      const initials=name.trim().split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase();
      const newUser={id:Date.now(),name:name.trim(),email,password:pass,role:"user",joined:new Date().toLocaleDateString("en-IN",{month:"short",year:"numeric"}),avatar:initials,savedRooms:[]};
      setUsers(prev=>[...prev,newUser]);
      setUser(newUser);
      setSavedRooms(new Set());
      setPage("home");
      return null;
    }
  };

  const [chatOpen, setChatOpen] = useState(false);
  const [chatRoom, setChatRoom] = useState(null);
  const [chatMessages, setChatMessages] = useState({});
  const [chatTyping, setChatTyping] = useState({});

  const openChat = (room) => {
    if (!user) { goTo("login"); return; }
    setChatRoom(room);
    if (!chatMessages[room.id]) {
      setChatMessages(prev => ({
        ...prev,
        [room.id]: [{
          id: Date.now(),
          from: "owner",
          text: `Hi! I'm ${room.owner.name}, the owner of "${room.title}". How can I help you today?`,
          time: new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})
        }]
      }));
    }
    setChatOpen(true);
  };

  const sendChatMessage = (text) => {
    if (!chatRoom) return;
    const userMsg = {
      id: Date.now(), from:"user", text,
      time: new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})
    };
    setChatMessages(prev => ({ ...prev, [chatRoom.id]: [...(prev[chatRoom.id]||[]), userMsg] }));
    setChatTyping(prev => ({ ...prev, [chatRoom.id]: true }));
    const delay = 1200 + Math.random() * 1000;
    setTimeout(() => {
      setChatTyping(prev => ({ ...prev, [chatRoom.id]: false }));
      const replies = OWNER_REPLIES;
      const reply = replies[Math.floor(Math.random() * replies.length)];
      const ownerMsg = {
        id: Date.now()+1, from:"owner", text:reply,
        time: new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})
      };
      setChatMessages(prev => ({ ...prev, [chatRoom.id]: [...(prev[chatRoom.id]||[]), ownerMsg] }));
    }, delay);
  };

  const handleLogout = () => { setUser(null); setSavedRooms(new Set()); setPage("home"); setChatOpen(false); };

  const handleSave = (id) => setSavedRooms(prev=>{
    const n=new Set(prev); n.has(id)?n.delete(id):n.add(id); return n;
  });

  const handleViewRoom = (room) => { setSelectedRoom(room); setPage("room"); };

  const handleSearch = (q,l) => { setSearchQ(q); setSearchL(l); setPage("listings"); };

  const noNav = ["login","register"].includes(page);

  const [fabHover, setFabHover] = React.useState(false);

  const handleFabClick = () => {
    if (user) { goTo("dashboard"); }
    else { goTo("login"); }
  };

  return (
    <div style={{minHeight:"100vh",background:"#f8fafc",fontFamily:"system-ui,-apple-system,sans-serif"}}>
      {!noNav && <Navbar user={user} page={page} onNav={goTo} onLogout={handleLogout}/>}
      {page==="home" && <LandingPage rooms={rooms} savedRooms={savedRooms} user={user} onSave={handleSave} onViewRoom={handleViewRoom} onNav={goTo} onSearch={handleSearch}/>}
      {(page==="login"||page==="register") && <AuthPage mode={page} onAuth={handleAuth} onNav={goTo}/>}
      {page==="listings" && <ListingsPage rooms={rooms} savedRooms={savedRooms} user={user} onSave={handleSave} onViewRoom={handleViewRoom} initialQuery={searchQ} initialLoc={searchL}/>}
      {page==="room"&&selectedRoom && <RoomDetailPage room={selectedRoom} savedRooms={savedRooms} user={user} onSave={handleSave} onNav={goTo} onChat={openChat}/>}
      {page==="dashboard"&&user && <UserDashboard user={user} rooms={rooms} savedRooms={savedRooms} onSave={handleSave} onViewRoom={handleViewRoom} setRooms={setRooms}/>}
      {page==="admin"&&user?.role==="admin" && <AdminPage rooms={rooms} users={users} setRooms={setRooms} setUsers={setUsers}/>}

      {/* ── Chat Modal ── */}
      {chatOpen && chatRoom && user && (
        <ChatModal
          user={user}
          room={chatRoom}
          onClose={()=>setChatOpen(false)}
          messages={chatMessages[chatRoom.id]||[]}
          onSendMessage={sendChatMessage}
          typing={chatTyping[chatRoom.id]||false}
        />
      )}

      {/* ── Floating Action Button (hidden when chat open) ── */}
      {!noNav && page!=="admin" && !chatOpen && (
        <div style={{position:"fixed",bottom:28,right:28,zIndex:300,display:"flex",alignItems:"center",gap:10}}>
          {fabHover && (
            <div style={{background:"#0f172a",color:"#fff",fontSize:12,fontWeight:600,padding:"8px 14px",borderRadius:10,whiteSpace:"nowrap",boxShadow:"0 4px 16px rgba(0,0,0,0.2)",position:"relative"}}>
              {user ? "List Your Property" : "Login to List Property"}
              <div style={{position:"absolute",right:-5,top:"50%",transform:"translateY(-50%)",width:0,height:0,borderTop:"5px solid transparent",borderBottom:"5px solid transparent",borderLeft:"5px solid #0f172a"}}/>
            </div>
          )}
          <button
            onClick={handleFabClick}
            onMouseEnter={()=>setFabHover(true)}
            onMouseLeave={()=>setFabHover(false)}
            title={user?"List Your Property":"Login to List Property"}
            style={{
              width:58,height:58,borderRadius:"50%",
              background:fabHover?"#3730a3":"#4338ca",
              color:"#fff",border:"none",cursor:"pointer",
              display:"flex",alignItems:"center",justifyContent:"center",
              boxShadow:fabHover?"0 8px 30px rgba(67,56,202,0.55)":"0 4px 20px rgba(67,56,202,0.38)",
              transform:fabHover?"scale(1.12)":"scale(1)",
              transition:"all 0.2s ease",flexShrink:0
            }}>
            <Plus size={28}/>
          </button>
        </div>
      )}
    </div>
  );
}
