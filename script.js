const menuButton=document.querySelector('.menu-toggle'),navLinks=document.querySelector('.nav-links');const closeNavMenu=()=>{navLinks?.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')};menuButton?.setAttribute('aria-expanded','false');menuButton?.addEventListener('click',()=>{const isOpen=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',isOpen?'true':'false')});navLinks?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNavMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNavMenu()});document.addEventListener('click',e=>{if(navLinks?.classList.contains('open')&&!navLinks.contains(e.target)&&!menuButton?.contains(e.target))closeNavMenu()});document.getElementById('year').textContent=new Date().getFullYear();const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.intro h2,.intro-aside,.services-heading,.service-row,.work-head,.project,.process h2,.process-grid>div,.review-inner,.contact-main,.enquiry-form').forEach(el=>{el.classList.add('reveal');observer.observe(el)});const glow=document.querySelector('.cursor-glow');window.addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}}));
/* EMAILJS SETUP: add your EmailJS public key, service ID and template ID below. Create a template using from_name, reply_to, phone, service and message variables. Until configured, the form opens a pre-filled WhatsApp enquiry instead. */
const EMAILJS_PUBLIC_KEY='YOUR_EMAILJS_PUBLIC_KEY',EMAILJS_SERVICE_ID='YOUR_EMAILJS_SERVICE_ID',EMAILJS_TEMPLATE_ID='YOUR_EMAILJS_TEMPLATE_ID';const form=document.getElementById('enquiry-form'),status=document.getElementById('form-status');if(window.emailjs&&EMAILJS_PUBLIC_KEY!=='YOUR_EMAILJS_PUBLIC_KEY')emailjs.init({publicKey:EMAILJS_PUBLIC_KEY});form?.addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());const configured=EMAILJS_PUBLIC_KEY!=='YOUR_EMAILJS_PUBLIC_KEY'&&EMAILJS_SERVICE_ID!=='YOUR_EMAILJS_SERVICE_ID'&&EMAILJS_TEMPLATE_ID!=='YOUR_EMAILJS_TEMPLATE_ID';if(configured){const button=form.querySelector('button');button.disabled=true;button.textContent='SENDING…';try{await emailjs.send(EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID,data);status.textContent='Thanks! Your enquiry has been sent. We’ll get back to you soon.';form.reset()}catch(err){status.textContent='Could not send right now. Please contact us on WhatsApp or email.'}finally{button.disabled=false;button.innerHTML='SEND ENQUIRY <span>↗</span>'}}else{const msg='Hello Toros Digital! I would like to enquire about a project.%0A%0AName: '+encodeURIComponent(data.from_name)+'%0AEmail: '+encodeURIComponent(data.reply_to)+'%0APhone: '+encodeURIComponent(data.phone||'Not provided')+'%0AService: '+encodeURIComponent(data.service)+'%0ADetails: '+encodeURIComponent(data.message);status.textContent='Email form is not configured yet. Opening WhatsApp with your enquiry…';window.open('https://wa.me/918921561351?text='+msg,'_blank','noopener')}});

/* INTERACTIVE SERVICE DETAILS */
const serviceContent={
 website:{
  kicker:"01 / DIGITAL FOUNDATIONS",
  title:"Website <em>Development</em>",
  intro:"A clear, professional website gives customers a place to understand your business, explore what you offer and take the next step. We shape the build around your goals, audience and budget.",
  items:["Business and company websites","Landing pages for products, services and campaigns","Portfolio and personal-brand websites","E-commerce stores with product, cart and enquiry/checkout flows","Website redesigns and mobile-responsiveness improvements","Contact forms, WhatsApp links and essential on-page SEO","Content updates, maintenance and improvement work"],
  approach:"We start with your requirements and content, plan the page structure, create the visual direction, build for mobile and desktop, then review and refine before launch.",
  note:"Features, platform, hosting, domain, integrations and ongoing maintenance are scoped separately in the quotation. E-commerce payment and delivery integrations depend on the selected provider."
 },
 video:{
  kicker:"02 / CONTENT IN MOTION",
  title:"AI Video <em>Reels</em>",
  intro:"Short-form video can help explain an offer quickly and give your social channels a more engaging rhythm. We create promotional video concepts shaped around your product, service and audience.",
  items:["Promotional reels for products and services","AI-assisted visual scenes and video concepts","Product and offer highlight videos","Short brand-story and awareness videos","Social-first edits in vertical formats","Captions, on-screen text and calls to action","Basic edit variations for agreed platforms"],
  approach:"We agree on the message and style first, prepare a concept or script, create the visuals, edit the sequence and share a review version before final delivery.",
  note:"The final look depends on the brief and available product or brand assets. AI-generated scenes are creative representations and should not be mistaken for real product demonstrations."
 },
 creative:{
  kicker:"03 / VISUAL IDENTITY",
  title:"Posters & <em>Creatives</em>",
  intro:"Consistent, well-designed visuals help your business look recognisable across social platforms and promotions. We create branded artwork for the message and format you need.",
  items:["Promotional posters and offer announcements","Product and service highlight creatives","Instagram and Facebook post designs","Story and vertical promotional formats","Carousel designs to explain multiple features","Event, launch and seasonal campaign artwork","Reusable visual templates for consistent posting"],
  approach:"We align on the message, audience, brand colours and required formats, then develop the design and refine it through the agreed review rounds.",
  note:"Please provide your logo, accurate product details, offer terms and any required brand assets. Printing, copywriting and large batches can be scoped separately."
 },
 ads:{
  kicker:"04 / PAID REACH",
  title:"Meta <em>Advertising</em>",
  intro:"Facebook and Instagram ads can help put a business, product or offer in front of a defined audience. We can help plan and set up campaigns with clear objectives and an agreed scope.",
  items:["Campaign objective and brief planning","Facebook and Instagram campaign setup","Audience and location targeting configuration","Ad copy and creative coordination","Campaign launch checks and monitoring","Basic performance summaries and next-step suggestions"],
  approach:"We discuss your goal, audience, offer and budget first. Any campaign work is agreed in writing, with account access and responsibilities clarified before launch.",
  note:"Advertising spend is paid by the client directly to Meta and is separate from our service fee unless a written quotation says otherwise. Results depend on many factors and are never guaranteed."
 }
};
const serviceModal=document.getElementById('service-modal');
if(serviceModal){
 const modalPanel=serviceModal.querySelector('.service-modal-panel');
 const closeButtons=serviceModal.querySelectorAll('[data-modal-close]');
 const titleEl=document.getElementById('service-modal-title');
 const introEl=document.getElementById('service-modal-intro');
 const listEl=document.getElementById('service-modal-list');
 let lastServiceTrigger=null;
 const closeServiceModal=()=>{
  serviceModal.classList.remove('is-open');
  serviceModal.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
  if(lastServiceTrigger)lastServiceTrigger.focus();
 };
 document.querySelectorAll('.service-card[data-service]').forEach(card=>{
  card.addEventListener('click',()=>{
   const data=serviceContent[card.dataset.service];
   if(!data)return;
   lastServiceTrigger=card;
   document.getElementById('service-modal-kicker').textContent=data.kicker;
   titleEl.innerHTML=data.title;
   introEl.textContent=data.intro;
   listEl.replaceChildren(...data.items.map(item=>{const li=document.createElement('li');li.textContent=item;return li;}));
   document.getElementById('service-modal-approach').textContent=data.approach;
   document.getElementById('service-modal-note').textContent=data.note;
   serviceModal.classList.add('is-open');
   serviceModal.setAttribute('aria-hidden','false');
   document.body.classList.add('modal-open');
   modalPanel.scrollTop=0;
   serviceModal.querySelector('.service-modal-close').focus();
  });
 });
 closeButtons.forEach(button=>button.addEventListener('click',closeServiceModal));
 document.addEventListener('keydown',event=>{
  if(!serviceModal.classList.contains('is-open'))return;
  if(event.key==='Escape'){event.preventDefault();closeServiceModal();}
  if(event.key==='Tab'){
   const focusable=[...modalPanel.querySelectorAll('button,a[href]')].filter(el=>!el.disabled);
   if(!focusable.length)return;
   const first=focusable[0],last=focusable[focusable.length-1];
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
 });
 document.getElementById('service-modal-cta')?.addEventListener('click',()=>closeServiceModal());
}
