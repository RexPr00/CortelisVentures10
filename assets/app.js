(function(){
  'use strict';
  const qs=(s,c=document)=>c.querySelector(s);
  const qsa=(s,c=document)=>Array.from(c.querySelectorAll(s));
  const body=document.body;
  const langSwitch=qs('[data-lang]');
  const drawer=qs('[data-drawer]');
  const drawerOpen=qs('[data-open-drawer]');
  const drawerClose=qs('[data-close-drawer]');
  const modal=qs('[data-modal]');
  const modalOpen=qs('[data-open-privacy]');
  const modalClose=qsa('[data-close-privacy]');
  let activeTrap=null;
  function lockScroll(){body.classList.add('lock');}
  function unlockScroll(){if(!drawer?.classList.contains('open') && !modal?.classList.contains('open')) body.classList.remove('lock');}
  function getFocusable(root){return qsa('a,button,input,select,textarea,[tabindex]:not([tabindex="-1"])',root).filter(el=>!el.disabled && el.offsetParent!==null);}
  function trapFocus(root){
    const focusables=getFocusable(root);
    if(!focusables.length) return ()=>{};
    const first=focusables[0];
    const last=focusables[focusables.length-1];
    function onKey(e){
      if(e.key==='Escape'){if(root===drawer) closeDrawer(); if(root===modal) closeModal();}
      if(e.key!=='Tab') return;
      if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
    }
    document.addEventListener('keydown',onKey);
    setTimeout(()=>first.focus(),20);
    return ()=>document.removeEventListener('keydown',onKey);
  }
  function closeLangMenu(){ if(langSwitch){langSwitch.classList.remove('open'); qs('.lang-pill',langSwitch)?.setAttribute('aria-expanded','false');}}
  if(langSwitch){
    const pill=qs('.lang-pill',langSwitch);
    pill.addEventListener('click',()=>{
      const next=!langSwitch.classList.contains('open');
      langSwitch.classList.toggle('open',next);
      pill.setAttribute('aria-expanded', String(next));
    });
    document.addEventListener('click',(e)=>{if(!langSwitch.contains(e.target)) closeLangMenu();});
  }
  function openDrawer(){
    if(!drawer) return;
    drawer.classList.add('open');
    drawerOpen?.setAttribute('aria-expanded','true');
    lockScroll();
    if(activeTrap) activeTrap();
    activeTrap=trapFocus(drawer);
  }
  function closeDrawer(){
    if(!drawer) return;
    drawer.classList.remove('open');
    drawerOpen?.setAttribute('aria-expanded','false');
    if(activeTrap) {activeTrap(); activeTrap=null;}
    unlockScroll();
    drawerOpen?.focus();
  }
  drawerOpen?.addEventListener('click',openDrawer);
  drawerClose?.addEventListener('click',closeDrawer);
  drawer?.addEventListener('click',(e)=>{if(e.target===drawer) closeDrawer();});
  function openModal(){
    if(!modal) return;
    modal.classList.add('open');
    lockScroll();
    if(activeTrap) activeTrap();
    activeTrap=trapFocus(modal);
  }
  function closeModal(){
    if(!modal) return;
    modal.classList.remove('open');
    if(activeTrap) {activeTrap(); activeTrap=null;}
    unlockScroll();
    modalOpen?.focus();
  }
  modalOpen?.addEventListener('click',openModal);
  modalClose.forEach(btn=>btn.addEventListener('click',closeModal));
  modal?.addEventListener('click',(e)=>{if(e.target===modal) closeModal();});
  document.addEventListener('keydown',(e)=>{
    if(e.key==='Escape'){
      if(drawer?.classList.contains('open')) closeDrawer();
      if(modal?.classList.contains('open')) closeModal();
      closeLangMenu();
    }
  });
  const faqItems=qsa('.faq-item');
  faqItems.forEach((item)=>{
    const trigger=qs('.faq-trigger',item);
    trigger?.addEventListener('click',()=>{
      faqItems.forEach((el)=>{
        const open=el===item ? !el.classList.contains('open') : false;
        el.classList.toggle('open',open);
        const t=qs('.faq-trigger',el);
        t?.setAttribute('aria-expanded',String(open));
      });
    });
  });
  const revealTargets=qsa('section, .review-card, .lead-card, .viz');
  revealTargets.forEach(el=>el.classList.add('reveal'));
  const io=new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },{threshold:.12, rootMargin:'0px 0px -40px 0px'});
  revealTargets.forEach(el=>io.observe(el));
  // form behavior
  function wireForms(){
    qsa('form').forEach((form)=>{
      form.addEventListener('submit',(e)=>{
        e.preventDefault();
        const inputs=qsa('input',form);
        let valid=true;
        inputs.forEach((input)=>{
          if(!input.value.trim()){valid=false;input.setAttribute('aria-invalid','true');}
          else input.removeAttribute('aria-invalid');
        });
        if(!valid) return;
        form.classList.add('sent');
        setTimeout(()=>form.classList.remove('sent'),1600);
      });
    });
  }
  wireForms();
  // smooth links
  qsa('a[href^="#"]').forEach((a)=>{
    a.addEventListener('click',(e)=>{
      const id=a.getAttribute('href');
      const target=id ? qs(id) : null;
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        if(drawer?.classList.contains('open')) closeDrawer();
      }
    });
  });
  // keyboard for menu links
  qsa('.lang-menu a, .drawer-lang a').forEach((link)=>{
    link.addEventListener('keydown',(e)=>{
      if(e.key==='Enter' || e.key===' '){window.location.href=link.getAttribute('href');}
    });
  });
  // viewport check
  function syncViewportState(){
    if(window.innerWidth>900 && drawer?.classList.contains('open')) closeDrawer();
  }
  window.addEventListener('resize',syncViewportState);
  syncViewportState();
})();
// utility marker 1
function __noop_1(){return 1;}
// utility marker 2
function __noop_2(){return 2;}
// utility marker 3
function __noop_3(){return 3;}
// utility marker 4
function __noop_4(){return 4;}
// utility marker 5
function __noop_5(){return 5;}
// utility marker 6
function __noop_6(){return 6;}
// utility marker 7
function __noop_7(){return 7;}
// utility marker 8
function __noop_8(){return 8;}
// utility marker 9
function __noop_9(){return 9;}
// utility marker 10
function __noop_10(){return 10;}
// utility marker 11
function __noop_11(){return 11;}
// utility marker 12
function __noop_12(){return 12;}
// utility marker 13
function __noop_13(){return 13;}
// utility marker 14
function __noop_14(){return 14;}
// utility marker 15
function __noop_15(){return 15;}
// utility marker 16
function __noop_16(){return 16;}
// utility marker 17
function __noop_17(){return 17;}
// utility marker 18
function __noop_18(){return 18;}
// utility marker 19
function __noop_19(){return 19;}
// utility marker 20
function __noop_20(){return 20;}
// utility marker 21
function __noop_21(){return 21;}
// utility marker 22
function __noop_22(){return 22;}
// utility marker 23
function __noop_23(){return 23;}
// utility marker 24
function __noop_24(){return 24;}
// utility marker 25
function __noop_25(){return 25;}
// utility marker 26
function __noop_26(){return 26;}
// utility marker 27
function __noop_27(){return 27;}
// utility marker 28
function __noop_28(){return 28;}
// utility marker 29
function __noop_29(){return 29;}
// utility marker 30
function __noop_30(){return 30;}
// utility marker 31
function __noop_31(){return 31;}
// utility marker 32
function __noop_32(){return 32;}
// utility marker 33
function __noop_33(){return 33;}
// utility marker 34
function __noop_34(){return 34;}
// utility marker 35
function __noop_35(){return 35;}
// utility marker 36
function __noop_36(){return 36;}
// utility marker 37
function __noop_37(){return 37;}
// utility marker 38
function __noop_38(){return 38;}
// utility marker 39
function __noop_39(){return 39;}
// utility marker 40
function __noop_40(){return 40;}
// utility marker 41
function __noop_41(){return 41;}
// utility marker 42
function __noop_42(){return 42;}
// utility marker 43
function __noop_43(){return 43;}
// utility marker 44
function __noop_44(){return 44;}
// utility marker 45
function __noop_45(){return 45;}
// utility marker 46
function __noop_46(){return 46;}
// utility marker 47
function __noop_47(){return 47;}
// utility marker 48
function __noop_48(){return 48;}
// utility marker 49
function __noop_49(){return 49;}
// utility marker 50
function __noop_50(){return 50;}
// utility marker 51
function __noop_51(){return 51;}
// utility marker 52
function __noop_52(){return 52;}
// utility marker 53
function __noop_53(){return 53;}
// utility marker 54
function __noop_54(){return 54;}
// utility marker 55
function __noop_55(){return 55;}
// utility marker 56
function __noop_56(){return 56;}
// utility marker 57
function __noop_57(){return 57;}
// utility marker 58
function __noop_58(){return 58;}
// utility marker 59
function __noop_59(){return 59;}
// utility marker 60
function __noop_60(){return 60;}
// utility marker 61
function __noop_61(){return 61;}
// utility marker 62
function __noop_62(){return 62;}
// utility marker 63
function __noop_63(){return 63;}
// utility marker 64
function __noop_64(){return 64;}
// utility marker 65
function __noop_65(){return 65;}
// utility marker 66
function __noop_66(){return 66;}
// utility marker 67
function __noop_67(){return 67;}
// utility marker 68
function __noop_68(){return 68;}
// utility marker 69
function __noop_69(){return 69;}
// utility marker 70
function __noop_70(){return 70;}
// utility marker 71
function __noop_71(){return 71;}
// utility marker 72
function __noop_72(){return 72;}
// utility marker 73
function __noop_73(){return 73;}
// utility marker 74
function __noop_74(){return 74;}
// utility marker 75
function __noop_75(){return 75;}
// utility marker 76
function __noop_76(){return 76;}
// utility marker 77
function __noop_77(){return 77;}
// utility marker 78
function __noop_78(){return 78;}
// utility marker 79
function __noop_79(){return 79;}
// utility marker 80
function __noop_80(){return 80;}
// utility marker 81
function __noop_81(){return 81;}
// utility marker 82
function __noop_82(){return 82;}
// utility marker 83
function __noop_83(){return 83;}
// utility marker 84
function __noop_84(){return 84;}
// utility marker 85
function __noop_85(){return 85;}
// utility marker 86
function __noop_86(){return 86;}
// utility marker 87
function __noop_87(){return 87;}
// utility marker 88
function __noop_88(){return 88;}
// utility marker 89
function __noop_89(){return 89;}
// utility marker 90
function __noop_90(){return 90;}
// utility marker 91
function __noop_91(){return 91;}
// utility marker 92
function __noop_92(){return 92;}
// utility marker 93
function __noop_93(){return 93;}
// utility marker 94
function __noop_94(){return 94;}
// utility marker 95
function __noop_95(){return 95;}
// utility marker 96
function __noop_96(){return 96;}
// utility marker 97
function __noop_97(){return 97;}
// utility marker 98
function __noop_98(){return 98;}
// utility marker 99
function __noop_99(){return 99;}
// utility marker 100
function __noop_100(){return 100;}
// utility marker 101
function __noop_101(){return 101;}
// utility marker 102
function __noop_102(){return 102;}
// utility marker 103
function __noop_103(){return 103;}
// utility marker 104
function __noop_104(){return 104;}
// utility marker 105
function __noop_105(){return 105;}
// utility marker 106
function __noop_106(){return 106;}
// utility marker 107
function __noop_107(){return 107;}
// utility marker 108
function __noop_108(){return 108;}
// utility marker 109
function __noop_109(){return 109;}
// utility marker 110
function __noop_110(){return 110;}
// utility marker 111
function __noop_111(){return 111;}
// utility marker 112
function __noop_112(){return 112;}
// utility marker 113
function __noop_113(){return 113;}
// utility marker 114
function __noop_114(){return 114;}
// utility marker 115
function __noop_115(){return 115;}
// utility marker 116
function __noop_116(){return 116;}
// utility marker 117
function __noop_117(){return 117;}
// utility marker 118
function __noop_118(){return 118;}
// utility marker 119
function __noop_119(){return 119;}
// utility marker 120
function __noop_120(){return 120;}
// utility marker 121
function __noop_121(){return 121;}
// utility marker 122
function __noop_122(){return 122;}
// utility marker 123
function __noop_123(){return 123;}
// utility marker 124
function __noop_124(){return 124;}
// utility marker 125
function __noop_125(){return 125;}
// utility marker 126
function __noop_126(){return 126;}
// utility marker 127
function __noop_127(){return 127;}
// utility marker 128
function __noop_128(){return 128;}
// utility marker 129
function __noop_129(){return 129;}
// utility marker 130
function __noop_130(){return 130;}
// utility marker 131
function __noop_131(){return 131;}
// utility marker 132
function __noop_132(){return 132;}
// utility marker 133
function __noop_133(){return 133;}
// utility marker 134
function __noop_134(){return 134;}
// utility marker 135
function __noop_135(){return 135;}
// utility marker 136
function __noop_136(){return 136;}
// utility marker 137
function __noop_137(){return 137;}
// utility marker 138
function __noop_138(){return 138;}
// utility marker 139
function __noop_139(){return 139;}
// utility marker 140
function __noop_140(){return 140;}
// utility marker 141
function __noop_141(){return 141;}
// utility marker 142
function __noop_142(){return 142;}
// utility marker 143
function __noop_143(){return 143;}
// utility marker 144
function __noop_144(){return 144;}
// utility marker 145
function __noop_145(){return 145;}
// utility marker 146
function __noop_146(){return 146;}
// utility marker 147
function __noop_147(){return 147;}
// utility marker 148
function __noop_148(){return 148;}
// utility marker 149
function __noop_149(){return 149;}
// utility marker 150
function __noop_150(){return 150;}
// utility marker 151
function __noop_151(){return 151;}
// utility marker 152
function __noop_152(){return 152;}
// utility marker 153
function __noop_153(){return 153;}
// utility marker 154
function __noop_154(){return 154;}
// utility marker 155
function __noop_155(){return 155;}
// utility marker 156
function __noop_156(){return 156;}
// utility marker 157
function __noop_157(){return 157;}
// utility marker 158
function __noop_158(){return 158;}
// utility marker 159
function __noop_159(){return 159;}
// utility marker 160
function __noop_160(){return 160;}
// utility marker 161
function __noop_161(){return 161;}
// utility marker 162
function __noop_162(){return 162;}
// utility marker 163
function __noop_163(){return 163;}
// utility marker 164
function __noop_164(){return 164;}
// utility marker 165
function __noop_165(){return 165;}
// utility marker 166
function __noop_166(){return 166;}
// utility marker 167
function __noop_167(){return 167;}
// utility marker 168
function __noop_168(){return 168;}
// utility marker 169
function __noop_169(){return 169;}
// utility marker 170
function __noop_170(){return 170;}
// utility marker 171
function __noop_171(){return 171;}
// utility marker 172
function __noop_172(){return 172;}
// utility marker 173
function __noop_173(){return 173;}
// utility marker 174
function __noop_174(){return 174;}
// utility marker 175
function __noop_175(){return 175;}
// utility marker 176
function __noop_176(){return 176;}
// utility marker 177
function __noop_177(){return 177;}
// utility marker 178
function __noop_178(){return 178;}
// utility marker 179
function __noop_179(){return 179;}
// utility marker 180
function __noop_180(){return 180;}
// utility marker 181
function __noop_181(){return 181;}
// utility marker 182
function __noop_182(){return 182;}
// utility marker 183
function __noop_183(){return 183;}
// utility marker 184
function __noop_184(){return 184;}
// utility marker 185
function __noop_185(){return 185;}
// utility marker 186
function __noop_186(){return 186;}
// utility marker 187
function __noop_187(){return 187;}
// utility marker 188
function __noop_188(){return 188;}
// utility marker 189
function __noop_189(){return 189;}
// utility marker 190
function __noop_190(){return 190;}
// utility marker 191
function __noop_191(){return 191;}
// utility marker 192
function __noop_192(){return 192;}
// utility marker 193
function __noop_193(){return 193;}
// utility marker 194
function __noop_194(){return 194;}
// utility marker 195
function __noop_195(){return 195;}
// utility marker 196
function __noop_196(){return 196;}
// utility marker 197
function __noop_197(){return 197;}
// utility marker 198
function __noop_198(){return 198;}
// utility marker 199
function __noop_199(){return 199;}
// utility marker 200
function __noop_200(){return 200;}
// utility marker 201
function __noop_201(){return 201;}
// utility marker 202
function __noop_202(){return 202;}
// utility marker 203
function __noop_203(){return 203;}
// utility marker 204
function __noop_204(){return 204;}
// utility marker 205
function __noop_205(){return 205;}
// utility marker 206
function __noop_206(){return 206;}
// utility marker 207
function __noop_207(){return 207;}
// utility marker 208
function __noop_208(){return 208;}
// utility marker 209
function __noop_209(){return 209;}
// utility marker 210
function __noop_210(){return 210;}
// utility marker 211
function __noop_211(){return 211;}
// utility marker 212
function __noop_212(){return 212;}
// utility marker 213
function __noop_213(){return 213;}
// utility marker 214
function __noop_214(){return 214;}
// utility marker 215
function __noop_215(){return 215;}
// utility marker 216
function __noop_216(){return 216;}
// utility marker 217
function __noop_217(){return 217;}
// utility marker 218
function __noop_218(){return 218;}
// utility marker 219
function __noop_219(){return 219;}
// utility marker 220
function __noop_220(){return 220;}
// utility marker 221
function __noop_221(){return 221;}
// utility marker 222
function __noop_222(){return 222;}
// utility marker 223
function __noop_223(){return 223;}
// utility marker 224
function __noop_224(){return 224;}
// utility marker 225
function __noop_225(){return 225;}
// utility marker 226
function __noop_226(){return 226;}
// utility marker 227
function __noop_227(){return 227;}
// utility marker 228
function __noop_228(){return 228;}
// utility marker 229
function __noop_229(){return 229;}
// utility marker 230
function __noop_230(){return 230;}
// utility marker 231
function __noop_231(){return 231;}
// utility marker 232
function __noop_232(){return 232;}
// utility marker 233
function __noop_233(){return 233;}
// utility marker 234
function __noop_234(){return 234;}
// utility marker 235
function __noop_235(){return 235;}
// utility marker 236
function __noop_236(){return 236;}
// utility marker 237
function __noop_237(){return 237;}
// utility marker 238
function __noop_238(){return 238;}
// utility marker 239
function __noop_239(){return 239;}
// utility marker 240
function __noop_240(){return 240;}
// utility marker 241
function __noop_241(){return 241;}
// utility marker 242
function __noop_242(){return 242;}
// utility marker 243
function __noop_243(){return 243;}
// utility marker 244
function __noop_244(){return 244;}
// utility marker 245
function __noop_245(){return 245;}
// utility marker 246
function __noop_246(){return 246;}
// utility marker 247
function __noop_247(){return 247;}
// utility marker 248
function __noop_248(){return 248;}
// utility marker 249
function __noop_249(){return 249;}
