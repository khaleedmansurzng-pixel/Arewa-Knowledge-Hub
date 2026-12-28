import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, ChevronRight, GraduationCap, Menu, Search, ShieldCheck, Sparkles, X } from "lucide-react";
import { articles, categories, articleUrl, formatDate } from "./data";
import { siteConfig } from "./config";

function useSEO(title, description, path="/") {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.name}`;
    let desc = document.querySelector('meta[name="description"]');
    if (!desc) { desc=document.createElement("meta"); desc.name="description"; document.head.appendChild(desc); }
    desc.content = description;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical=document.createElement("link"); canonical.rel="canonical"; document.head.appendChild(canonical); }
    canonical.href = `${siteConfig.url}${path}`;
    let schema = document.querySelector('#site-schema');
    if (!schema) { schema = document.createElement('script'); schema.id = 'site-schema'; schema.type = 'application/ld+json'; document.head.appendChild(schema); }
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "WebPage", "name": `${title} | ${siteConfig.name}`,
      "description": description, "url": `${siteConfig.url}${path}`, "isPartOf": {"@type":"WebSite","name":siteConfig.name,"url":siteConfig.url}
    });
  }, [title, description, path]);
}
function Header() {
  const [open,setOpen]=useState(false);
  const links=[["Home","/"],["Blog","/blog"],["Categories","/categories"],["About","/about"],["Contact","/contact"]];
  return <header className="header"><div className="container nav-wrap">
    <Link className="brand" to="/" onClick={()=>setOpen(false)}><span className="brand-mark"><GraduationCap size={24}/></span><span>Arewa <b>Knowledge Hub</b><small>LEARN. GROW. SUCCEED.</small></span></Link>
    <button className="mobile-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    <nav className={open?"nav open":"nav"} aria-label="Main navigation">{links.map(([label,path])=><NavLink key={path} to={path} end={path==="/"} onClick={()=>setOpen(false)}>{label}</NavLink>)}<Link className="nav-search" to="/search" aria-label="Search"><Search size={19}/></Link></nav>
  </div></header>;
}
function Footer() {
 return <footer className="footer"><div className="container footer-grid">
  <div><Link className="brand footer-brand" to="/"><span className="brand-mark"><GraduationCap size={23}/></span><span>Arewa <b>Knowledge Hub</b><small>LEARN. GROW. SUCCEED.</small></span></Link><p>Practical education, study skills and learning resources for curious minds.</p></div>
  <div><h4>Explore</h4><Link to="/blog">Latest articles</Link><Link to="/categories">Categories</Link><Link to="/search">Search resources</Link></div>
  <div><h4>Information</h4><Link to="/about">About us</Link><Link to="/contact">Contact</Link><Link to="/privacy-policy">Privacy policy</Link><Link to="/terms">Terms</Link><Link to="/disclaimer">Disclaimer</Link></div>
  <div><h4>Stay curious</h4><p>Learn something useful, one article at a time.</p><Link className="footer-cta" to="/blog">Explore the blog <ArrowUpRight size={16}/></Link></div>
 </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Arewa Knowledge Hub. All rights reserved.</span><span>Made for lifelong learners.</span></div></footer>;
}
function AdSlot({label="Advertisement"}) {
 useEffect(()=>{ if(siteConfig.adsensePublisherId && window.adsbygoogle){ try { window.adsbygoogle.push({}); } catch(e) { /* AdSense may not be ready yet. */ } } },[]);
 if(siteConfig.adsensePublisherId) return <div className="ad-slot"><span>{label}</span><ins className="adsbygoogle" style={{display:"block"}} data-ad-client={siteConfig.adsensePublisherId} data-ad-slot="REPLACE_WITH_AD_SLOT_ID" data-ad-format="auto" data-full-width-responsive="true"></ins></div>;
 return <div className="ad-slot"><span>{label}</span><div className="ad-placeholder">Responsive ad space</div></div>;
}
function ArticleCard({article,featured=false}) {
 return <article className={featured?"article-card featured-card":"article-card"}><Link to={articleUrl(article.slug)} className="card-image"><img src={article.image} alt="" loading="lazy"/><span>{article.category}</span></Link><div className="card-content"><div className="meta">{formatDate(article.publishedAt)} <i/> {article.readTime}</div><h3><Link to={articleUrl(article.slug)}>{article.title}</Link></h3><p>{article.excerpt}</p><Link className="read-link" to={articleUrl(article.slug)}>Read article <ArrowRight size={16}/></Link></div></article>;
}
function Home() {
 useSEO("Learn, Grow, Succeed","Explore practical study skills, academic research, scholarships and digital learning resources.");
 return <><section className="hero"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> YOUR LEARNING COMPANION</div><h1>Knowledge opens doors. <em>Keep learning.</em></h1><p>Discover practical guides, study strategies and educational insights designed to help you move forward with confidence.</p><div className="hero-actions"><Link className="btn primary" to="/blog">Explore articles <ArrowRight size={17}/></Link><Link className="btn secondary" to="/about">Our mission</Link></div><div className="hero-note"><span><CheckCircle2 size={16}/> Useful learning resources</span><span><CheckCircle2 size={16}/> Clear, practical guidance</span></div></div><div className="hero-visual"><div className="hero-photo"><img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1100&q=85" alt="Books and a study space" fetchPriority="high"/></div><div className="floating-note"><span className="note-icon"><BookOpen size={20}/></span><div><b>Make learning count</b><small>One step at a time.</small></div></div><div className="hero-stamp">GROW<br/>EVERY<br/>DAY</div></div></div></section>
 <section className="trust-strip"><div className="container trust-inner"><span><GraduationCap/> Learning that moves you forward</span><span><ShieldCheck/> Thoughtful and practical resources</span><span><BookOpen/> Ideas for every curious mind</span></div></section>
 <section className="section container"><div className="section-heading"><div><div className="eyebrow">THE LATEST</div><h2>Ideas worth <em>exploring.</em></h2><p>Fresh perspectives and practical knowledge for your learning journey.</p></div><Link className="text-link" to="/blog">View all articles <ArrowUpRight size={17}/></Link></div><div className="article-grid">{articles.slice(0,3).map(a=><ArticleCard key={a.slug} article={a}/>)}</div><AdSlot/></section>
 <section className="category-band"><div className="container"><div className="section-heading"><div><div className="eyebrow">FIND YOUR NEXT TOPIC</div><h2>Explore by <em>category.</em></h2></div><Link className="text-link" to="/categories">All categories <ArrowUpRight size={17}/></Link></div><div className="category-grid">{categories.map((c,i)=><Link className="category-tile" to={`/categories/${encodeURIComponent(c)}`} key={c}><span className="category-number">0{i+1}</span><h3>{c}</h3><span className="category-arrow"><ArrowUpRight/></span></Link>)}</div></div></section>
 <section className="newsletter container"><div className="newsletter-icon"><BookOpen size={25}/></div><div><div className="eyebrow">A LITTLE INSPIRATION</div><h2>Make room for <em>new ideas.</em></h2><p>Browse our latest educational guides and take your next step.</p></div><Link className="btn primary" to="/blog">Start exploring <ArrowRight size={17}/></Link></section></>;
}
function Blog() {
 useSEO("Blog and Articles","Browse all education articles, study skills, scholarship guidance and digital learning resources.","/blog");
 const [cat,setCat]=useState("All");
 const shown=cat==="All"?articles:articles.filter(a=>a.category===cat);
 return <PageIntro eyebrow="THE KNOWLEDGE JOURNAL" title={<>Ideas for your <em>next chapter.</em></>} description="Explore practical guides and thoughtful resources to support your education and personal growth." path="/blog"><div className="filter-row"><button className={cat==="All"?"filter active":"filter"} onClick={()=>setCat("All")}>All articles</button>{categories.map(c=><button key={c} className={cat===c?"filter active":"filter"} onClick={()=>setCat(c)}>{c}</button>)}</div><div className="article-grid">{shown.map(a=><ArticleCard key={a.slug} article={a}/>)}</div>{!shown.length&&<p>No articles in this category yet.</p>}<AdSlot/></PageIntro>;
}
function PageIntro({eyebrow,title,description,path,children}) { useSEO(typeof title==="string"?title:"Explore",description,path); return <main className="container inner-page"><div className="page-heading"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{children}</main>; }
function Categories() {
 useSEO("Categories","Explore education resources by topic.","/categories");
 return <PageIntro eyebrow="EXPLORE THE LIBRARY" title={<>Find a topic. <em>Build a skill.</em></>} description="Choose a subject area and discover guides selected to help you learn with purpose." path="/categories"><div className="category-grid category-grid-page">{categories.map((c,i)=><Link className="category-tile" to={`/categories/${encodeURIComponent(c)}`} key={c}><span className="category-number">0{i+1}</span><h3>{c}</h3><p>{articles.filter(a=>a.category===c).length} articles</p><span className="category-arrow"><ArrowUpRight/></span></Link>)}</div></PageIntro>;
}
function CategoryPage() {
 const {name}=useParams(); const cat=decodeURIComponent(name); const list=articles.filter(a=>a.category.toLowerCase()===cat.toLowerCase());
 useSEO(cat,`Articles and learning resources about ${cat}.`,`/categories/${encodeURIComponent(cat)}`);
 return <main className="container inner-page"><div className="page-heading"><div className="eyebrow">CATEGORY</div><h1>{cat}</h1><p>Explore our guides and resources in this topic.</p></div><div className="article-grid">{list.map(a=><ArticleCard key={a.slug} article={a}/>)}</div>{!list.length&&<p>No articles found. <Link to="/blog">Browse all articles.</Link></p>}</main>;
}
function ArticlePage() {
 const {slug}=useParams(); const a=articles.find(x=>x.slug===slug);
 useSEO(a?.title||"Article",a?.excerpt||"Educational article",`/articles/${slug}`);
 if(!a)return <NotFound/>;
 const body=a.body.split("\n").map((line,i)=>line.startsWith("## ")?<h2 key={i}>{line.slice(3)}</h2>:line.startsWith("- ")?<li key={i}>{line.slice(2)}</li>:/^\d+\./.test(line)?<li key={i}>{line.replace(/^\d+\.\s*/,"")}</li>:line.trim()?<p key={i}>{line}</p>:null);
 return <main className="container article-layout"><article className="article-main"><Link className="back-link" to="/blog">← Back to articles</Link><div className="eyebrow">{a.category}</div><h1>{a.title}</h1><p className="article-excerpt">{a.excerpt}</p><div className="meta article-meta">By {a.author} <i/> {formatDate(a.publishedAt)} <i/> {a.readTime}</div><img className="article-cover" src={a.image} alt={a.title}/><div className="prose">{body}</div><div className="article-end"><span>Keep learning. Keep growing.</span><Link to="/blog">More articles <ArrowRight size={16}/></Link></div></article><aside className="article-aside"><div className="aside-card"><div className="eyebrow">EXPLORE MORE</div><h3>Keep your curiosity moving.</h3><p>Discover more practical guides from Arewa Knowledge Hub.</p><Link className="btn primary" to="/blog">Browse articles</Link></div><AdSlot/></aside></main>;
}
function SearchPage() {
 const [q,setQ]=useState(new URLSearchParams(useLocation().search).get("q")||"");
 const results=useMemo(()=>articles.filter(a=>`${a.title} ${a.excerpt} ${a.category} ${a.body}`.toLowerCase().includes(q.toLowerCase().trim())),[q]);
 useSEO("Search","Search education articles and learning resources.","/search");
 return <PageIntro eyebrow="SEARCH THE HUB" title={<>Find the knowledge <em>you need.</em></>} description="Search article titles, topics and learning guides." path="/search"><div className="search-box"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Try “study skills” or “scholarships”" aria-label="Search articles"/><button onClick={()=>setQ(q.trim())}>Search</button></div><p className="result-count">{q?`${results.length} result${results.length===1?"":"s"} for “${q}”`:"Start typing to search our articles."}</p>{q&&<div className="article-grid">{results.map(a=><ArticleCard key={a.slug} article={a}/>)}</div>}</PageIntro>;
}
function About() {
 return <PageIntro eyebrow="WHO WE ARE" title={<>Learning for a world of <em>possibility.</em></>} description="Arewa Knowledge Hub is an education-focused publication created to make useful knowledge easier to explore and apply." path="/about"><div className="content-panel"><h2>Our purpose</h2><p>We believe education is a lifelong journey. Our aim is to publish clear, practical and accessible resources that help learners strengthen their study habits, approach research thoughtfully, discover opportunities and build digital confidence.</p><h2>What we publish</h2><p>Our topics include study skills, academic research, scholarship preparation and digital learning. We aim to explain ideas in plain English and give readers practical steps they can use.</p><h2>Our editorial approach</h2><p>We value clarity, accuracy and usefulness. Articles are educational in nature and should be checked against relevant official sources when requirements, dates or policies may change. We welcome corrections and suggestions through our contact page.</p><h2>Our vision</h2><p>To encourage curiosity, independent learning and informed decisions—one useful resource at a time.</p></div></PageIntro>;
}
function Contact() {
 const [sent,setSent]=useState(false);
 return <PageIntro eyebrow="GET IN TOUCH" title={<>Questions, ideas or <em>feedback?</em></>} description="We welcome reader feedback, corrections and suggestions for future educational topics." path="/contact"><div className="contact-layout"><div className="content-panel"><h2>Send us a message</h2>{sent?<div className="success"><CheckCircle2/> Thank you. Your email app should open with your message ready to send.</div>:<form onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject=encodeURIComponent(d.get("subject"));const body=encodeURIComponent(`From: ${d.get("name")} (${d.get("email")})\n\n${d.get("message")}`);window.location.href=`mailto:${siteConfig.email}?subject=${subject}&body=${body}`;setSent(true);}}><label>Your name<input name="name" required/></label><label>Email address<input type="email" name="email" required/></label><label>Subject<input name="subject" required/></label><label>Message<textarea name="message" rows="6" required/></label><button className="btn primary" type="submit">Prepare message <ArrowRight size={16}/></button></form>}</div><div className="contact-aside"><div className="eyebrow">CONTACT DETAILS</div><h3>We would love to hear from you.</h3><p>For questions, corrections or general enquiries, email:</p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><p className="muted">Please replace this starter email address in <code>src/config.js</code> before launch.</p></div></div></PageIntro>;
}
const legal = {
 "/privacy-policy": ["Privacy Policy","This Privacy Policy explains how Arewa Knowledge Hub may collect and use information when you visit this website.","Information you provide: If you contact us, we may receive your name, email address and the message you send. We use this information to respond to your enquiry.","Technical information: Hosting providers and security services may process technical data such as IP address, browser type, device information and request logs to operate and protect the website.","Cookies and advertising: This website may use cookies or similar technologies for essential functions, analytics or advertising. If Google AdSense is enabled, Google and its partners may use cookies to serve or measure ads, subject to their own policies and your applicable settings. Add a consent mechanism where legally required before enabling non-essential cookies.","Sharing and retention: We do not sell personal information. Information may be processed by service providers who support the website, or disclosed where required by law. We retain enquiries only as long as reasonably needed.","Your choices: You can manage cookies through your browser and contact us to ask about information you have submitted. Your rights may depend on your location and applicable law.","Updates: We may update this policy when the website or applicable requirements change. Replace this template with a policy that accurately reflects your actual tools, practices and jurisdiction."],
 "/terms": ["Terms of Use","By accessing Arewa Knowledge Hub, you agree to use this website lawfully and responsibly. If you do not agree, please do not use the website.","Educational content: Articles are provided for general educational and informational purposes. They are not a substitute for advice from a qualified professional or an official institution.","Acceptable use: Do not attempt to disrupt the website, access restricted systems, upload malicious material or use content in a way that infringes the rights of others.","Intellectual property: Unless otherwise stated, original website text and branding are owned by or used with permission by Arewa Knowledge Hub. You may share links and brief attributed excerpts, but do not republish substantial content without permission.","External links: Links to third-party websites are provided for convenience. We do not control or guarantee their content, availability or policies.","Changes and availability: We may update content or these terms and may suspend parts of the website when necessary. Continued use after changes means you accept the updated terms.","Contact: Questions about these terms can be sent to the contact address shown on our Contact page."],
 "/disclaimer": ["Disclaimer","The information on Arewa Knowledge Hub is published for general educational purposes. We make reasonable efforts to provide useful and accurate material, but we do not guarantee that every article is complete, current or suitable for every reader.","No professional advice: Content on this website is not legal, financial, medical, immigration or other regulated professional advice. Seek guidance from a suitably qualified professional or the relevant official authority for decisions that require it.","Changing information: Scholarship criteria, school admission rules, examination requirements, deadlines and other institutional information can change. Always confirm details with the official organisation before acting.","External resources: We may link to external resources. A link does not necessarily mean endorsement, and we are not responsible for third-party content or services.","Advertising: If advertising is displayed, the presence of an advertisement does not constitute an endorsement of the advertiser or its products."]}
};
function LegalPage() {
 const {slug}=useParams(); const path="/"+slug; const item=legal[path]||legal["/disclaimer"];
 useSEO(item[0],item[1],path);
 return <main className="container inner-page legal-page"><div className="page-heading"><div className="eyebrow">WEBSITE INFORMATION</div><h1>{item[0]}</h1><p>{item[1]}</p></div><div className="content-panel">{item.slice(2).map((p,i)=>{const [head,...rest]=p.split(": ");return <p key={i}><b>{rest.length?head+":":""}</b> {rest.length?rest.join(": "):p}</p>})}<p><b>Last reviewed:</b> 28 December 2026</p></div></main>;
}
function Sitemap() {
 useSEO("Sitemap","A directory of pages on Arewa Knowledge Hub.","/sitemap");
 const pages=[["Home","/"],["About","/about"],["Contact","/contact"],["Blog","/blog"],["Categories","/categories"],["Search","/search"],["Privacy Policy","/privacy-policy"],["Terms","/terms"],["Disclaimer","/disclaimer"]];
 return <PageIntro eyebrow="SITE DIRECTORY" title={<>Explore the <em>whole hub.</em></>} description="Quick links to the main pages and latest articles." path="/sitemap"><div className="sitemap-list">{pages.map(([t,p])=><Link key={p} to={p}>{t}<ArrowUpRight size={17}/></Link>)}{articles.map(a=><Link key={a.slug} to={articleUrl(a.slug)}>{a.title}<ArrowUpRight size={17}/></Link>)}</div></PageIntro>;
}
function Admin() {
 useSEO("Content management","Manage articles with Pages CMS.","/admin");
 return <PageIntro eyebrow="EDITOR WORKSPACE" title={<>Publish with <em>purpose.</em></>} description="Manage the article library through the connected Git-based content management system." path="/admin"><div className="content-panel admin-panel"><div className="admin-icon"><ShieldCheck size={30}/></div><h2>Pages CMS</h2><p>Arewa Knowledge Hub uses Pages CMS to create, edit and delete articles stored in this project's Git repository. Sign in with an authorised GitHub account to manage content.</p><a className="btn primary" href="https://pagescms.org" target="_blank" rel="noreferrer">Open Pages CMS <ArrowUpRight size={17}/></a><p className="muted">First connect this repository to Pages CMS and grant access only to trusted editors. Changes committed to the production branch trigger a new deployment.</p></div></PageIntro>;
}
function NotFound() {
 useSEO("Page not found","The page you are looking for could not be found.","/404");
 return <main className="container not-found"><div className="error-code">404</div><h1>This page took a <em>different path.</em></h1><p>The page may have moved or the address may be incorrect.</p><Link className="btn primary" to="/">Back to homepage <ArrowRight size={17}/></Link></main>;
}
export default function App() {
 useEffect(()=>{if(siteConfig.adsensePublisherId&&!document.querySelector("#adsense-script")){const s=document.createElement("script");s.id="adsense-script";s.async=true;s.crossOrigin="anonymous";s.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsensePublisherId}`;document.head.appendChild(s);}},[]);
 return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/blog" element={<Blog/>}/><Route path="/articles/:slug" element={<ArticlePage/>}/><Route path="/categories" element={<Categories/>}/><Route path="/categories/:name" element={<CategoryPage/>}/><Route path="/search" element={<SearchPage/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/privacy-policy" element={<LegalPage/>}/><Route path="/terms" element={<LegalPage/>}/><Route path="/disclaimer" element={<LegalPage/>}/><Route path="/sitemap" element={<Sitemap/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></>;
}