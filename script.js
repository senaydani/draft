'use strict';
// One String, Many Voices — offline-ready interactive exhibition.
// All details here are editorially editable. No network calls or analytics.
document.documentElement.classList.add('js');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// Reveal only when visible; keep content visible without JavaScript.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduced) {
  const appear = new IntersectionObserver((items) => {
    for (const item of items) if (item.isIntersecting) { item.target.classList.add('visible'); appear.unobserve(item.target); }
  }, {threshold: .06, rootMargin:'0px 0px -25px 0px'});
  $$('.reveal').forEach(el => appear.observe(el));
} else $$('.reveal').forEach(el => el.classList.add('visible'));

// Scroll progress, active navigation.
const progressFill = $('#progress-fill');
let ticking = false;
function updateProgress(){
  const scrollable = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  progressFill.style.width = Math.min(100, Math.max(0, scrollY / scrollable * 100)) + '%';
  ticking = false;
}
window.addEventListener('scroll', () => {if (!ticking){requestAnimationFrame(updateProgress);ticking=true;}},{passive:true});
window.addEventListener('resize',updateProgress);
updateProgress();
if('IntersectionObserver' in window){
 const navWatch=new IntersectionObserver(entries=>{
  entries.filter(e=>e.isIntersecting).forEach(entry=>{
   const id=entry.target.id;
   $$('.desktop-nav a').forEach(a=>{
    const map={object:'object',anatomy:'object',places:'places',people:'people',performance:'people',meaning:'meaning',power:'meaning',archives:'sources',museum:'object',sources:'sources'};
    a.classList.toggle('active',a.getAttribute('href')==='#'+(map[id]||id));
   });
  });
 },{rootMargin:'-20% 0px -65% 0px'});
 $$('.chapter,.sources-section').forEach(el=>navWatch.observe(el));
}

// Mobile menu.
const menuButton=$('#menu-button'), mobileLinks=$('#mobile-links');
function setMenu(open){menuButton.setAttribute('aria-expanded', String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');mobileLinks.hidden=!open;}
menuButton.addEventListener('click',()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true'));
$$('.mobile-links a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
window.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

// Catalog record vs interpretation tab.
const catalogContent={
 label:{label:'CANTOR\'S PUBLISHED INFORMATION',text:'<p><strong>2012.226.a</strong> — “Musical instrument (Masinko)”<br><strong>2012.226.b</strong> — “Bow”<br>Both: Ethiopia; 1880–1980; maker unknown.</p><p class="small">The visible record does not explicitly call the bow a weapon. The concern here is the generic label\'s omission of its musical role.</p>'},
 interpret:{label:'RELATIONSHIP AND CULTURAL CONTEXT',text:'<p><strong>Masinqo + dägan</strong> — a bowed fiddle and the curved bow that makes its string sound. Studying them together connects construction to performance, rather than presenting each as a disconnected artifact.</p><p class="small">This is a scholarly interpretation drawing on Teffera and Kawase; it does not establish who originally played Cantor\'s specific instrument.</p>'}
};
$$('[data-catalog]').forEach(btn=>btn.addEventListener('click',()=>{
 const next=catalogContent[btn.dataset.catalog];
 $$('[data-catalog]').forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
 $('#catalog-panel').setAttribute('aria-labelledby',btn.id);
 $('#catalog-panel').innerHTML='<p class="mini-kicker">'+next.label+'</p>'+next.text;
}));

// Anatomy cards. The object diagram is a schematic, not accession-specific reconstruction.
const parts={
 bow:{title:'Dägan — the bow',body:'A curved wooden bow strung with animal hair. Drawing it across the instrument\'s single string makes the string vibrate. It is necessary to understand the pictured object as a sounding instrument.'},
 string:{title:'The single string',body:'Masinqo strings have traditionally been made from bundled horsehair. The player changes the vibrating length with the fingers while drawing the bow across the string.'},
 resonator:{title:'The resonating body',body:'A diamond-shaped wooden frame, commonly covered with stretched animal skin, helps project the vibration of the string. Different communities and makers use variations in materials and technique.'},
 peg:{title:'Mäqaña — the tuning peg',body:'A transverse wooden peg adjusts the tension of the string. Performers tune to suit the piece, musical mode, and often the singer\'s range.'},
 bridge:{title:'Bərkuma — the bridge',body:'A bridge supports the string above the resonator and helps transfer vibration into the skin-covered soundbox. Its appearance varies among individual examples.'}
};
$$('[data-part]').forEach(btn=>btn.addEventListener('click',()=>{
 $$('[data-part]').forEach(b=>b.classList.toggle('active',b===btn));
 $('#part-heading').textContent=parts[btn.dataset.part].title;
 $('#part-body').textContent=parts[btn.dataset.part].body;
}));

// Geography of evidence: data points are not a provenance journey.
const places={
 gura:{kicker:'01 / 03 · ARCHIVAL RECORDING',name:'Gura Valley',location:'Eritrea',body:'Smithsonian Folkways preserves a masonquo performance credited to a player from the Gura Valley. It gives the story an Eritrean audio reference without claiming the Cantor object was made or played there.',url:'https://folkways.si.edu/masonquo-player-from-gura-valley-eritrea/masonquo-solo-eritrea/islamica-world/music/track/smithsonian'},
 gondar:{kicker:'02 / 03 · ETHNOGRAPHIC FIELDWORK',name:'Gondar',location:'Northern Ethiopia',body:'Itsushi Kawase studied performer communities in and around Gondar, documenting performance settings, audience interaction, and the Enzata self-designation. The findings describe those communities, not all masinqo traditions.',url:'https://doi.org/10.15021/00006114'},
 addis:{kicker:'03 / 03 · RECORDING & URBAN PERFORMANCE',name:'Addis Ababa',location:'Ethiopia',body:'The 1972 recordings issued as Ethiopia: Three Chordophone Traditions were made in Addis Ababa. Scholarship also discusses Azmari clubs and changing professional settings in the capital.',url:'https://folkways.si.edu/folk-music-of-ethiopia/islamica-world/album/smithsonian'}
};
$$('[data-place]').forEach(btn=>btn.addEventListener('click',()=>{
 const p=places[btn.dataset.place];
 $$('[data-place]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
 $('.map-description .mini-kicker').textContent=p.kicker;
 $('#place-name').textContent=p.name;
 $('#place-location').textContent=p.location;
 $('#place-description').textContent=p.body;
 $('#place-link').href=p.url;
}));
$$('[data-place]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.classList.contains('active'))));

// Performance venues / contexts; source framing localized to studied Gondar traditions.
const scenes={
 wedding:{kicker:'PERFORMANCE CONTEXT 01',title:'A wedding gathers more than the couple.',body:'In Kawase\'s Gondar fieldwork, musicians participate in multi-day wedding celebrations. Performances accompany movement, public festivities, dancing, and the gathering of relatives, neighbors, and guests.',question:'Who makes the event musical: the instrumentalist, or everyone who responds?',symbol:'✳',short:'CELEBRATION · DANCE · RESPONSE'},
 house:{kicker:'PERFORMANCE CONTEXT 02',title:'Songs respond to a changing room.',body:'At drinking houses and Azmari venues, performers may address listeners directly, improvise praise, comment on the occasion, and receive money. The mood and the people present shape what is performed.',question:'What changes when the performer sings to you by name?',symbol:'♫',short:'PRAISE · HUMOR · PAYMENT'},
 ritual:{kicker:'PERFORMANCE CONTEXT 03',title:'A melody also belongs to ceremony.',body:'Kawase documents occasions connected with Ethiopian Orthodox celebrations and zar spirit-possession rituals. Their social and religious functions are distinct; the same performer may appear in different settings.',question:'Can the same instrument take on different meanings across contexts?',symbol:'✺',short:'CEREMONY · COMMUNITY · RITUAL'},
 work:{kicker:'PERFORMANCE CONTEXT 04',title:'Music can accompany collective labor.',body:'Kawase describes musical performance during agricultural activity and communal work. Music, movement, and improvised words shape the experience of working together.',question:'When does a work song become a form of social communication?',symbol:'≋',short:'LABOR · RHYTHM · COMMUNITY'}
};
$$('[data-scene]').forEach(btn=>btn.addEventListener('click',()=>{
 const s=scenes[btn.dataset.scene];
 $$('[data-scene]').forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});
 $('#scene-panel').setAttribute('aria-labelledby',btn.id);
 $('#scene-kicker').textContent=s.kicker;$('#scene-title').textContent=s.title;$('#scene-description').textContent=s.body;$('#scene-question').textContent=s.question;
 $('.scene-art-symbol').textContent=s.symbol;$('.scene-art-caption').textContent=s.short;
 $('.scene-art').className='scene-art scene-'+btn.dataset.scene;
}));

// Wax-and-gold activity.
const waxSubmit=$('#reveal-wax'), waxAnswer=$('#wax-answer'), waxReset=$('#wax-reset');
$$('input[name="wax"]').forEach(input=>input.addEventListener('change',()=>waxSubmit.disabled=false));
waxSubmit.addEventListener('click',()=>{
 const selected=$('input[name="wax"]:checked');if(!selected)return;
 $('#wax-result-label').textContent=selected.value==='reputation'?'YES — THE HIDDEN READING':'THE HIDDEN READING';
 waxAnswer.hidden=false;
 waxSubmit.disabled=true;
 waxAnswer.scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
});
waxReset.addEventListener('click',()=>{
 $$('input[name="wax"]').forEach(input=>input.checked=false);
 waxSubmit.disabled=true; waxAnswer.hidden=true;
 $('#wax-choices').scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
});

// Swipe comparison. CSS variable determines curtain position, with a native range input.
const compareInput=$('#compare-range');
compareInput.addEventListener('input',()=>{$('#compare-stage').style.setProperty('--split',compareInput.value+'%')});
