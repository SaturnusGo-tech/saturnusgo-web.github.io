"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[13989],{13989:function(e,t,i){let a,r;i.d(t,{G8:function(){return nK},LZ:function(){return nB},iJ:function(){return nG},Rl:function(){return nq},UU:function(){return nQ},DD:function(){return nY},Dc:function(){return nj},IJ:function(){return nZ},_p:function(){return nz}});var s,n,o,l,d,u,h,c,m,p,E,v,b,g,A,f,_,T,I,y,w,S,k,L,M,R,D,C,O,N,U,P,x,V,H,W,F,$,B,K,G,q,Y,Q,j,Z,z,X,J,ee,et,ei,ea,er,es,en,eo,el,ed,eu,eh,ec,em,ep,eE,ev,eb,eg,eA,ef,e_,eT,eI,ey,ew,eS,ek,eL,eM,eR,eD,eC,eO,eN,eU,eP,ex,eV,eH,eW,eF,e$,eB,eK,eG,eq,eY,eQ,ej,eZ,ez,eX,eJ,e0,e1,e2,e5,e3,e4,e7,e8,e9,e6,te,tt,ti,ta,tr,ts,tn,to,tl,td,tu,th,tc,tm,tp,tE,tv,tb,tg,tA,tf,t_,tT,tI,ty,tw,tS,tk,tL,tM,tR,tD,tC,tO,tN,tU,tP,tx,tV,tH,tW,tF,t$=i(98540);let tB=new Set(["style","children","ref","key","suppressContentEditableWarning","suppressHydrationWarning","dangerouslySetInnerHTML"]),tK={className:"class",htmlFor:"for"};function tG(e){return e.toLowerCase()}function tq(e){return"boolean"==typeof e?e?"":void 0:"function"==typeof e?void 0:"object"!=typeof e||null===e?e:void 0}function tY({react:e,tagName:t,elementClass:i,events:a,displayName:r,defaultProps:s,toAttributeName:n=tG,toAttributeValue:o=tq}){let l=Number.parseInt(e.version)>=19,d=e.forwardRef((r,d)=>{let u=e.useRef(null),h=e.useRef(new Map),c={},m={},p={},E={};for(let[e,t]of Object.entries(r)){if(tB.has(e)){p[e]=t;continue}let a=n(tK[e]??e);if(i.prototype&&e in i.prototype&&!(e in(globalThis.HTMLElement?.prototype??{}))&&!i.observedAttributes?.some(e=>e===a)){E[e]=t;continue}if(e.startsWith("on")){c[e]=t;continue}let r=o(t);a&&null!=r&&(m[a]=String(r),l||(p[a]=r)),a&&l&&(r!==tq(t)?p[a]=r:p[a]=t)}if("undefined"!=typeof window){for(let t in c){let i=c[t],r=t.endsWith("Capture"),s=(a?.[t]??t.slice(2).toLowerCase()).slice(0,r?-7:void 0);e.useLayoutEffect(()=>{let e=u?.current;if(e&&"function"==typeof i)return e.addEventListener(s,i,r),()=>{e.removeEventListener(s,i,r)}},[u?.current,i])}e.useLayoutEffect(()=>{if(null===u.current)return;let e=new Map;for(let t in E)tQ(u.current,t,E[t]),h.current.delete(t),e.set(t,E[t]);for(let[e,t]of h.current)tQ(u.current,e,void 0);h.current=e})}if("undefined"==typeof window&&i?.getTemplateHTML&&i?.shadowRootOptions){let{mode:t,delegatesFocus:a}=i.shadowRootOptions,s=e.createElement("template",{shadowrootmode:t,shadowrootdelegatesfocus:a,dangerouslySetInnerHTML:{__html:i.getTemplateHTML(m,r)},key:"ce-la-react-ssr-template-shadow-root"});p.children=[s,p.children]}return e.createElement(t,{...s,...p,ref:e.useCallback(e=>{u.current=e,"function"==typeof d?d(e):null!==d&&(d.current=e)},[d])},p.children)});return d.displayName=r??i.name,d}function tQ(e,t,i){e[t]=i,null==i&&t in(globalThis.HTMLElement?.prototype??{})&&e.removeAttribute(t)}let tj={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_LOOP_REQUEST:"medialooprequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},tZ={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},tz={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HAS_SEEKED:"mediaHasSeeked",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_LOOP:"mediaLoop",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_LANG:"mediaLang",MEDIA_WIDTH:"mediaWidth"},tX=Object.entries(tz),tJ=tX.reduce((e,[t,i])=>(e[t]=i.toLowerCase(),e),{}),t0=tX.reduce((e,[t,i])=>(e[t]=i.toLowerCase(),e),{USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"});Object.entries(t0).reduce((e,[t,i])=>{let a=tJ[t];return a&&(e[i]=a),e},{userinactivechange:"userinactive"});let t1=Object.entries(tJ).reduce((e,[t,i])=>{let a=t0[t];return a&&(e[i]=a),e},{userinactive:"userinactivechange"}),t2={SUBTITLES:"subtitles",CAPTIONS:"captions",CHAPTERS:"chapters",METADATA:"metadata"},t5={DISABLED:"disabled",SHOWING:"showing"},t3={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},t4={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},t7={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"},t8={FULLSCREEN:"fullscreen"};function t9(e){if(e){let{id:t,width:i,height:a}=e;return[t,i,a].filter(e=>null!=e).join(":")}}function t6(e){if(e){let{id:t,kind:i,language:a,label:r}=e;return[t,i,a,r].filter(e=>null!=e).join(":")}}function ie(e){return"number"==typeof e&&!Number.isNaN(e)&&Number.isFinite(e)}let it=e=>new Promise(t=>setTimeout(t,e)),ii={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function ia(e){return String(e).replace(/[&<>"']/g,e=>ii[e])}let ir={en:{"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute",Loop:"Loop","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute","chapter: {chapterName}":"chapter: {chapterName}",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it.",hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",second:"second",seconds:"seconds","{time} remaining":"{time} remaining","{currentTime} of {totalTime}":"{currentTime} of {totalTime}","video not loaded, unknown time.":"video not loaded, unknown time."}},is=(null==(s=globalThis.navigator)?void 0:s.language)||"en",io=e=>{is=e},il=e=>{var t,i,a;let[r]=is.split("-");return(null==(t=ir[is])?void 0:t[e])||(null==(i=ir[r])?void 0:i[e])||(null==(a=ir.en)?void 0:a[e])||e},id=()=>{let[e]=is.split("-");return ir[is]?is:ir[e]?e:"en"},iu=(e,t={})=>il(e).replace(/\{(\w+)\}/g,(e,i)=>i in t?String(t[i]):`{${i}}`),ih=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],ic=(e,t)=>{let i=1===e?iu(ih[t].singular):iu(ih[t].plural);return`${e} ${i}`},im=e=>{if(!ie(e))return"";let t=Math.abs(e),i=t!==e,a=[Math.floor(t/3600),Math.floor(t/60%60),Math.floor(t%60)].map((e,t)=>e&&ic(e,t)).filter(e=>e).join(", ")||ic(0,2);return i?iu("{time} remaining",{time:a}):a};function ip(e,t){let i=!1;e<0&&(i=!0,e=0-e);let a=Math.floor((e=e<0?0:e)%60),r=Math.floor(e/60%60),s=Math.floor(e/3600);return(isNaN(e)||e===1/0)&&(s=r=a="0"),r=(((s=s>0||Math.floor(t/3600)>0?s+":":"")||Math.floor(t/60%60)>=10)&&r<10?"0"+r:r)+":",(i?"-":"")+s+r+(a=a<10?"0"+a:a)}Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});class iE{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}}class iv extends iE{}class ib extends iv{constructor(){super(...arguments),this.role=null}}class ig{observe(){}unobserve(){}disconnect(){}}let iA={createElement:function(){return new i_.HTMLElement},createElementNS:function(){return new i_.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent:e=>!1},i_={ResizeObserver:ig,document:iA,Node:iv,Element:ib,HTMLElement:class extends ib{constructor(){super(...arguments),this.innerHTML=""}get content(){return new i_.DocumentFragment}},DocumentFragment:class extends iE{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem:e=>null,setItem(e,t){},removeItem(e){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia:e=>({matches:!1,media:e}),DOMParser:class{parseFromString(e,t){return{body:{textContent:e}}}}},iT="global"in globalThis&&(null==globalThis?void 0:globalThis.global)===globalThis||"undefined"==typeof window||void 0===window.customElements,iI=Object.keys(i_).every(e=>e in globalThis),iy=iT&&!iI?i_:globalThis,iw=iT&&!iI?iA:globalThis.document,iS=new WeakMap,ik=e=>{let t=iS.get(e);return t||iS.set(e,t=new Set),t},iL=new iy.ResizeObserver(e=>{for(let t of e)for(let e of ik(t.target))e(t)});function iM(e,t){ik(e).add(t),iL.observe(e)}function iR(e,t){let i=ik(e);i.delete(t),i.size||iL.unobserve(e)}function iD(e){let t={};for(let i of e)t[i.name]=i.value;return t}let iC=(e,t,i=".value")=>{let a=e.querySelector(i);a&&(a.textContent=t)},iO=(e,t)=>{let i=`slot[name="${t}"]`,a=e.shadowRoot.querySelector(i);return a?a.children:[]},iN=(e,t)=>iO(e,t)[0],iU=(e,t)=>!!e&&!!t&&(null!=e&&!!e.contains(t)||iU(e,t.getRootNode().host)),iP=(e,t)=>e?e.closest(t)||iP(e.getRootNode().host,t):null;function ix(e,{depth:t=3,checkOpacity:i=!0,checkVisibilityCSS:a=!0}={}){if(e.checkVisibility)return e.checkVisibility({checkOpacity:i,checkVisibilityCSS:a});let r=e;for(;r&&t>0;){let e=getComputedStyle(r);if(i&&"0"===e.opacity||a&&"hidden"===e.visibility||"none"===e.display)return!1;r=r.parentElement,t--}return!0}function iV(e,t){return function(e,t){var i,a;let r;for(r of null!=(i=e.querySelectorAll("style:not([media])"))?i:[]){let e;try{e=null==(a=r.sheet)?void 0:a.cssRules}catch{continue}for(let i of null!=e?e:[])if(t(i.selectorText))return i}}(e,e=>e===t)||iH(e,t)}function iH(e,t){var i,a;let r=null!=(i=e.querySelectorAll("style:not([media])"))?i:[],s=null==r?void 0:r[r.length-1];if(!(null==s?void 0:s.sheet))return console.warn("Media Chrome: No style sheet found on style tag of",e),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}};let n=null==s?void 0:s.sheet.insertRule(`${t}{}`,s.sheet.cssRules.length);return null==(a=s.sheet.cssRules)?void 0:a[n]}function iW(e,t,i=Number.NaN){let a=e.getAttribute(t);return null!=a?+a:i}function iF(e,t,i){let a=+i;if(null==i||Number.isNaN(a)){e.hasAttribute(t)&&e.removeAttribute(t);return}iW(e,t,void 0)!==a&&e.setAttribute(t,`${a}`)}function i$(e,t){return e.hasAttribute(t)}function iB(e,t,i){if(null==i){e.hasAttribute(t)&&e.removeAttribute(t);return}i$(e,t)!=i&&e.toggleAttribute(t,i)}function iK(e,t,i=null){var a;return null!=(a=e.getAttribute(t))?a:i}function iG(e,t,i){if(null==i){e.hasAttribute(t)&&e.removeAttribute(t);return}let a=`${i}`;iK(e,t,void 0)!==a&&e.setAttribute(t,a)}var iq=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},iY=(e,t,i)=>(iq(e,t,"read from private field"),i?i.call(e):t.get(e)),iQ=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},ij=(e,t,i,a)=>(iq(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class iZ extends iy.HTMLElement{constructor(){if(super(),iQ(this,n,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tZ.MEDIA_CONTROLLER,tJ.MEDIA_PAUSED]}attributeChangedCallback(e,t,i){var a,r,s,o,l;e===tZ.MEDIA_CONTROLLER&&(t&&(null==(r=null==(a=iY(this,n))?void 0:a.unassociateElement)||r.call(a,this),ij(this,n,null)),i&&this.isConnected&&(ij(this,n,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(l=null==(o=iY(this,n))?void 0:o.associateElement)||l.call(o,this)))}connectedCallback(){var e,t;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),ij(this,n,function(e){var t;let i=e.getAttribute(tZ.MEDIA_CONTROLLER);return i?null==(t=e.getRootNode())?void 0:t.getElementById(i):iP(e,"media-controller")}(this)),this.getAttribute(tZ.MEDIA_CONTROLLER)&&(null==(t=null==(e=iY(this,n))?void 0:e.associateElement)||t.call(e,this)),iY(this,n)&&(iY(this,n).addEventListener("pointerdown",this),iY(this,n).addEventListener("click",this),iY(this,n).hasAttribute("tabindex")||(iY(this,n).tabIndex=0))}disconnectedCallback(){var e,t,i,a;this.getAttribute(tZ.MEDIA_CONTROLLER)&&(null==(t=null==(e=iY(this,n))?void 0:e.unassociateElement)||t.call(e,this)),null==(i=iY(this,n))||i.removeEventListener("pointerdown",this),null==(a=iY(this,n))||a.removeEventListener("click",this),ij(this,n,null)}handleEvent(e){var t;let i=null==(t=e.composedPath())?void 0:t[0];if(["video","media-controller"].includes(null==i?void 0:i.localName)){if("pointerdown"===e.type)this._pointerType=e.pointerType;else if("click"===e.type){let{clientX:t,clientY:i}=e,{left:a,top:r,width:s,height:n}=this.getBoundingClientRect(),o=t-a,l=i-r;if(o<0||l<0||o>s||l>n||0===s&&0===n)return;let d=this._pointerType||"mouse";if(this._pointerType=void 0,d===t3.TOUCH){this.handleTap(e);return}if(d===t3.MOUSE||d===t3.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return i$(this,tJ.MEDIA_PAUSED)}set mediaPaused(e){iB(this,tJ.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){let t=this.mediaPaused?tj.MEDIA_PLAY_REQUEST:tj.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new iy.CustomEvent(t,{composed:!0,bubbles:!0}))}}n=new WeakMap,iZ.shadowRootOptions={mode:"open"},iZ.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `},iy.customElements.get("media-gesture-receiver")||iy.customElements.define("media-gesture-receiver",iZ);var iz=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},iX=(e,t,i)=>(iz(e,t,"read from private field"),i?i.call(e):t.get(e)),iJ=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},i0=(e,t,i,a)=>(iz(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),i1=(e,t,i)=>(iz(e,t,"access private method"),i);let i2={AUDIO:"audio",AUTOHIDE:"autohide",BREAKPOINTS:"breakpoints",GESTURES_DISABLED:"gesturesdisabled",KEYBOARD_CONTROL:"keyboardcontrol",NO_AUTOHIDE:"noautohide",USER_INACTIVE:"userinactive",AUTOHIDE_OVER_CONTROLS:"autohideovercontrols"},i5=Object.values(tJ);function i3(e,t){var i;if(!e.isConnected)return;let a=Object.fromEntries((null!=(i=e.getAttribute(i2.BREAKPOINTS))?i:"sm:384 md:576 lg:768 xl:960").split(/\s+/).map(e=>e.split(":"))),r=Object.keys(a).filter(e=>t>=parseInt(a[e])),s=!1;if(Object.keys(a).forEach(t=>{if(r.includes(t)){e.hasAttribute(`breakpoint${t}`)||(e.setAttribute(`breakpoint${t}`,""),s=!0);return}e.hasAttribute(`breakpoint${t}`)&&(e.removeAttribute(`breakpoint${t}`),s=!0)}),s){let t=new CustomEvent(t0.BREAKPOINTS_CHANGE,{detail:r});e.dispatchEvent(t)}e.breakpointsComputed||(e.breakpointsComputed=!0,e.dispatchEvent(new CustomEvent(t0.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}class i4 extends iy.HTMLElement{constructor(){if(super(),iJ(this,E),iJ(this,b),iJ(this,A),iJ(this,_),iJ(this,I),iJ(this,o,void 0),iJ(this,l,0),iJ(this,d,null),iJ(this,u,null),iJ(this,h,void 0),this.breakpointsComputed=!1,iJ(this,c,e=>{let t=this.media;for(let i of e)if("childList"===i.type){for(let e of i.removedNodes){if("media"!=e.slot||i.target!=this)continue;let a=i.previousSibling&&i.previousSibling.previousElementSibling;if(a&&t){let t="media"!==a.slot;for(;null!==(a=a.previousSibling);)"media"==a.slot&&(t=!1);t&&this.mediaUnsetCallback(e)}else this.mediaUnsetCallback(e)}if(t)for(let e of i.addedNodes)e===t&&this.handleMediaUpdated(t)}}),iJ(this,m,!1),iJ(this,p,e=>{iX(this,m)||(setTimeout(()=>{i3(e.target,e.contentRect.width),i0(this,m,!1)},0),i0(this,m,!0))}),iJ(this,w,void 0),iJ(this,S,()=>{if(!iX(this,w).assignedElements({flatten:!0}).length){iX(this,d)&&this.mediaUnsetCallback(iX(this,d));return}this.handleMediaUpdated(this.media)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}i0(this,o,new MutationObserver(iX(this,c)))}static get observedAttributes(){return[i2.AUTOHIDE,i2.GESTURES_DISABLED].concat(i5).filter(e=>![tJ.MEDIA_RENDITION_LIST,tJ.MEDIA_AUDIO_TRACK_LIST,tJ.MEDIA_CHAPTERS_CUES,tJ.MEDIA_WIDTH,tJ.MEDIA_HEIGHT,tJ.MEDIA_ERROR,tJ.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,t,i){e.toLowerCase()==i2.AUTOHIDE&&(this.autohide=i)}get media(){let e=this.querySelector(":scope > [slot=media]");return(null==e?void 0:e.nodeName)=="SLOT"&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(i0(this,d,e),e.localName.includes("-")&&await iy.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;iX(this,o).observe(this,{childList:!0,subtree:!0}),iM(this,iX(this,p));let t=null!=this.getAttribute(i2.AUDIO)?iu("audio player"):iu("video player");this.setAttribute("role","region"),this.setAttribute("aria-label",t),this.handleMediaUpdated(this.media),this.setAttribute(i2.USER_INACTIVE,""),i3(this,this.getBoundingClientRect().width);let i=this.querySelector(":scope > slot[slot=media]");i&&(i0(this,w,i),iX(this,w).addEventListener("slotchange",iX(this,S))),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),null==(e=iy.window)||e.addEventListener("mouseup",this)}disconnectedCallback(){var e;iR(this,iX(this,p)),clearTimeout(iX(this,u)),iX(this,o).disconnect(),this.media&&this.mediaUnsetCallback(this.media),null==(e=iy.window)||e.removeEventListener("mouseup",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointermove",this),this.removeEventListener("pointerup",this),this.removeEventListener("mouseleave",this),this.removeEventListener("keyup",this),iX(this,w)&&(iX(this,w).removeEventListener("slotchange",iX(this,S)),i0(this,w,null)),i0(this,m,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){i0(this,d,null)}handleEvent(e){switch(e.type){case"pointerdown":i0(this,l,e.timeStamp);break;case"pointermove":i1(this,E,v).call(this,e);break;case"pointerup":i1(this,b,g).call(this,e);break;case"mouseleave":i1(this,A,f).call(this);break;case"mouseup":this.removeAttribute(i2.KEYBOARD_CONTROL);break;case"keyup":i1(this,I,y).call(this),this.setAttribute(i2.KEYBOARD_CONTROL,"")}}set autohide(e){let t=Number(e);i0(this,h,isNaN(t)?0:t)}get autohide(){return(void 0===iX(this,h)?2:iX(this,h)).toString()}get breakpoints(){return iK(this,i2.BREAKPOINTS)}set breakpoints(e){iG(this,i2.BREAKPOINTS,e)}get audio(){return i$(this,i2.AUDIO)}set audio(e){iB(this,i2.AUDIO,e)}get gesturesDisabled(){return i$(this,i2.GESTURES_DISABLED)}set gesturesDisabled(e){iB(this,i2.GESTURES_DISABLED,e)}get keyboardControl(){return i$(this,i2.KEYBOARD_CONTROL)}set keyboardControl(e){iB(this,i2.KEYBOARD_CONTROL,e)}get noAutohide(){return i$(this,i2.NO_AUTOHIDE)}set noAutohide(e){iB(this,i2.NO_AUTOHIDE,e)}get autohideOverControls(){return i$(this,i2.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){iB(this,i2.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return i$(this,i2.USER_INACTIVE)}set userInteractive(e){iB(this,i2.USER_INACTIVE,e)}}o=new WeakMap,l=new WeakMap,d=new WeakMap,u=new WeakMap,h=new WeakMap,c=new WeakMap,m=new WeakMap,p=new WeakMap,E=new WeakSet,v=function(e){if("mouse"!==e.pointerType&&e.timeStamp-iX(this,l)<250)return;i1(this,_,T).call(this),clearTimeout(iX(this,u));let t=this.hasAttribute(i2.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(e.target)||t)&&i1(this,I,y).call(this)},b=new WeakSet,g=function(e){if("touch"===e.pointerType){let t=!this.hasAttribute(i2.USER_INACTIVE);[this,this.media].includes(e.target)&&t?i1(this,A,f).call(this):i1(this,I,y).call(this)}else e.composedPath().some(e=>["media-play-button","media-fullscreen-button"].includes(null==e?void 0:e.localName))&&i1(this,I,y).call(this)},A=new WeakSet,f=function(){if(0>iX(this,h)||this.hasAttribute(i2.USER_INACTIVE))return;this.setAttribute(i2.USER_INACTIVE,"");let e=new iy.CustomEvent(t0.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(e)},_=new WeakSet,T=function(){if(!this.hasAttribute(i2.USER_INACTIVE))return;this.removeAttribute(i2.USER_INACTIVE);let e=new iy.CustomEvent(t0.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(e)},I=new WeakSet,y=function(){i1(this,_,T).call(this),clearTimeout(iX(this,u));let e=parseInt(this.autohide);e<0||i0(this,u,setTimeout(()=>{i1(this,A,f).call(this)},1e3*e))},w=new WeakMap,S=new WeakMap,i4.shadowRootOptions={mode:"open"},i4.getTemplateHTML=function(e){return`
    <style>
      
      :host([${tJ.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${i2.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${i2.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${i2.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${i2.AUDIO}])[${i2.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${i2.AUDIO}])[${i2.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${i2.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${i2.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${i2.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${i2.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${i2.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${i2.USER_INACTIVE}]:not([${tJ.MEDIA_PAUSED}]):not([${tJ.MEDIA_IS_AIRPLAYING}]):not([${tJ.MEDIA_IS_CASTING}]):not([${i2.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${i2.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${i2.USER_INACTIVE}]:not([${i2.NO_AUTOHIDE}]):not([${tJ.MEDIA_PAUSED}]):not([${tJ.MEDIA_IS_CASTING}]):not([${i2.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${i2.USER_INACTIVE}][${i2.AUTOHIDE_OVER_CONTROLS}]:not([${i2.NO_AUTOHIDE}]):not([${tJ.MEDIA_PAUSED}]):not([${tJ.MEDIA_IS_CASTING}]):not([${i2.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${i2.AUDIO}])[${tJ.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${i2.AUDIO}])[${tJ.MEDIA_STREAM_TYPE}="${t7.ON_DEMAND}"][${tJ.MEDIA_HAS_SEEKED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${iZ.shadowRootOptions.mode}">
          ${iZ.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `},iy.customElements.get("media-container")||iy.customElements.define("media-container",i4);var i7=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},i8=(e,t,i)=>(i7(e,t,"read from private field"),i?i.call(e):t.get(e)),i9=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},i6=(e,t,i,a)=>(i7(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),ae=(e,t,i)=>(i7(e,t,"access private method"),i);let at="open";class ai extends iy.HTMLElement{constructor(){super(),i9(this,R),i9(this,C),i9(this,N),i9(this,P),i9(this,V),i9(this,W),i9(this,k,!1),i9(this,L,null),i9(this,M,null)}static get observedAttributes(){return[at,"anchor"]}get open(){return i$(this,at)}set open(e){iB(this,at,e)}handleEvent(e){switch(e.type){case"invoke":ae(this,P,x).call(this,e);break;case"focusout":ae(this,V,H).call(this,e);break;case"keydown":ae(this,W,F).call(this,e)}}connectedCallback(){ae(this,R,D).call(this),this.role||(this.role="dialog"),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}disconnectedCallback(){this.removeEventListener("invoke",this),this.removeEventListener("focusout",this),this.removeEventListener("keydown",this)}attributeChangedCallback(e,t,i){ae(this,R,D).call(this),e===at&&i!==t&&(this.open?ae(this,C,O).call(this):ae(this,N,U).call(this))}focus(){i6(this,L,function e(t=document){var i;let a=null==t?void 0:t.activeElement;return a?null!=(i=e(a.shadowRoot))?i:a:null}());let e=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),t=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(e||t)return;let i=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');null==i||i.focus()}get keysUsed(){return["Escape","Tab"]}}k=new WeakMap,L=new WeakMap,M=new WeakMap,R=new WeakSet,D=function(){if(!i8(this,k)&&(i6(this,k,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e),queueMicrotask(()=>{let{style:e}=iV(this.shadowRoot,":host");e.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}},C=new WeakSet,O=function(){var e;null==(e=i8(this,M))||e.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})},N=new WeakSet,U=function(){var e;null==(e=i8(this,M))||e.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))},P=new WeakSet,x=function(e){i6(this,M,e.relatedTarget),iU(this,e.relatedTarget)||(this.open=!this.open)},V=new WeakSet,H=function(e){var t;!iU(this,e.relatedTarget)&&(null==(t=i8(this,L))||t.focus(),i8(this,M)&&i8(this,M)!==e.relatedTarget&&this.open&&(this.open=!1))},W=new WeakSet,F=function(e){var t,i,a,r,s;let{key:n,ctrlKey:o,altKey:l,metaKey:d}=e;!o&&!l&&!d&&this.keysUsed.includes(n)&&(e.preventDefault(),e.stopPropagation(),"Tab"===n?(e.shiftKey?null==(i=null==(t=this.previousElementSibling)?void 0:t.focus)||i.call(t):null==(r=null==(a=this.nextElementSibling)?void 0:a.focus)||r.call(a),this.blur()):"Escape"===n&&(null==(s=i8(this,L))||s.focus(),this.open=!1))},ai.shadowRootOptions={mode:"open"},ai.getTemplateHTML=function(e){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(e)}
  `},ai.getSlotTemplateHTML=function(e){return`
    <slot id="content"></slot>
  `},iy.customElements.get("media-chrome-dialog")||iy.customElements.define("media-chrome-dialog",ai);var aa=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},ar=(e,t,i)=>(aa(e,t,"read from private field"),i?i.call(e):t.get(e)),as=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)};let an={HOTKEYS:"hotkeys"},ao=[{keys:[{key:" ",label:"Space"},{key:"k"}],description:"Toggle Playback"},{keys:[{key:"m"}],description:"Toggle mute"},{keys:[{key:"f"}],description:"Toggle fullscreen"},{keys:[{key:"c"}],description:"Toggle captions or subtitles, if available"},{keys:[{key:"p"}],description:"Toggle Picture in Picture"},{keys:[{key:"ArrowLeft",label:"←"},{key:"j"}],description:"Seek back 10s"},{keys:[{key:"ArrowRight",label:"→"},{key:"l"}],description:"Seek forward 10s"},{keys:[{key:"ArrowUp",label:"↑"}],description:"Turn volume up"},{keys:[{key:"ArrowDown",label:"↓"}],description:"Turn volume down"},{keys:[{key:"<",label:"< (SHIFT+,)"}],description:"Decrease playback rate"},{keys:[{key:">",label:"> (SHIFT+.)"}],description:"Increase playback rate"},{keys:[{key:"shift+/",label:"SHIFT+/"}],description:"Show keyboard shortcuts"}];function al(e){return" "===e?"nospace":`no${e.toLowerCase()}`}function ad(e){let t=(function(e){let t=new Set(null==e?void 0:e.split(/\s+/));return ao.map(({keys:e,description:i})=>({keys:e.filter(({key:e})=>!t.has(al(e))),description:i})).filter(({keys:e})=>e.length)})(e).map(({keys:e,description:t})=>{let i=e.map(({key:e,label:t=e},i)=>i>0?`<span class="key-separator">or</span><span class="key">${t}</span>`:`<span class="key">${t}</span>`).join("");return`
        <tr>
          <td>
            <div class="key-combo">${i}</div>
          </td>
          <td class="description">${t}</td>
        </tr>
      `}).join("");return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${t}</table>
  `}class au extends ai{constructor(){super(...arguments),as(this,$,e=>{var t;if(!this.open)return;let i=null==(t=this.shadowRoot)?void 0:t.querySelector("#content");if(!i)return;let a=e.composedPath(),r=a[0]===this||a.includes(this),s=a.includes(i);r&&!s&&(this.open=!1)}),as(this,B,e=>{if(!this.open)return;let t=e.shiftKey&&("/"===e.key||"?"===e.key);"Escape"!==e.key&&!t||e.ctrlKey||e.altKey||e.metaKey||(this.open=!1,e.preventDefault(),e.stopPropagation())})}static get observedAttributes(){return[...super.observedAttributes,an.HOTKEYS]}get hotkeys(){var e;return null!=(e=iK(this,an.HOTKEYS))?e:void 0}set hotkeys(e){iG(this,an.HOTKEYS,e)}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener("click",ar(this,$)),document.addEventListener("keydown",ar(this,B)))}disconnectedCallback(){this.removeEventListener("click",ar(this,$)),document.removeEventListener("keydown",ar(this,B))}attributeChangedCallback(e,t,i){var a;if(super.attributeChangedCallback(e,t,i),"open"===e)this.open?(this.addEventListener("click",ar(this,$)),document.addEventListener("keydown",ar(this,B))):(this.removeEventListener("click",ar(this,$)),document.removeEventListener("keydown",ar(this,B)));else if(e===an.HOTKEYS&&i!==t){let e=null==(a=this.shadowRoot)?void 0:a.querySelector("#content");e&&(e.innerHTML=ad(i))}}}$=new WeakMap,B=new WeakMap,au.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${ad(e[an.HOTKEYS])}
    </slot>
  `},iy.customElements.get("media-keyboard-shortcuts-dialog")||iy.customElements.define("media-keyboard-shortcuts-dialog",au);var ah=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},ac=(e,t,i)=>(ah(e,t,"read from private field"),i?i.call(e):t.get(e)),am=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},ap=(e,t,i,a)=>(ah(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class aE{constructor(e,t,{defaultValue:i}={defaultValue:void 0}){am(this,Q),am(this,K,void 0),am(this,G,void 0),am(this,q,void 0),am(this,Y,new Set),ap(this,K,e),ap(this,G,t),ap(this,q,new Set(i))}[Symbol.iterator](){return ac(this,Q,j).values()}get length(){return ac(this,Q,j).size}get value(){var e;return null!=(e=[...ac(this,Q,j)].join(" "))?e:""}set value(e){var t;e!==this.value&&(ap(this,Y,new Set),this.add(...null!=(t=null==e?void 0:e.split(" "))?t:[]))}toString(){return this.value}item(e){return[...ac(this,Q,j)][e]}values(){return ac(this,Q,j).values()}forEach(e,t){ac(this,Q,j).forEach(e,t)}add(...e){var t,i;e.forEach(e=>ac(this,Y).add(e)),(""!==this.value||(null==(t=ac(this,K))?void 0:t.hasAttribute(`${ac(this,G)}`)))&&(null==(i=ac(this,K))||i.setAttribute(`${ac(this,G)}`,`${this.value}`))}remove(...e){var t;e.forEach(e=>ac(this,Y).delete(e)),null==(t=ac(this,K))||t.setAttribute(`${ac(this,G)}`,`${this.value}`)}contains(e){return ac(this,Q,j).has(e)}toggle(e,t){return void 0!==t?t?(this.add(e),!0):(this.remove(e),!1):this.contains(e)?(this.remove(e),!1):(this.add(e),!0)}replace(e,t){return this.remove(e),this.add(t),e===t}}K=new WeakMap,G=new WeakMap,q=new WeakMap,Y=new WeakMap,Q=new WeakSet,j=function(){return ac(this,Y).size?ac(this,Y):ac(this,q)};let av=(e="")=>e.split(/\s+/),ab=(e="")=>{let[t,i,a]=e.split(":"),r=void 0!==a?decodeURIComponent(a):void 0;return{kind:"cc"===t?t2.CAPTIONS:t2.SUBTITLES,language:i,label:r}},ag=(e="",t={})=>av(e).map(e=>{let i=ab(e);return{...t,...i}}),aA=e=>e?Array.isArray(e)?e.map(e=>"string"==typeof e?ab(e):e):"string"==typeof e?ag(e):[e]:[],af=({kind:e,label:t,language:i}={kind:"subtitles"})=>`${"captions"===e?"cc":"sb"}:${i}:${encodeURIComponent(null!=t?t:"")}`,a_=(e=[])=>Array.prototype.map.call(e,af).join(" "),aT=(e,t)=>i=>i[e]===t,aI=e=>{let t=Object.entries(e).map(([e,t])=>aT(e,t));return e=>t.every(t=>t(e))},ay=(e,t=[],i=[])=>{let a=aA(i).map(aI);Array.from(t).filter(e=>a.some(t=>t(e))).forEach(t=>{t.mode=e})},aw=(e,t=()=>!0)=>{if(!(null==e?void 0:e.textTracks))return[];let i="function"==typeof t?t:aI(t);return Array.from(e.textTracks).filter(i)},aS=e=>{var t;return!!(null==(t=e.mediaSubtitlesShowing)?void 0:t.length)||e.hasAttribute(tJ.MEDIA_SUBTITLES_SHOWING)},ak=e=>{var t;let{media:i,fullscreenElement:a}=e;try{let e=a&&"requestFullscreen"in a?"requestFullscreen":a&&"webkitRequestFullScreen"in a?"webkitRequestFullScreen":void 0;if(e){let i=null==(t=a[e])?void 0:t.call(a);if(i instanceof Promise)return i.catch(()=>{})}else(null==i?void 0:i.webkitEnterFullscreen)?i.webkitEnterFullscreen():(null==i?void 0:i.requestFullscreen)&&i.requestFullscreen()}catch(e){console.error(e)}},aL="exitFullscreen"in iw?"exitFullscreen":"webkitExitFullscreen"in iw?"webkitExitFullscreen":"webkitCancelFullScreen"in iw?"webkitCancelFullScreen":void 0,aM=e=>{var t;let{documentElement:i}=e;if(aL){let e=null==(t=null==i?void 0:i[aL])?void 0:t.call(i);if(e instanceof Promise)return e.catch(()=>{})}},aR="fullscreenElement"in iw?"fullscreenElement":"webkitFullscreenElement"in iw?"webkitFullscreenElement":void 0,aD=e=>{let{documentElement:t,media:i}=e,a=null==t?void 0:t[aR];return!a&&"webkitDisplayingFullscreen"in i&&"webkitPresentationMode"in i&&i.webkitDisplayingFullscreen&&i.webkitPresentationMode===t8.FULLSCREEN?i:a},aC=e=>{var t;let{media:i,documentElement:a,fullscreenElement:r=i}=e;if(!i||!a)return!1;let s=aD(e);if(!s)return!1;if(s===r||s===i)return!0;if(s.localName.includes("-")){let e=s.shadowRoot;if(!(aR in e))return iU(s,r);for(;null==e?void 0:e[aR];){if(e[aR]===r)return!0;e=null==(t=e[aR])?void 0:t.shadowRoot}}return!1},aO="fullscreenEnabled"in iw?"fullscreenEnabled":"webkitFullscreenEnabled"in iw?"webkitFullscreenEnabled":void 0,aN=e=>{let{documentElement:t,media:i}=e;return!!(null==t?void 0:t[aO])||i&&"webkitSupportsFullscreen"in i},aU=()=>{var e;return a||(a=null==(e=null==iw?void 0:iw.createElement)?void 0:e.call(iw,"video"))},aP=async(e=aU())=>{if(!e)return!1;let t=e.volume;e.volume=t/2+.1;let i=new AbortController,a=await Promise.race([ax(e,i.signal),aV(e,t)]);return i.abort(),a},ax=(e,t)=>new Promise(i=>{e.addEventListener("volumechange",()=>i(!0),{signal:t})}),aV=async(e,t)=>{for(let i=0;i<10;i++){if(e.volume===t)return!1;await it(10)}return e.volume!==t},aH=/.*Version\/.*Safari\/.*/.test(iy.navigator.userAgent),aW=(e=aU())=>(!iy.matchMedia("(display-mode: standalone)").matches||!aH)&&"function"==typeof(null==e?void 0:e.requestPictureInPicture),aF=(e=aU())=>aN({documentElement:iw,media:e}),a$=aF(),aB=aW(),aK=!!iy.WebKitPlaybackTargetAvailabilityEvent,aG=!!iy.chrome,aq=e=>aw(e.media,e=>[t2.SUBTITLES,t2.CAPTIONS].includes(e.kind)).sort((e,t)=>e.kind>=t.kind?1:-1),aY=e=>aw(e.media,e=>e.mode===t5.SHOWING&&[t2.SUBTITLES,t2.CAPTIONS].includes(e.kind)),aQ=(e,t)=>{let i=aq(e),a=aY(e),r=!!a.length;if(i.length){if(!1===t||r&&!0!==t)ay(t5.DISABLED,i,a);else if(!0===t||!r&&!1!==t){let t=i[0],{options:r}=e;if(!(null==r?void 0:r.noSubtitlesLangPref)){let e=iy.localStorage.getItem("media-chrome-pref-subtitles-lang"),a=e?[e,...iy.navigator.languages]:iy.navigator.languages,r=i.filter(e=>a.some(t=>e.language.toLowerCase().startsWith(t.split("-")[0]))).sort((e,t)=>a.findIndex(t=>e.language.toLowerCase().startsWith(t.split("-")[0]))-a.findIndex(e=>t.language.toLowerCase().startsWith(e.split("-")[0])));r[0]&&(t=r[0])}let{language:s,label:n,kind:o}=t;ay(t5.DISABLED,i,a),ay(t5.SHOWING,i,[{language:s,label:n,kind:o}])}}},aj=(e,t)=>e===t||null!=e&&null!=t&&typeof e==typeof t&&(!!("number"==typeof e&&Number.isNaN(e)&&Number.isNaN(t))||"object"==typeof e&&(Array.isArray(e)?aZ(e,t):Object.entries(e).every(([e,i])=>e in t&&aj(i,t[e])))),aZ=(e,t)=>{let i=Array.isArray(e),a=Array.isArray(t);return i===a&&(!i&&!a||e.length===t.length&&e.every((e,i)=>aj(e,t[i])))},az=Object.values(t7),aX=aP().then(e=>r=e),aJ=async(...e)=>{await Promise.all(e.filter(e=>e).map(async e=>{if(!("localName"in e&&e instanceof iy.HTMLElement))return;let t=e.localName;if(!t.includes("-"))return;let i=iy.customElements.get(t);i&&e instanceof i||(await iy.customElements.whenDefined(t),iy.customElements.upgrade(e))}))},a0=new iy.DOMParser,a1=e=>e&&a0.parseFromString(e,"text/html").body.textContent||e,a2={mediaError:{get(e,t){let{media:i}=e;if((null==t?void 0:t.type)!=="playing")return null==i?void 0:i.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(e,t){var i;let{media:a}=e;if((null==t?void 0:t.type)!=="playing")return null==(i=null==a?void 0:a.error)?void 0:i.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(e,t){var i,a;let{media:r}=e;if((null==t?void 0:t.type)!=="playing")return null!=(a=null==(i=null==r?void 0:r.error)?void 0:i.message)?a:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.videoWidth)?t:0},mediaEvents:["resize"]},mediaHeight:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.videoHeight)?t:0},mediaEvents:["resize"]},mediaPaused:{get(e){var t;let{media:i}=e;return null==(t=null==i?void 0:i.paused)||t},set(e,t){var i;let{media:a}=t;a&&(e?a.pause():null==(i=a.play())||i.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(e,t){let{media:i}=e;return!!i&&(t?"playing"===t.type:!i.paused)},mediaEvents:["playing","emptied"]},mediaHasSeeked:{get(e,t){let{media:i}=e;return!!i&&(t?"seeking"===t.type:!!i.seeking)},mediaEvents:["seeking","emptied"]},mediaEnded:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.ended)&&t},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.playbackRate)?t:1},set(e,t){let{media:i}=t;i&&Number.isFinite(+e)&&(i.playbackRate=+e)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.muted)&&t},set(e,t){let{media:i,options:{noMutedPref:a}={}}=t;if(i){i.muted=e;try{let t=null!==iy.localStorage.getItem("media-chrome-pref-muted"),r=i.hasAttribute("muted");if(a){t&&iy.localStorage.removeItem("media-chrome-pref-muted");return}if(r&&!t)return;iy.localStorage.setItem("media-chrome-pref-muted",e?"true":"false")}catch(e){console.debug("Error setting muted pref",e)}}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noMutedPref:i}}=t,{media:a}=t;if(a&&!a.muted&&!i)try{let i="true"===iy.localStorage.getItem("media-chrome-pref-muted");a2.mediaMuted.set(i,t),e(i)}catch(e){console.debug("Error getting muted pref",e)}}]},mediaLoop:{get(e){let{media:t}=e;return null==t?void 0:t.loop},set(e,t){let{media:i}=t;i&&(i.loop=e)},mediaEvents:["medialooprequest"]},mediaVolume:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.volume)?t:1},set(e,t){let{media:i,options:{noVolumePref:a}={}}=t;if(i){try{null==e?iy.localStorage.removeItem("media-chrome-pref-volume"):i.hasAttribute("muted")||a||iy.localStorage.setItem("media-chrome-pref-volume",e.toString())}catch(e){console.debug("Error setting volume pref",e)}Number.isFinite(+e)&&(i.volume=+e)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noVolumePref:i}}=t;if(!i)try{let{media:i}=t;if(!i)return;let a=iy.localStorage.getItem("media-chrome-pref-volume");if(null==a)return;a2.mediaVolume.set(+a,t),e(+a)}catch(e){console.debug("Error getting volume pref",e)}}]},mediaVolumeLevel:{get(e){let{media:t}=e;return void 0===(null==t?void 0:t.volume)?"high":t.muted||0===t.volume?"off":t.volume<.5?"low":t.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.currentTime)?t:0},set(e,t){let{media:i}=t;i&&ie(e)&&(i.currentTime=e)},mediaEvents:["timeupdate","loadedmetadata","seeking"]},mediaDuration:{get(e){let{media:t,options:{defaultDuration:i}={}}=e;return i&&(!t||!t.duration||Number.isNaN(t.duration)||!Number.isFinite(t.duration))?i:Number.isFinite(null==t?void 0:t.duration)?t.duration:Number.NaN},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(e){let{media:t}=e;return(null==t?void 0:t.readyState)<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(e){var t;let{media:i}=e;if(!(null==(t=null==i?void 0:i.seekable)?void 0:t.length))return;let a=i.seekable.start(0),r=i.seekable.end(i.seekable.length-1);if(a||r)return[Number(a.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(e){var t;let{media:i}=e,a=null!=(t=null==i?void 0:i.buffered)?t:[];return Array.from(a).map((e,t)=>[Number(a.start(t).toFixed(3)),Number(a.end(t).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(e){let{media:t,options:{defaultStreamType:i}={}}=e,a=[t7.LIVE,t7.ON_DEMAND].includes(i)?i:void 0;if(!t)return a;let{streamType:r}=t;if(az.includes(r))return r===t7.UNKNOWN?a:r;let s=t.duration;return s===1/0?t7.LIVE:Number.isFinite(s)?t7.ON_DEMAND:a},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(e){let{media:t}=e;if(!t)return Number.NaN;let{targetLiveWindow:i}=t,a=a2.mediaStreamType.get(e);return(null==i||Number.isNaN(i))&&a===t7.LIVE?0:i},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(e){let{media:t,options:{liveEdgeOffset:i=10}={}}=e;if(!t)return!1;if("number"==typeof t.liveEdgeStart)return!Number.isNaN(t.liveEdgeStart)&&t.currentTime>=t.liveEdgeStart;if(a2.mediaStreamType.get(e)!==t7.LIVE)return!1;let a=t.seekable;if(!a)return!0;if(!a.length)return!1;let r=a.end(a.length-1)-i;return t.currentTime>=r},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get:e=>aq(e).map(({kind:e,label:t,language:i})=>({kind:e,label:t,language:i})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get:e=>aY(e).map(({kind:e,label:t,language:i})=>({kind:e,label:t,language:i})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(e,t)=>{var i,a;let{media:r,options:s}=t;if(!r)return;let n=e=>{var i;s.defaultSubtitles&&(e&&![t2.CAPTIONS,t2.SUBTITLES].includes(null==(i=null==e?void 0:e.track)?void 0:i.kind)||aQ(t,!0))};return r.addEventListener("loadstart",n),null==(i=r.textTracks)||i.addEventListener("addtrack",n),null==(a=r.textTracks)||a.addEventListener("removetrack",n),()=>{var e,t;r.removeEventListener("loadstart",n),null==(e=r.textTracks)||e.removeEventListener("addtrack",n),null==(t=r.textTracks)||t.removeEventListener("removetrack",n)}}]},mediaChaptersCues:{get(e){var t;let{media:i}=e;if(!i)return[];let[a]=aw(i,{kind:t2.CHAPTERS});return Array.from(null!=(t=null==a?void 0:a.cues)?t:[]).map(({text:e,startTime:t,endTime:i})=>({text:a1(e),startTime:t,endTime:i}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(e,t)=>{var i;let{media:a}=t;if(!a)return;let r=a.querySelector('track[kind="chapters"][default][src]'),s=null==(i=a.shadowRoot)?void 0:i.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return null==r||r.addEventListener("load",e),null==s||s.addEventListener("load",e),()=>{null==r||r.removeEventListener("load",e),null==s||s.removeEventListener("load",e)}}]},mediaIsPip:{get(e){var t,i;let{media:a,documentElement:r}=e;if(!a||!r||!r.pictureInPictureElement)return!1;if(r.pictureInPictureElement===a)return!0;if(r.pictureInPictureElement instanceof HTMLMediaElement)return null!=(t=a.localName)&&!!t.includes("-")&&iU(a,r.pictureInPictureElement);if(r.pictureInPictureElement.localName.includes("-")){let e=r.pictureInPictureElement.shadowRoot;for(;null==e?void 0:e.pictureInPictureElement;){if(e.pictureInPictureElement===a)return!0;e=null==(i=e.pictureInPictureElement)?void 0:i.shadowRoot}}return!1},set(e,t){let{media:i}=t;if(i){if(e){if(!iw.pictureInPictureEnabled){console.warn("MediaChrome: Picture-in-picture is not enabled");return}if(!i.requestPictureInPicture){console.warn("MediaChrome: The current media does not support picture-in-picture");return}let e=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};i.requestPictureInPicture().catch(t=>{if(11===t.code){if(!i.src){console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");return}if(0===i.readyState&&"none"===i.preload){let t=()=>{i.removeEventListener("loadedmetadata",a),i.preload="none"},a=()=>{i.requestPictureInPicture().catch(e),t()};i.addEventListener("loadedmetadata",a),i.preload="metadata",setTimeout(()=>{0===i.readyState&&e(),t()},1e3)}else throw t}else throw t})}else iw.pictureInPictureElement&&iw.exitPictureInPicture()}},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(e){var t;let{media:i}=e;return[...null!=(t=null==i?void 0:i.videoRenditions)?t:[]].map(e=>({...e}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(e){var t,i,a;let{media:r}=e;return null==(a=null==(i=null==r?void 0:r.videoRenditions)?void 0:i[null==(t=r.videoRenditions)?void 0:t.selectedIndex])?void 0:a.id},set(e,t){let{media:i}=t;if(!(null==i?void 0:i.videoRenditions)){console.warn("MediaController: Rendition selection not supported by this media.");return}let a=Array.prototype.findIndex.call(i.videoRenditions,t=>t.id==e);i.videoRenditions.selectedIndex!=a&&(i.videoRenditions.selectedIndex=a)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(e){var t;let{media:i}=e;return[...null!=(t=null==i?void 0:i.audioTracks)?t:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(e){var t,i;let{media:a}=e;return null==(i=[...null!=(t=null==a?void 0:a.audioTracks)?t:[]].find(e=>e.enabled))?void 0:i.id},set(e,t){let{media:i}=t;if(!(null==i?void 0:i.audioTracks)){console.warn("MediaChrome: Audio track selection not supported by this media.");return}for(let t of i.audioTracks)t.enabled=e==t.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get:e=>aC(e),set(e,t,i){var a,r;e?(ak(t),!i.detail||(null==(a=t.media)?void 0:a.inert)||null==(r=t.media)||r.focus()):aM(t)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(e){var t;let{media:i}=e;return null!=i&&!!i.remote&&(null==(t=i.remote)?void 0:t.state)!=="disconnected"&&"connected"===i.remote.state},set(e,t){var i,a;let{media:r}=t;if(r&&(!e||(null==(i=r.remote)?void 0:i.state)==="disconnected")&&(e||(null==(a=r.remote)?void 0:a.state)==="connected")){if("function"!=typeof r.remote.prompt){console.warn("MediaChrome: Casting is not supported in this environment");return}r.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get:()=>!1,set(e,t){let{media:i}=t;if(i){if(!(i.webkitShowPlaybackTargetPicker&&iy.WebKitPlaybackTargetAvailabilityEvent)){console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");return}i.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(e){let{media:t}=e;if(!a$||!aF(t))return t4.UNSUPPORTED}},mediaPipUnavailable:{get(e){let{media:t}=e;return aB&&aW(t)?(null==t?void 0:t.disablePictureInPicture)?t4.UNAVAILABLE:void 0:t4.UNSUPPORTED}},mediaVolumeUnavailable:{get(e){let{media:t}=e;if(!1===r||(null==t?void 0:t.volume)==void 0)return t4.UNSUPPORTED},stateOwnersUpdateHandlers:[e=>{null==r&&aX.then(t=>e(t?void 0:t4.UNSUPPORTED))}]},mediaCastUnavailable:{get(e,{availability:t="not-available"}={}){var i;let{media:a}=e;return aG&&(null==(i=null==a?void 0:a.remote)?void 0:i.state)?null!=t&&"available"!==t?t4.UNAVAILABLE:void 0:t4.UNSUPPORTED},stateOwnersUpdateHandlers:[(e,t)=>{var i;let{media:a}=t;if(a)return a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||null==(i=null==a?void 0:a.remote)||i.watchAvailability(t=>{e({availability:t?"available":"not-available"})}).catch(t=>{"NotSupportedError"===t.name?e({availability:null}):e({availability:"not-available"})}),()=>{var e;null==(e=null==a?void 0:a.remote)||e.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get:(e,t)=>aK?(null==t?void 0:t.availability)==="not-available"?t4.UNAVAILABLE:void 0:t4.UNSUPPORTED,mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(e,t)=>{var i;let{media:a}=t;if(a)return a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||null==(i=null==a?void 0:a.remote)||i.watchAvailability(t=>{e({availability:t?"available":"not-available"})}).catch(t=>{"NotSupportedError"===t.name?e({availability:null}):e({availability:"not-available"})}),()=>{var e;null==(e=null==a?void 0:a.remote)||e.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(e){var t;let{media:i}=e;return(null==i?void 0:i.videoRenditions)?(null==(t=i.videoRenditions)?void 0:t.length)?void 0:t4.UNAVAILABLE:t4.UNSUPPORTED},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(e){var t,i;let{media:a}=e;return(null==a?void 0:a.audioTracks)?(null!=(i=null==(t=a.audioTracks)?void 0:t.length)?i:0)<=1?t4.UNAVAILABLE:void 0:t4.UNSUPPORTED},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaLang:{get(e){let{options:{mediaLang:t}={}}=e;return null!=t?t:"en"}}},a5={[tj.MEDIA_PREVIEW_REQUEST](e,t,{detail:i}){var a,r,s;let n,o;let{media:l}=t,d=null!=i?i:void 0;if(l&&null!=d){let[e]=aw(l,{kind:t2.METADATA,label:"thumbnails"}),t=Array.prototype.find.call(null!=(a=null==e?void 0:e.cues)?a:[],(e,t,i)=>0===t?e.endTime>d:t===i.length-1?e.startTime<=d:e.startTime<=d&&e.endTime>d);if(t){let e=/'^(?:[a-z]+:)?\/\//i.test(t.text)?void 0:null==(r=null==l?void 0:l.querySelector('track[label="thumbnails"]'))?void 0:r.src,i=new URL(t.text,e);o=new URLSearchParams(i.hash).get("#xywh").split(",").map(e=>+e),n=i.href}}let u=e.mediaDuration.get(t),h=null==(s=e.mediaChaptersCues.get(t).find((e,t,i)=>t===i.length-1&&u===e.endTime?e.startTime<=d&&e.endTime>=d:e.startTime<=d&&e.endTime>d))?void 0:s.text;return null!=i&&null==h&&(h=""),{mediaPreviewTime:d,mediaPreviewImage:n,mediaPreviewCoords:o,mediaPreviewChapter:h}},[tj.MEDIA_PAUSE_REQUEST](e,t){e.mediaPaused.set(!0,t)},[tj.MEDIA_PLAY_REQUEST](e,t){var i,a,r,s;let n=e.mediaStreamType.get(t)===t7.LIVE,o=!(null==(i=t.options)?void 0:i.noAutoSeekToLive),l=e.mediaTargetLiveWindow.get(t)>0;if(n&&o&&!l){let i=null==(a=e.mediaSeekable.get(t))?void 0:a[1];if(i){let a=null!=(s=null==(r=t.options)?void 0:r.seekToLiveOffset)?s:0;e.mediaCurrentTime.set(i-a,t)}}e.mediaPaused.set(!1,t)},[tj.MEDIA_PLAYBACK_RATE_REQUEST](e,t,{detail:i}){e.mediaPlaybackRate.set(i,t)},[tj.MEDIA_MUTE_REQUEST](e,t){e.mediaMuted.set(!0,t)},[tj.MEDIA_UNMUTE_REQUEST](e,t){e.mediaVolume.get(t)||e.mediaVolume.set(.25,t),e.mediaMuted.set(!1,t)},[tj.MEDIA_LOOP_REQUEST](e,t,{detail:i}){let a=!!i;return e.mediaLoop.set(a,t),{mediaLoop:a}},[tj.MEDIA_VOLUME_REQUEST](e,t,{detail:i}){i&&e.mediaMuted.get(t)&&e.mediaMuted.set(!1,t),e.mediaVolume.set(i,t)},[tj.MEDIA_SEEK_REQUEST](e,t,{detail:i}){e.mediaCurrentTime.set(i,t)},[tj.MEDIA_SEEK_TO_LIVE_REQUEST](e,t){var i,a,r;let s=null==(i=e.mediaSeekable.get(t))?void 0:i[1];if(Number.isNaN(Number(s)))return;let n=null!=(r=null==(a=t.options)?void 0:a.seekToLiveOffset)?r:0;e.mediaCurrentTime.set(s-n,t)},[tj.MEDIA_SHOW_SUBTITLES_REQUEST](e,t,{detail:i}){var a;let{options:r}=t,s=aq(t),n=aA(i),o=null==(a=n[0])?void 0:a.language;o&&!r.noSubtitlesLangPref&&iy.localStorage.setItem("media-chrome-pref-subtitles-lang",o),ay(t5.SHOWING,s,n)},[tj.MEDIA_DISABLE_SUBTITLES_REQUEST](e,t,{detail:i}){let a=aq(t);ay(t5.DISABLED,a,null!=i?i:[])},[tj.MEDIA_TOGGLE_SUBTITLES_REQUEST](e,t,{detail:i}){aQ(t,i)},[tj.MEDIA_RENDITION_REQUEST](e,t,{detail:i}){e.mediaRenditionSelected.set(i,t)},[tj.MEDIA_AUDIO_TRACK_REQUEST](e,t,{detail:i}){e.mediaAudioTrackEnabled.set(i,t)},[tj.MEDIA_ENTER_PIP_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsPip.set(!0,t)},[tj.MEDIA_EXIT_PIP_REQUEST](e,t){e.mediaIsPip.set(!1,t)},[tj.MEDIA_ENTER_FULLSCREEN_REQUEST](e,t,i){e.mediaIsPip.get(t)&&e.mediaIsPip.set(!1,t),e.mediaIsFullscreen.set(!0,t,i)},[tj.MEDIA_EXIT_FULLSCREEN_REQUEST](e,t){e.mediaIsFullscreen.set(!1,t)},[tj.MEDIA_ENTER_CAST_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsCasting.set(!0,t)},[tj.MEDIA_EXIT_CAST_REQUEST](e,t){e.mediaIsCasting.set(!1,t)},[tj.MEDIA_AIRPLAY_REQUEST](e,t){e.mediaIsAirplaying.set(!0,t)}},a3=({media:e,fullscreenElement:t,documentElement:i,stateMediator:a=a2,requestMap:r=a5,options:s={},monitorStateOwnersOnlyWithSubscriptions:n=!0})=>{let o;let l=[],d={options:{...s}},u=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),h=e=>{void 0==e||aj(e,u)||(u=Object.freeze({...u,...e}),l.forEach(e=>e(u)))},c=()=>{h(Object.entries(a).reduce((e,[t,{get:i}])=>(e[t]=i(d),e),{}))},m={},p=async(e,t)=>{var i,r,s,u,p,E,v,b,g,A,f,_,T,I,y,w;let S=!!o;if(o={...d,...null!=o?o:{},...e},S)return;await aJ(...Object.values(e));let k=l.length>0&&0===t&&n,L=d.media!==o.media,M=(null==(i=d.media)?void 0:i.textTracks)!==(null==(r=o.media)?void 0:r.textTracks),R=(null==(s=d.media)?void 0:s.videoRenditions)!==(null==(u=o.media)?void 0:u.videoRenditions),D=(null==(p=d.media)?void 0:p.audioTracks)!==(null==(E=o.media)?void 0:E.audioTracks),C=(null==(v=d.media)?void 0:v.remote)!==(null==(b=o.media)?void 0:b.remote),O=d.documentElement!==o.documentElement,N=!!d.media&&(L||k),U=!!(null==(g=d.media)?void 0:g.textTracks)&&(M||k),P=!!(null==(A=d.media)?void 0:A.videoRenditions)&&(R||k),x=!!(null==(f=d.media)?void 0:f.audioTracks)&&(D||k),V=!!(null==(_=d.media)?void 0:_.remote)&&(C||k),H=!!d.documentElement&&(O||k),W=N||U||P||x||V||H,F=0===l.length&&1===t&&n,$=!!o.media&&(L||F),B=!!(null==(T=o.media)?void 0:T.textTracks)&&(M||F),K=!!(null==(I=o.media)?void 0:I.videoRenditions)&&(R||F),G=!!(null==(y=o.media)?void 0:y.audioTracks)&&(D||F),q=!!(null==(w=o.media)?void 0:w.remote)&&(C||F),Y=!!o.documentElement&&(O||F),Q=$||B||K||G||q||Y;if(!(W||Q)){Object.entries(o).forEach(([e,t])=>{d[e]=t}),c(),o=void 0;return}Object.entries(a).forEach(([e,{get:t,mediaEvents:i=[],textTracksEvents:a=[],videoRenditionsEvents:r=[],audioTracksEvents:s=[],remoteEvents:n=[],rootEvents:l=[],stateOwnersUpdateHandlers:u=[]}])=>{let c;m[e]||(m[e]={});let p=i=>{h({[e]:t(d,i)})};c=m[e].mediaEvents,i.forEach(t=>{c&&N&&(d.media.removeEventListener(t,c),m[e].mediaEvents=void 0),$&&(o.media.addEventListener(t,p),m[e].mediaEvents=p)}),c=m[e].textTracksEvents,a.forEach(t=>{var i,a;c&&U&&(null==(i=d.media.textTracks)||i.removeEventListener(t,c),m[e].textTracksEvents=void 0),B&&(null==(a=o.media.textTracks)||a.addEventListener(t,p),m[e].textTracksEvents=p)}),c=m[e].videoRenditionsEvents,r.forEach(t=>{var i,a;c&&P&&(null==(i=d.media.videoRenditions)||i.removeEventListener(t,c),m[e].videoRenditionsEvents=void 0),K&&(null==(a=o.media.videoRenditions)||a.addEventListener(t,p),m[e].videoRenditionsEvents=p)}),c=m[e].audioTracksEvents,s.forEach(t=>{var i,a;c&&x&&(null==(i=d.media.audioTracks)||i.removeEventListener(t,c),m[e].audioTracksEvents=void 0),G&&(null==(a=o.media.audioTracks)||a.addEventListener(t,p),m[e].audioTracksEvents=p)}),c=m[e].remoteEvents,n.forEach(t=>{var i,a;c&&V&&(null==(i=d.media.remote)||i.removeEventListener(t,c),m[e].remoteEvents=void 0),q&&(null==(a=o.media.remote)||a.addEventListener(t,p),m[e].remoteEvents=p)}),c=m[e].rootEvents,l.forEach(t=>{c&&H&&(d.documentElement.removeEventListener(t,c),m[e].rootEvents=void 0),Y&&(o.documentElement.addEventListener(t,p),m[e].rootEvents=p)});let E=m[e].stateOwnersUpdateHandlers;if(E&&W&&(Array.isArray(E)?E:[E]).forEach(e=>{"function"==typeof e&&e()}),Q){let t=u.map(e=>e(p,o)).filter(e=>"function"==typeof e);m[e].stateOwnersUpdateHandlers=1===t.length?t[0]:t}else W&&(m[e].stateOwnersUpdateHandlers=void 0)}),Object.entries(o).forEach(([e,t])=>{d[e]=t}),c(),o=void 0};return p({media:e,fullscreenElement:t,documentElement:i,options:s}),{dispatch(e){let{type:t,detail:i}=e;if(r[t]&&null==u.mediaErrorCode){h(r[t](a,d,e));return}"mediaelementchangerequest"===t?p({media:i}):"fullscreenelementchangerequest"===t?p({fullscreenElement:i}):"documentelementchangerequest"===t?p({documentElement:i}):"optionschangerequest"===t&&(Object.entries(null!=i?i:{}).forEach(([e,t])=>{d.options[e]=t}),c())},getState:()=>u,subscribe:e=>(p({},l.length+1),l.push(e),e(u),()=>{let t=l.indexOf(e);t>=0&&(p({},l.length-1),l.splice(t,1))})}};var a4=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},a7=(e,t,i)=>(a4(e,t,"read from private field"),i?i.call(e):t.get(e)),a8=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},a9=(e,t,i,a)=>(a4(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),a6=(e,t,i)=>(a4(e,t,"access private method"),i);let re=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","f","m","k","c","l","j",">","<","p"],rt={DEFAULT_SUBTITLES:"defaultsubtitles",DEFAULT_STREAM_TYPE:"defaultstreamtype",DEFAULT_DURATION:"defaultduration",FULLSCREEN_ELEMENT:"fullscreenelement",HOTKEYS:"hotkeys",KEYBOARD_BACKWARD_SEEK_OFFSET:"keyboardbackwardseekoffset",KEYBOARD_FORWARD_SEEK_OFFSET:"keyboardforwardseekoffset",KEYBOARD_DOWN_VOLUME_STEP:"keyboarddownvolumestep",KEYBOARD_UP_VOLUME_STEP:"keyboardupvolumestep",KEYS_USED:"keysused",LANG:"lang",LOOP:"loop",LIVE_EDGE_OFFSET:"liveedgeoffset",NO_AUTO_SEEK_TO_LIVE:"noautoseektolive",NO_DEFAULT_STORE:"nodefaultstore",NO_HOTKEYS:"nohotkeys",NO_MUTED_PREF:"nomutedpref",NO_SUBTITLES_LANG_PREF:"nosubtitleslangpref",NO_VOLUME_PREF:"novolumepref",SEEK_TO_LIVE_OFFSET:"seektoliveoffset"};class ri extends i4{constructor(){super(),a8(this,er),a8(this,eo),a8(this,ed),a8(this,eh),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,a8(this,Z,new aE(this,rt.HOTKEYS)),a8(this,z,void 0),a8(this,X,void 0),a8(this,J,null),a8(this,ee,void 0),a8(this,et,void 0),a8(this,ei,e=>{var t;null==(t=a7(this,X))||t.dispatch(e)}),a8(this,ea,void 0),a8(this,en,e=>{let{key:t,shiftKey:i}=e;if(!(i&&("/"===t||"?"===t)||re.includes(t))){this.removeEventListener("keyup",a7(this,en));return}this.keyboardShortcutHandler(e)}),this.associateElement(this);let e={};a9(this,ee,t=>{Object.entries(t).forEach(([t,i])=>{if(t in e&&e[t]===i)return;this.propagateMediaState(t,i);let a=t.toLowerCase(),r=new iy.CustomEvent(t1[a],{composed:!0,detail:i});this.dispatchEvent(r)}),e=t})}static get observedAttributes(){return super.observedAttributes.concat(rt.NO_HOTKEYS,rt.HOTKEYS,rt.DEFAULT_STREAM_TYPE,rt.DEFAULT_SUBTITLES,rt.DEFAULT_DURATION,rt.NO_MUTED_PREF,rt.NO_VOLUME_PREF,rt.LANG,rt.LOOP,rt.LIVE_EDGE_OFFSET,rt.SEEK_TO_LIVE_OFFSET,rt.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return a7(this,X)}set mediaStore(e){var t,i;if(a7(this,X)&&(null==(t=a7(this,et))||t.call(this),a9(this,et,void 0)),a9(this,X,e),!a7(this,X)&&!this.hasAttribute(rt.NO_DEFAULT_STORE)){a6(this,er,es).call(this);return}a9(this,et,null==(i=a7(this,X))?void 0:i.subscribe(a7(this,ee)))}get fullscreenElement(){var e;return null!=(e=a7(this,z))?e:this}set fullscreenElement(e){var t;this.hasAttribute(rt.FULLSCREEN_ELEMENT)&&this.removeAttribute(rt.FULLSCREEN_ELEMENT),a9(this,z,e),null==(t=a7(this,X))||t.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return i$(this,rt.DEFAULT_SUBTITLES)}set defaultSubtitles(e){iB(this,rt.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return iK(this,rt.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){iG(this,rt.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return iW(this,rt.DEFAULT_DURATION)}set defaultDuration(e){iF(this,rt.DEFAULT_DURATION,e)}get noHotkeys(){return i$(this,rt.NO_HOTKEYS)}set noHotkeys(e){iB(this,rt.NO_HOTKEYS,e)}get keysUsed(){return iK(this,rt.KEYS_USED)}set keysUsed(e){iG(this,rt.KEYS_USED,e)}get liveEdgeOffset(){return iW(this,rt.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){iF(this,rt.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return i$(this,rt.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){iB(this,rt.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return i$(this,rt.NO_VOLUME_PREF)}set noVolumePref(e){iB(this,rt.NO_VOLUME_PREF,e)}get noMutedPref(){return i$(this,rt.NO_MUTED_PREF)}set noMutedPref(e){iB(this,rt.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return i$(this,rt.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){iB(this,rt.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return i$(this,rt.NO_DEFAULT_STORE)}set noDefaultStore(e){iB(this,rt.NO_DEFAULT_STORE,e)}get resolvedLang(){return id()}attributeChangedCallback(e,t,i){var a,r,s,n,o,l,d,u,h,c,m,p;if(super.attributeChangedCallback(e,t,i),e===rt.NO_HOTKEYS)i!==t&&""===i?(this.hasAttribute(rt.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):i!==t&&null===i&&this.enableHotkeys(),a6(this,ed,eu).call(this);else if(e===rt.HOTKEYS)a7(this,Z).value=i,a6(this,ed,eu).call(this);else if(e===rt.DEFAULT_SUBTITLES&&i!==t)null==(a=a7(this,X))||a.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(rt.DEFAULT_SUBTITLES)}});else if(e===rt.DEFAULT_STREAM_TYPE)null==(s=a7(this,X))||s.dispatch({type:"optionschangerequest",detail:{defaultStreamType:null!=(r=this.getAttribute(rt.DEFAULT_STREAM_TYPE))?r:void 0}});else if(e===rt.LIVE_EDGE_OFFSET&&i!==t)null==(n=a7(this,X))||n.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(rt.LIVE_EDGE_OFFSET)?+this.getAttribute(rt.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(rt.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(rt.SEEK_TO_LIVE_OFFSET):this.hasAttribute(rt.LIVE_EDGE_OFFSET)?+this.getAttribute(rt.LIVE_EDGE_OFFSET):void 0}});else if(e===rt.SEEK_TO_LIVE_OFFSET&&i!==t)null==(o=a7(this,X))||o.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(rt.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(rt.SEEK_TO_LIVE_OFFSET):this.hasAttribute(rt.LIVE_EDGE_OFFSET)?+this.getAttribute(rt.LIVE_EDGE_OFFSET):void 0}});else if(e===rt.NO_AUTO_SEEK_TO_LIVE)null==(l=a7(this,X))||l.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(rt.NO_AUTO_SEEK_TO_LIVE)}});else if(e===rt.FULLSCREEN_ELEMENT){let e=i?null==(d=this.getRootNode())?void 0:d.getElementById(i):void 0;a9(this,z,e),null==(u=a7(this,X))||u.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else e===rt.LANG&&i!==t?(io(i),null==(h=a7(this,X))||h.dispatch({type:"optionschangerequest",detail:{mediaLang:i}})):e===rt.LOOP&&i!==t?null==(c=a7(this,X))||c.dispatch({type:tj.MEDIA_LOOP_REQUEST,detail:null!=i}):e===rt.NO_VOLUME_PREF&&i!==t?null==(m=a7(this,X))||m.dispatch({type:"optionschangerequest",detail:{noVolumePref:this.hasAttribute(rt.NO_VOLUME_PREF)}}):e===rt.NO_MUTED_PREF&&i!==t&&(null==(p=a7(this,X))||p.dispatch({type:"optionschangerequest",detail:{noMutedPref:this.hasAttribute(rt.NO_MUTED_PREF)}}))}connectedCallback(){var e,t,i;this.associateElement(this),a7(this,X)||this.hasAttribute(rt.NO_DEFAULT_STORE)||a6(this,er,es).call(this),null==(e=a7(this,X))||e.dispatch({type:"documentelementchangerequest",detail:iw}),null==(t=a7(this,X))||t.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement}),super.connectedCallback(),a7(this,X)&&!a7(this,et)&&a9(this,et,null==(i=a7(this,X))?void 0:i.subscribe(a7(this,ee))),void 0!==a7(this,ea)&&a7(this,X)&&this.media&&setTimeout(()=>{var e,t,i;(null==(t=null==(e=this.media)?void 0:e.textTracks)?void 0:t.length)&&(null==(i=a7(this,X))||i.dispatch({type:tj.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:a7(this,ea)}))},0),this.hasAttribute(rt.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,t,i,a,r,s;if(null==(e=super.disconnectedCallback)||e.call(this),this.disableHotkeys(),a7(this,X)){let e=a7(this,X).getState();a9(this,ea,!!(null==(t=e.mediaSubtitlesShowing)?void 0:t.length)),null==(i=a7(this,X))||i.dispatch({type:"fullscreenelementchangerequest",detail:void 0}),null==(a=a7(this,X))||a.dispatch({type:"documentelementchangerequest",detail:void 0}),null==(r=a7(this,X))||r.dispatch({type:tj.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}a7(this,et)&&(null==(s=a7(this,et))||s.call(this),a9(this,et,void 0)),this.unassociateElement(this),a7(this,J)&&(a7(this,J).remove(),a9(this,J,null))}mediaSetCallback(e){var t;super.mediaSetCallback(e),null==(t=a7(this,X))||t.dispatch({type:"mediaelementchangerequest",detail:e}),e.hasAttribute("tabindex")||(e.tabIndex=-1)}mediaUnsetCallback(e){var t;super.mediaUnsetCallback(e),null==(t=a7(this,X))||t.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(e,t){rm(this.mediaStateReceivers,e,t)}associateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;if(t.has(e))return;let i=rp(e,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(tj).forEach(t=>{e.addEventListener(t,a7(this,ei))}),t.set(e,i)}unassociateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;t.has(e)&&(t.get(e)(),t.delete(e),Object.values(tj).forEach(t=>{e.removeEventListener(t,a7(this,ei))}))}registerMediaStateReceiver(e){if(!e)return;let t=this.mediaStateReceivers;!(t.indexOf(e)>-1)&&(t.push(e),a7(this,X)&&Object.entries(a7(this,X).getState()).forEach(([t,i])=>{rm([e],t,i)}))}unregisterMediaStateReceiver(e){let t=this.mediaStateReceivers,i=t.indexOf(e);i<0||t.splice(i,1)}enableHotkeys(){this.addEventListener("keydown",a6(this,eo,el))}disableHotkeys(){this.removeEventListener("keydown",a6(this,eo,el)),this.removeEventListener("keyup",a7(this,en))}get hotkeys(){return a7(this,Z)}set hotkeys(e){iG(this,rt.HOTKEYS,e)}keyboardShortcutHandler(e){var t,i,a,r,s,n,o,l,d;let u,h,c;let m=e.target;if(!((null!=(a=null!=(i=null==(t=m.getAttribute(rt.KEYS_USED))?void 0:t.split(" "))?i:null==m?void 0:m.keysUsed)?a:[]).map(e=>"Space"===e?" ":e).filter(Boolean).includes(e.key)||a7(this,Z).contains(al(e.key)))&&!(e.shiftKey&&("/"===e.key||"?"===e.key)&&a7(this,Z).contains("noshift+/")))switch(e.key){case" ":case"k":u=a7(this,X).getState().mediaPaused?tj.MEDIA_PLAY_REQUEST:tj.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new iy.CustomEvent(u,{composed:!0,bubbles:!0}));break;case"m":u="off"===this.mediaStore.getState().mediaVolumeLevel?tj.MEDIA_UNMUTE_REQUEST:tj.MEDIA_MUTE_REQUEST,this.dispatchEvent(new iy.CustomEvent(u,{composed:!0,bubbles:!0}));break;case"f":u=this.mediaStore.getState().mediaIsFullscreen?tj.MEDIA_EXIT_FULLSCREEN_REQUEST:tj.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new iy.CustomEvent(u,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new iy.CustomEvent(tj.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":case"j":{let e=this.hasAttribute(rt.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(rt.KEYBOARD_BACKWARD_SEEK_OFFSET):10;h=Math.max((null!=(r=this.mediaStore.getState().mediaCurrentTime)?r:0)-e,0),c=new iy.CustomEvent(tj.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break}case"ArrowRight":case"l":{let e=this.hasAttribute(rt.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(rt.KEYBOARD_FORWARD_SEEK_OFFSET):10;h=Math.max((null!=(s=this.mediaStore.getState().mediaCurrentTime)?s:0)+e,0),c=new iy.CustomEvent(tj.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break}case"ArrowUp":{let e=this.hasAttribute(rt.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(rt.KEYBOARD_UP_VOLUME_STEP):.025;h=Math.min((null!=(n=this.mediaStore.getState().mediaVolume)?n:1)+e,1),c=new iy.CustomEvent(tj.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break}case"ArrowDown":{let e=this.hasAttribute(rt.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(rt.KEYBOARD_DOWN_VOLUME_STEP):.025;h=Math.max((null!=(o=this.mediaStore.getState().mediaVolume)?o:1)-e,0),c=new iy.CustomEvent(tj.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break}case"<":h=Math.max((null!=(l=this.mediaStore.getState().mediaPlaybackRate)?l:1)-.25,.25).toFixed(2),c=new iy.CustomEvent(tj.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break;case">":h=Math.min((null!=(d=this.mediaStore.getState().mediaPlaybackRate)?d:1)+.25,2).toFixed(2),c=new iy.CustomEvent(tj.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break;case"/":case"?":e.shiftKey&&a6(this,eh,ec).call(this);break;case"p":u=this.mediaStore.getState().mediaIsPip?tj.MEDIA_EXIT_PIP_REQUEST:tj.MEDIA_ENTER_PIP_REQUEST,c=new iy.CustomEvent(u,{composed:!0,bubbles:!0}),this.dispatchEvent(c)}}}Z=new WeakMap,z=new WeakMap,X=new WeakMap,J=new WeakMap,ee=new WeakMap,et=new WeakMap,ei=new WeakMap,ea=new WeakMap,er=new WeakSet,es=function(){var e;this.mediaStore=a3({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(rt.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(rt.DEFAULT_DURATION)?+this.getAttribute(rt.DEFAULT_DURATION):void 0,defaultStreamType:null!=(e=this.getAttribute(rt.DEFAULT_STREAM_TYPE))?e:void 0,liveEdgeOffset:this.hasAttribute(rt.LIVE_EDGE_OFFSET)?+this.getAttribute(rt.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(rt.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(rt.SEEK_TO_LIVE_OFFSET):this.hasAttribute(rt.LIVE_EDGE_OFFSET)?+this.getAttribute(rt.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(rt.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(rt.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(rt.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(rt.NO_SUBTITLES_LANG_PREF)}})},en=new WeakMap,eo=new WeakSet,el=function(e){var t;let{metaKey:i,altKey:a,ctrlKey:r,key:s,shiftKey:n}=e,o=n&&("/"===s||"?"===s);if(o&&(null==(t=a7(this,J))?void 0:t.open)||i||a||r||!o&&!re.includes(s)){this.removeEventListener("keyup",a7(this,en));return}let l=e.target,d=l instanceof HTMLElement&&("media-volume-range"===l.tagName.toLowerCase()||"media-time-range"===l.tagName.toLowerCase());![" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(s)||a7(this,Z).contains(al(s))||d||e.preventDefault(),this.addEventListener("keyup",a7(this,en),{once:!0})},ed=new WeakSet,eu=function(){a7(this,J)&&(a7(this,J).hotkeys=a7(this,Z).value||void 0,(this.noHotkeys||a7(this,Z).contains("noshift+/"))&&(a7(this,J).open=!1))},eh=new WeakSet,ec=function(){a7(this,J)||(a9(this,J,iw.createElement("media-keyboard-shortcuts-dialog")),a6(this,ed,eu).call(this),this.appendChild(a7(this,J))),a7(this,J).open=!0};let ra=Object.values(tJ),rr=Object.values(tz),rs=e=>{var t,i,a,r;let{observedAttributes:s}=e.constructor;!s&&(null==(t=e.nodeName)?void 0:t.includes("-"))&&(iy.customElements.upgrade(e),{observedAttributes:s}=e.constructor);let n=null==(r=null==(a=null==(i=null==e?void 0:e.getAttribute)?void 0:i.call(e,tZ.MEDIA_CHROME_ATTRIBUTES))?void 0:a.split)?void 0:r.call(a,/\s+/);return Array.isArray(s||n)?(s||n).filter(e=>ra.includes(e)):[]},rn=e=>{var t,i;return(null==(t=e.nodeName)?void 0:t.includes("-"))&&iy.customElements.get(null==(i=e.nodeName)?void 0:i.toLowerCase())&&!(e instanceof iy.customElements.get(e.nodeName.toLowerCase()))&&iy.customElements.upgrade(e),rr.some(t=>t in e)},ro=e=>rn(e)||!!rs(e).length,rl=e=>{var t;return null==(t=null==e?void 0:e.join)?void 0:t.call(e,":")},rd={[tJ.MEDIA_SUBTITLES_LIST]:a_,[tJ.MEDIA_SUBTITLES_SHOWING]:a_,[tJ.MEDIA_SEEKABLE]:rl,[tJ.MEDIA_BUFFERED]:e=>null==e?void 0:e.map(rl).join(" "),[tJ.MEDIA_PREVIEW_COORDS]:e=>null==e?void 0:e.join(" "),[tJ.MEDIA_RENDITION_LIST]:function(e){return null==e?void 0:e.map(t9).join(" ")},[tJ.MEDIA_AUDIO_TRACK_LIST]:function(e){return null==e?void 0:e.map(t6).join(" ")}},ru=async(e,t,i)=>{var a,r;if(e.isConnected||await it(0),"boolean"==typeof i||null==i)return iB(e,t,i);if("number"==typeof i)return iF(e,t,i);if("string"==typeof i)return iG(e,t,i);if(Array.isArray(i)&&!i.length)return e.removeAttribute(t);let s=null!=(r=null==(a=rd[t])?void 0:a.call(rd,i))?r:i;return e.setAttribute(t,s)},rh=e=>{var t;return!!(null==(t=e.closest)?void 0:t.call(e,'*[slot="media"]'))},rc=(e,t)=>{if(rh(e))return;let i=(e,t)=>{var i,a;ro(e)&&t(e);let{children:r=[]}=null!=e?e:{};[...r,...null!=(a=null==(i=null==e?void 0:e.shadowRoot)?void 0:i.children)?a:[]].forEach(e=>rc(e,t))},a=null==e?void 0:e.nodeName.toLowerCase();if(a.includes("-")&&!ro(e)){iy.customElements.whenDefined(a).then(()=>{i(e,t)});return}i(e,t)},rm=(e,t,i)=>{e.forEach(e=>{if(t in e){e[t]=i;return}let a=rs(e),r=t.toLowerCase();a.includes(r)&&ru(e,r,i)})},rp=(e,t,i)=>{rc(e,t);let a=e=>{var i;t(null!=(i=null==e?void 0:e.composedPath()[0])?i:e.target)},r=e=>{var t;i(null!=(t=null==e?void 0:e.composedPath()[0])?t:e.target)};e.addEventListener(tj.REGISTER_MEDIA_STATE_RECEIVER,a),e.addEventListener(tj.UNREGISTER_MEDIA_STATE_RECEIVER,r);let s=[],n=e=>{let a=e.target;"media"!==a.name&&(s.forEach(e=>rc(e,i)),(s=[...a.assignedElements({flatten:!0})]).forEach(e=>rc(e,t)))};e.addEventListener("slotchange",n);let o=new MutationObserver(e=>{e.forEach(e=>{let{addedNodes:a=[],removedNodes:r=[],type:s,target:n,attributeName:o}=e;"childList"===s?(Array.prototype.forEach.call(a,e=>rc(e,t)),Array.prototype.forEach.call(r,e=>rc(e,i))):"attributes"===s&&o===tZ.MEDIA_CHROME_ATTRIBUTES&&(ro(n)?t(n):i(n))})});return o.observe(e,{childList:!0,attributes:!0,subtree:!0}),()=>{rc(e,i),e.removeEventListener("slotchange",n),o.disconnect(),e.removeEventListener(tj.REGISTER_MEDIA_STATE_RECEIVER,a),e.removeEventListener(tj.UNREGISTER_MEDIA_STATE_RECEIVER,r)}};iy.customElements.get("media-controller")||iy.customElements.define("media-controller",ri);let rE="placement",rv="bounds";class rb extends iy.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var e,t;if(!ix(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let i=this.placement;if("left"===i||"right"===i){this.style.removeProperty("--media-tooltip-offset-x");return}let a=getComputedStyle(this),r=null!=(e=iP(this,"#"+this.bounds))?e:null!=(t=function(e){var t;let{MEDIA_CONTROLLER:i}=tZ,a=e.getAttribute(i);if(a)return null==(t=function(e){var t;let i=null==(t=null==e?void 0:e.getRootNode)?void 0:t.call(e);return i instanceof ShadowRoot||i instanceof Document?i:null}(e))?void 0:t.getElementById(a)}(this))?t:iP(this,"media-controller");if(!r)return;let{x:s,width:n}=r.getBoundingClientRect(),{x:o,width:l}=this.getBoundingClientRect(),d=a.getPropertyValue("--media-tooltip-offset-x"),u=d?parseFloat(d.replace("px","")):0,h=a.getPropertyValue("--media-tooltip-container-margin"),c=h?parseFloat(h.replace("px","")):0,m=o-s+u-c,p=o+l-(s+n)+u+c;if(m<0){this.style.setProperty("--media-tooltip-offset-x",`${m}px`);return}if(p>0){this.style.setProperty("--media-tooltip-offset-x",`${p}px`);return}this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[rE,rv]}get placement(){return iK(this,rE)}set placement(e){iG(this,rE,e)}get bounds(){return iK(this,rv)}set bounds(e){iG(this,rv,e)}}rb.shadowRootOptions={mode:"open"},rb.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `},iy.customElements.get("media-tooltip")||iy.customElements.define("media-tooltip",rb);var rg=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},rA=(e,t,i)=>(rg(e,t,"read from private field"),i?i.call(e):t.get(e)),rf=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},r_=(e,t,i,a)=>(rg(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),rT=(e,t,i)=>(rg(e,t,"access private method"),i);let rI={TOOLTIP_PLACEMENT:"tooltipplacement",DISABLED:"disabled",NO_TOOLTIP:"notooltip"};class ry extends iy.HTMLElement{constructor(){if(super(),rf(this,eE),rf(this,ef),rf(this,em,void 0),this.preventClick=!1,this.tooltipEl=null,rf(this,ep,e=>{this.preventClick||this.handleClick(e),setTimeout(rA(this,eb),0)}),rf(this,eb,()=>{var e,t;null==(t=null==(e=this.tooltipEl)?void 0:e.updateXOffset)||t.call(e)}),rf(this,eg,e=>{let{key:t}=e;if(!this.keysUsed.includes(t)){this.removeEventListener("keyup",rA(this,eg));return}this.preventClick||this.handleClick(e)}),rf(this,eA,e=>{let{metaKey:t,altKey:i,key:a}=e;if(t||i||!this.keysUsed.includes(a)){this.removeEventListener("keyup",rA(this,eg));return}this.addEventListener("keyup",rA(this,eg),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",rI.TOOLTIP_PLACEMENT,tZ.MEDIA_CONTROLLER,tJ.MEDIA_LANG]}enable(){this.addEventListener("click",rA(this,ep)),this.addEventListener("keydown",rA(this,eA)),this.tabIndex=0}disable(){this.removeEventListener("click",rA(this,ep)),this.removeEventListener("keydown",rA(this,eA)),this.removeEventListener("keyup",rA(this,eg)),this.tabIndex=-1}attributeChangedCallback(e,t,i){var a,r,s,n,o;e===tZ.MEDIA_CONTROLLER?(t&&(null==(r=null==(a=rA(this,em))?void 0:a.unassociateElement)||r.call(a,this),r_(this,em,null)),i&&this.isConnected&&(r_(this,em,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(n=rA(this,em))?void 0:n.associateElement)||o.call(n,this))):"disabled"===e&&i!==t?null==i?this.enable():this.disable():e===rI.TOOLTIP_PLACEMENT&&this.tooltipEl&&i!==t?this.tooltipEl.placement=i:e===tJ.MEDIA_LANG&&(this.shadowRoot.querySelector('slot[name="tooltip-content"]').innerHTML=this.constructor.getTooltipContentHTML()),rT(this,eE,ev).call(this)&&rA(this,eb).call(this)}connectedCallback(){var e,t,i;let{style:a}=iV(this.shadowRoot,":host");a.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");let r=this.getAttribute(tZ.MEDIA_CONTROLLER);r&&(r_(this,em,null==(e=this.getRootNode())?void 0:e.getElementById(r)),null==(i=null==(t=rA(this,em))?void 0:t.associateElement)||i.call(t,this)),iy.customElements.whenDefined("media-tooltip").then(()=>rT(this,ef,e_).call(this))}disconnectedCallback(){var e,t;this.disable(),null==(t=null==(e=rA(this,em))?void 0:e.unassociateElement)||t.call(e,this),r_(this,em,null),this.removeEventListener("mouseenter",rA(this,eb)),this.removeEventListener("focus",rA(this,eb)),this.removeEventListener("click",rA(this,ep))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return iK(this,rI.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){iG(this,rI.TOOLTIP_PLACEMENT,e)}get mediaController(){return iK(this,tZ.MEDIA_CONTROLLER)}set mediaController(e){iG(this,tZ.MEDIA_CONTROLLER,e)}get disabled(){return i$(this,rI.DISABLED)}set disabled(e){iB(this,rI.DISABLED,e)}get noTooltip(){return i$(this,rI.NO_TOOLTIP)}set noTooltip(e){iB(this,rI.NO_TOOLTIP,e)}handleClick(e){}}em=new WeakMap,ep=new WeakMap,eE=new WeakSet,ev=function(){try{return this.matches(":hover, :focus-visible")}catch{return this.matches(":hover, :focus")}},eb=new WeakMap,eg=new WeakMap,eA=new WeakMap,ef=new WeakSet,e_=function(){this.addEventListener("mouseenter",rA(this,eb)),this.addEventListener("focus",rA(this,eb)),this.addEventListener("click",rA(this,ep));let e=this.tooltipPlacement;e&&this.tooltipEl&&(this.tooltipEl.placement=e)},ry.shadowRootOptions={mode:"open"},ry.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${rb.shadowRootOptions.mode}">
          ${rb.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(e)}
        </slot>
      </media-tooltip>
    </slot>
  `},ry.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},ry.getTooltipContentHTML=function(){return""},iy.customElements.get("media-chrome-button")||iy.customElements.define("media-chrome-button",ry);let rw=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`,rS=e=>{let t=e.mediaIsAirplaying?iu("stop airplay"):iu("start airplay");e.setAttribute("aria-label",t)};class rk extends ry{static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_IS_AIRPLAYING,tJ.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),rS(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===tJ.MEDIA_IS_AIRPLAYING&&rS(this)}get mediaIsAirplaying(){return i$(this,tJ.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){iB(this,tJ.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return iK(this,tJ.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){iG(this,tJ.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){let e=new iy.CustomEvent(tj.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}}rk.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tJ.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${tJ.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${tJ.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${tJ.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${rw}</slot>
      <slot name="exit">${rw}</slot>
    </slot>
  `},rk.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${iu("start airplay")}</slot>
    <slot name="tooltip-exit">${iu("stop airplay")}</slot>
  `},iy.customElements.get("media-airplay-button")||iy.customElements.define("media-airplay-button",rk);let rL=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,rM=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,rR=e=>{e.setAttribute("aria-checked",aS(e).toString())};class rD extends ry{static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_SUBTITLES_LIST,tJ.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","switch"),this.setAttribute("aria-label",iu("closed captions")),rR(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===tJ.MEDIA_SUBTITLES_SHOWING&&rR(this)}get mediaSubtitlesList(){return rC(this,tJ.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){rO(this,tJ.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return rC(this,tJ.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){rO(this,tJ.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new iy.CustomEvent(tj.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}}rD.getSlotTemplateHTML=function(e){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${rL}</slot>
      <slot name="off">${rM}</slot>
    </slot>
  `},rD.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enable">${iu("Enable captions")}</slot>
    <slot name="tooltip-disable">${iu("Disable captions")}</slot>
  `};let rC=(e,t)=>{let i=e.getAttribute(t);return i?ag(i):[]},rO=(e,t,i)=>{if(!(null==i?void 0:i.length)){e.removeAttribute(t);return}let a=a_(i);e.getAttribute(t)!==a&&e.setAttribute(t,a)};iy.customElements.get("media-captions-button")||iy.customElements.define("media-captions-button",rD);let rN=e=>{let t=e.mediaIsCasting?iu("stop casting"):iu("start casting");e.setAttribute("aria-label",t)};class rU extends ry{static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_IS_CASTING,tJ.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),rN(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===tJ.MEDIA_IS_CASTING&&rN(this)}get mediaIsCasting(){return i$(this,tJ.MEDIA_IS_CASTING)}set mediaIsCasting(e){iB(this,tJ.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return iK(this,tJ.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){iG(this,tJ.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){let e=this.mediaIsCasting?tj.MEDIA_EXIT_CAST_REQUEST:tj.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new iy.CustomEvent(e,{composed:!0,bubbles:!0}))}}rU.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tJ.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${tJ.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${tJ.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${tJ.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg></slot>
      <slot name="exit"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg></slot>
    </slot>
  `},rU.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${iu("Start casting")}</slot>
    <slot name="tooltip-exit">${iu("Stop casting")}</slot>
  `},iy.customElements.get("media-cast-button")||iy.customElements.define("media-cast-button",rU);var rP=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},rx=(e,t,i)=>(rP(e,t,"read from private field"),i?i.call(e):t.get(e)),rV=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},rH=(e,t,i,a)=>(rP(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),rW=(e,t,i)=>(rP(e,t,"access private method"),i);class rF extends iy.HTMLElement{constructor(){if(super(),rV(this,eD),rV(this,eO),rV(this,eU),rV(this,ex),rV(this,eH),rV(this,eF),rV(this,eB),rV(this,eG),rV(this,eT,void 0),rV(this,eI,void 0),rV(this,ey,void 0),rV(this,ew,void 0),rV(this,eS,{}),rV(this,ek,[]),rV(this,eL,()=>{if(this.range.matches(":focus-visible")){let{style:e}=iV(this.shadowRoot,":host");e.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),rV(this,eM,()=>{let{style:e}=iV(this.shadowRoot,":host");e.removeProperty("--_focus-visible-box-shadow")}),rV(this,eR,()=>{let e=this.shadowRoot.querySelector("#segments-clipping");e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.container=this.shadowRoot.querySelector("#container"),rH(this,ey,this.shadowRoot.querySelector("#startpoint")),rH(this,ew,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",tZ.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,i){var a,r,s,n,o;e===tZ.MEDIA_CONTROLLER?(t&&(null==(r=null==(a=rx(this,eT))?void 0:a.unassociateElement)||r.call(a,this),rH(this,eT,null)),i&&this.isConnected&&(rH(this,eT,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(n=rx(this,eT))?void 0:n.associateElement)||o.call(n,this))):("disabled"===e||"aria-disabled"===e&&t!==i)&&(null==i?(this.range.removeAttribute(e),rW(this,eO,eN).call(this)):(this.range.setAttribute(e,i),rW(this,eU,eP).call(this)))}connectedCallback(){var e,t,i;let{style:a}=iV(this.shadowRoot,":host");a.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),rx(this,eS).pointer=iV(this.shadowRoot,"#pointer"),rx(this,eS).progress=iV(this.shadowRoot,"#progress"),rx(this,eS).thumb=iV(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),rx(this,eS).activeSegment=iV(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let r=this.getAttribute(tZ.MEDIA_CONTROLLER);r&&(rH(this,eT,null==(e=this.getRootNode())?void 0:e.getElementById(r)),null==(i=null==(t=rx(this,eT))?void 0:t.associateElement)||i.call(t,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",rx(this,eL)),this.shadowRoot.addEventListener("focusout",rx(this,eM)),rW(this,eO,eN).call(this),iM(this.container,rx(this,eR))}disconnectedCallback(){var e,t;rW(this,eU,eP).call(this),null==(t=null==(e=rx(this,eT))?void 0:e.unassociateElement)||t.call(e,this),rH(this,eT,null),this.shadowRoot.removeEventListener("focusin",rx(this,eL)),this.shadowRoot.removeEventListener("focusout",rx(this,eM)),iR(this.container,rx(this,eR))}updatePointerBar(e){var t;null==(t=rx(this,eS).pointer)||t.style.setProperty("width",`${100*this.getPointerRatio(e)}%`)}updateBar(){var e,t;let i=100*this.range.valueAsNumber;null==(e=rx(this,eS).progress)||e.style.setProperty("width",`${i}%`),null==(t=rx(this,eS).thumb)||t.style.setProperty("left",`${i}%`)}updateSegments(e){let t=this.shadowRoot.querySelector("#segments-clipping");if(t.textContent="",this.container.classList.toggle("segments",!!(null==e?void 0:e.length)),!(null==e?void 0:e.length))return;let i=[...new Set([+this.range.min,...e.flatMap(e=>[e.start,e.end]),+this.range.max])];rH(this,ek,[...i]);let a=i.pop();for(let[e,r]of i.entries()){let[s,n]=[0===e,e===i.length-1],o=s?"calc(var(--segments-gap) / -1)":`${100*r}%`,l=n?a:i[e+1],d=`calc(${(l-r)*100}%${s||n?"":" - var(--segments-gap)"})`,u=iw.createElementNS("http://www.w3.org/2000/svg","rect"),h=iH(this.shadowRoot,`#segments-clipping rect:nth-child(${e+1})`);h.style.setProperty("x",o),h.style.setProperty("width",d),t.append(u)}}getPointerRatio(e){return function(e,t,i,a){let r=a.x-i.x,s=a.y-i.y,n=r*r+s*s;return 0===n?0:Math.max(0,Math.min(1,((e-i.x)*r+(t-i.y)*s)/n))}(e.clientX,e.clientY,rx(this,ey).getBoundingClientRect(),rx(this,ew).getBoundingClientRect())}get dragging(){return this.hasAttribute("dragging")}handleEvent(e){switch(e.type){case"pointermove":rW(this,eG,eq).call(this,e);break;case"input":this.updateBar();break;case"pointerenter":rW(this,eH,eW).call(this,e);break;case"pointerdown":rW(this,ex,eV).call(this,e);break;case"pointerup":rW(this,eF,e$).call(this);break;case"pointerleave":rW(this,eB,eK).call(this)}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}}eT=new WeakMap,eI=new WeakMap,ey=new WeakMap,ew=new WeakMap,eS=new WeakMap,ek=new WeakMap,eL=new WeakMap,eM=new WeakMap,eR=new WeakMap,eD=new WeakSet,eC=function(e){let t=rx(this,eS).activeSegment;if(!t)return;let i=this.getPointerRatio(e),a=rx(this,ek).findIndex((e,t,a)=>{let r=a[t+1];return null!=r&&i>=e&&i<=r}),r=`#segments-clipping rect:nth-child(${a+1})`;t.selectorText==r&&t.style.transform||(t.selectorText=r,t.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))},eO=new WeakSet,eN=function(){!this.hasAttribute("disabled")&&this.isConnected&&(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))},eU=new WeakSet,eP=function(){var e,t;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),this.removeEventListener("pointerleave",this),null==(e=iy.window)||e.removeEventListener("pointerup",this),null==(t=iy.window)||t.removeEventListener("pointermove",this)},ex=new WeakSet,eV=function(e){var t;rH(this,eI,e.composedPath().includes(this.range)),null==(t=iy.window)||t.addEventListener("pointerup",this,{once:!0})},eH=new WeakSet,eW=function(e){var t;"mouse"!==e.pointerType&&rW(this,ex,eV).call(this,e),this.addEventListener("pointerleave",this,{once:!0}),null==(t=iy.window)||t.addEventListener("pointermove",this)},eF=new WeakSet,e$=function(){var e;null==(e=iy.window)||e.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")},eB=new WeakSet,eK=function(){var e,t;this.removeEventListener("pointerleave",this),null==(e=iy.window)||e.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),null==(t=rx(this,eS).activeSegment)||t.style.removeProperty("transform")},eG=new WeakSet,eq=function(e){("pen"!==e.pointerType||0!==e.buttons)&&(this.toggleAttribute("dragging",1===e.buttons||"mouse"!==e.pointerType),this.updatePointerBar(e),rW(this,eD,eC).call(this,e),this.dragging&&("mouse"!==e.pointerType||!rx(this,eI))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(e),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))))},rF.shadowRootOptions={mode:"open"},rF.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(e)}
    </div>
    <div id="rightgap"></div>
  `},rF.getContainerTemplateHTML=function(e){return""},iy.customElements.get("media-chrome-range")||iy.customElements.define("media-chrome-range",rF);var r$=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},rB=(e,t,i)=>(r$(e,t,"read from private field"),i?i.call(e):t.get(e)),rK=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},rG=(e,t,i,a)=>(r$(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class rq extends iy.HTMLElement{constructor(){if(super(),rK(this,eY,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tZ.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,i){var a,r,s,n,o;e===tZ.MEDIA_CONTROLLER&&(t&&(null==(r=null==(a=rB(this,eY))?void 0:a.unassociateElement)||r.call(a,this),rG(this,eY,null)),i&&this.isConnected&&(rG(this,eY,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(n=rB(this,eY))?void 0:n.associateElement)||o.call(n,this)))}connectedCallback(){var e,t,i;let a=this.getAttribute(tZ.MEDIA_CONTROLLER);a&&(rG(this,eY,null==(e=this.getRootNode())?void 0:e.getElementById(a)),null==(i=null==(t=rB(this,eY))?void 0:t.associateElement)||i.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=rB(this,eY))?void 0:e.unassociateElement)||t.call(e,this),rG(this,eY,null)}}eY=new WeakMap,rq.shadowRootOptions={mode:"open"},rq.getTemplateHTML=function(e){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `},iy.customElements.get("media-control-bar")||iy.customElements.define("media-control-bar",rq);var rY=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},rQ=(e,t,i)=>(rY(e,t,"read from private field"),i?i.call(e):t.get(e)),rj=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},rZ=(e,t,i,a)=>(rY(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class rz extends iy.HTMLElement{constructor(){if(super(),rj(this,eQ,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tZ.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,i){var a,r,s,n,o;e===tZ.MEDIA_CONTROLLER&&(t&&(null==(r=null==(a=rQ(this,eQ))?void 0:a.unassociateElement)||r.call(a,this),rZ(this,eQ,null)),i&&this.isConnected&&(rZ(this,eQ,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(n=rQ(this,eQ))?void 0:n.associateElement)||o.call(n,this)))}connectedCallback(){var e,t,i;let{style:a}=iV(this.shadowRoot,":host");a.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let r=this.getAttribute(tZ.MEDIA_CONTROLLER);r&&(rZ(this,eQ,null==(e=this.getRootNode())?void 0:e.getElementById(r)),null==(i=null==(t=rQ(this,eQ))?void 0:t.associateElement)||i.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=rQ(this,eQ))?void 0:e.unassociateElement)||t.call(e,this),rZ(this,eQ,null)}}eQ=new WeakMap,rz.shadowRootOptions={mode:"open"},rz.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}
  `},rz.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},iy.customElements.get("media-text-display")||iy.customElements.define("media-text-display",rz);var rX=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},rJ=(e,t,i)=>(rX(e,t,"read from private field"),i?i.call(e):t.get(e)),r0=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},r1=(e,t,i,a)=>(rX(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class r2 extends rz{constructor(){var e;super(),r0(this,ej,void 0),r1(this,ej,this.shadowRoot.querySelector("slot")),rJ(this,ej).textContent=ip(null!=(e=this.mediaDuration)?e:0)}static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_DURATION]}attributeChangedCallback(e,t,i){e===tJ.MEDIA_DURATION&&(rJ(this,ej).textContent=ip(+i)),super.attributeChangedCallback(e,t,i)}get mediaDuration(){return iW(this,tJ.MEDIA_DURATION)}set mediaDuration(e){iF(this,tJ.MEDIA_DURATION,e)}}ej=new WeakMap,r2.getSlotTemplateHTML=function(e,t){return`
    <slot>${ip(t.mediaDuration)}</slot>
  `},iy.customElements.get("media-duration-display")||iy.customElements.define("media-duration-display",r2);let r5={2:iu("Network Error"),3:iu("Decode Error"),4:iu("Source Not Supported"),5:iu("Encryption Error")},r3={2:iu("A network error caused the media download to fail."),3:iu("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:iu("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:iu("The media is encrypted and there are no keys to decrypt it.")},r4=e=>{var t,i;return 1===e.code?null:{title:null!=(t=r5[e.code])?t:`Error ${e.code}`,message:null!=(i=r3[e.code])?i:e.message}};var r7=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},r8=(e,t,i)=>(r7(e,t,"read from private field"),i?i.call(e):t.get(e)),r9=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},r6=(e,t,i,a)=>(r7(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);function se(e){var t;let{title:i,message:a}=null!=(t=r4(e))?t:{},r=ia(e.code),s="";return i&&(s+=`<slot name="error-${r}-title"><h3>${ia(i)}</h3></slot>`),a&&(s+=`<slot name="error-${r}-message"><p>${ia(a)}</p></slot>`),s}let st=[tJ.MEDIA_ERROR_CODE,tJ.MEDIA_ERROR_MESSAGE];class si extends ai{constructor(){super(...arguments),r9(this,eZ,null)}static get observedAttributes(){return[...super.observedAttributes,...st]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,t,i){var a;if(super.attributeChangedCallback(e,t,i),!st.includes(e))return;let r=null!=(a=this.mediaError)?a:{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=r.code&&null!==r4(r),this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(r),!this.hasAttribute("aria-label"))){let{title:e}=r4(r);e&&this.setAttribute("aria-label",e)}}get mediaError(){return r8(this,eZ)}set mediaError(e){r6(this,eZ,e)}get mediaErrorCode(){return iW(this,"mediaerrorcode")}set mediaErrorCode(e){iF(this,"mediaerrorcode",e)}get mediaErrorMessage(){return iK(this,"mediaerrormessage")}set mediaErrorMessage(e){iG(this,"mediaerrormessage",e)}}eZ=new WeakMap,si.getSlotTemplateHTML=function(e){let t=+e.mediaerrorcode;return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${t}" id="content">
      ${se({code:t,message:e.mediaerrormessage})}
    </slot>
  `},si.formatErrorMessage=se,iy.customElements.get("media-error-dialog")||iy.customElements.define("media-error-dialog",si);var sa=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},sr=(e,t,i)=>(sa(e,t,"read from private field"),i?i.call(e):t.get(e)),ss=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},sn=(e,t,i,a)=>(sa(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let so=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,sl=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,sd=e=>{let t=e.mediaIsFullscreen?iu("exit fullscreen mode"):iu("enter fullscreen mode");e.setAttribute("aria-label",t)};class su extends ry{constructor(){super(...arguments),ss(this,ez,null)}static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_IS_FULLSCREEN,tJ.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),sd(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===tJ.MEDIA_IS_FULLSCREEN&&sd(this)}get mediaFullscreenUnavailable(){return iK(this,tJ.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){iG(this,tJ.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return i$(this,tJ.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){iB(this,tJ.MEDIA_IS_FULLSCREEN,e)}handleClick(e){sn(this,ez,e);let t=sr(this,ez) instanceof PointerEvent,i=this.mediaIsFullscreen?new iy.CustomEvent(tj.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new iy.CustomEvent(tj.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(i)}}ez=new WeakMap,su.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tJ.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${tJ.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${tJ.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${tJ.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${so}</slot>
      <slot name="exit">${sl}</slot>
    </slot>
  `},su.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${iu("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${iu("Exit fullscreen mode")}</slot>
  `},iy.customElements.get("media-fullscreen-button")||iy.customElements.define("media-fullscreen-button",su);let{MEDIA_TIME_IS_LIVE:sh,MEDIA_PAUSED:sc}=tJ,{MEDIA_SEEK_TO_LIVE_REQUEST:sm,MEDIA_PLAY_REQUEST:sp}=tj,sE=e=>{var t;let i=e.mediaPaused||!e.mediaTimeIsLive,a=i?iu("seek to live"):iu("playing live");e.setAttribute("aria-label",a);let r=null==(t=e.shadowRoot)?void 0:t.querySelector('slot[name="text"]');r&&(r.textContent=iu("live")),i?e.removeAttribute("aria-disabled"):e.setAttribute("aria-disabled","true")};class sv extends ry{static get observedAttributes(){return[...super.observedAttributes,sh,sc]}connectedCallback(){super.connectedCallback(),sE(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),sE(this)}get mediaPaused(){return i$(this,tJ.MEDIA_PAUSED)}set mediaPaused(e){iB(this,tJ.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return i$(this,tJ.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){iB(this,tJ.MEDIA_TIME_IS_LIVE,e)}handleClick(){(this.mediaPaused||!this.mediaTimeIsLive)&&(this.dispatchEvent(new iy.CustomEvent(sm,{composed:!0,bubbles:!0})),this.hasAttribute(sc)&&this.dispatchEvent(new iy.CustomEvent(sp,{composed:!0,bubbles:!0})))}}sv.getSlotTemplateHTML=function(e){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${sh}]:not([${sc}])) slot[name=indicator] > *,
      :host([${sh}]:not([${sc}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${sh}]:not([${sc}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator"><svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg></slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${iu("live")}</slot>
  `},iy.customElements.get("media-live-button")||iy.customElements.define("media-live-button",sv);var sb=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},sg=(e,t,i)=>(sb(e,t,"read from private field"),i?i.call(e):t.get(e)),sA=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},sf=(e,t,i,a)=>(sb(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let s_="loadingdelay",sT="noautohide",sI=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`;class sy extends iy.HTMLElement{constructor(){if(super(),sA(this,eX,void 0),sA(this,eJ,500),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tZ.MEDIA_CONTROLLER,tJ.MEDIA_PAUSED,tJ.MEDIA_LOADING,s_]}attributeChangedCallback(e,t,i){var a,r,s,n,o;e===s_&&t!==i?this.loadingDelay=Number(i):e===tZ.MEDIA_CONTROLLER&&(t&&(null==(r=null==(a=sg(this,eX))?void 0:a.unassociateElement)||r.call(a,this),sf(this,eX,null)),i&&this.isConnected&&(sf(this,eX,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(n=sg(this,eX))?void 0:n.associateElement)||o.call(n,this)))}connectedCallback(){var e,t,i;let a=this.getAttribute(tZ.MEDIA_CONTROLLER);a&&(sf(this,eX,null==(e=this.getRootNode())?void 0:e.getElementById(a)),null==(i=null==(t=sg(this,eX))?void 0:t.associateElement)||i.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=sg(this,eX))?void 0:e.unassociateElement)||t.call(e,this),sf(this,eX,null)}get loadingDelay(){return sg(this,eJ)}set loadingDelay(e){sf(this,eJ,e);let{style:t}=iV(this.shadowRoot,":host");t.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return i$(this,tJ.MEDIA_PAUSED)}set mediaPaused(e){iB(this,tJ.MEDIA_PAUSED,e)}get mediaLoading(){return i$(this,tJ.MEDIA_LOADING)}set mediaLoading(e){iB(this,tJ.MEDIA_LOADING,e)}get mediaController(){return iK(this,tZ.MEDIA_CONTROLLER)}set mediaController(e){iG(this,tZ.MEDIA_CONTROLLER,e)}get noAutohide(){return i$(this,sT)}set noAutohide(e){iB(this,sT,e)}}eX=new WeakMap,eJ=new WeakMap,sy.shadowRootOptions={mode:"open"},sy.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, 500ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${tJ.MEDIA_LOADING}]:not([${tJ.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${tJ.MEDIA_LOADING}]:not([${tJ.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${tJ.MEDIA_LOADING}]:not([${tJ.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${sI}</slot>
    <div id="status" role="status" aria-live="polite">${iu("media loading")}</div>
  `},iy.customElements.get("media-loading-indicator")||iy.customElements.define("media-loading-indicator",sy);let sw=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,sS=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,sk=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,sL=e=>{let t="off"===e.mediaVolumeLevel?iu("unmute"):iu("mute");e.setAttribute("aria-label",t)};class sM extends ry{static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),sL(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===tJ.MEDIA_VOLUME_LEVEL&&sL(this)}get mediaVolumeLevel(){return iK(this,tJ.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){iG(this,tJ.MEDIA_VOLUME_LEVEL,e)}handleClick(){let e="off"===this.mediaVolumeLevel?tj.MEDIA_UNMUTE_REQUEST:tj.MEDIA_MUTE_REQUEST;this.dispatchEvent(new iy.CustomEvent(e,{composed:!0,bubbles:!0}))}}sM.getSlotTemplateHTML=function(e){return`
    <style>
      :host(:not([${tJ.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${tJ.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${tJ.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${tJ.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${tJ.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${tJ.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${tJ.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${sw}</slot>
      <slot name="low">${sS}</slot>
      <slot name="medium">${sS}</slot>
      <slot name="high">${sk}</slot>
    </slot>
  `},sM.getTooltipContentHTML=function(){return`
    <slot name="tooltip-mute">${iu("Mute")}</slot>
    <slot name="tooltip-unmute">${iu("Unmute")}</slot>
  `},iy.customElements.get("media-mute-button")||iy.customElements.define("media-mute-button",sM);let sR=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,sD=e=>{let t=e.mediaIsPip?iu("exit picture in picture mode"):iu("enter picture in picture mode");e.setAttribute("aria-label",t)};class sC extends ry{static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_IS_PIP,tJ.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),sD(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===tJ.MEDIA_IS_PIP&&sD(this)}get mediaPipUnavailable(){return iK(this,tJ.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){iG(this,tJ.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return i$(this,tJ.MEDIA_IS_PIP)}set mediaIsPip(e){iB(this,tJ.MEDIA_IS_PIP,e)}handleClick(){let e=this.mediaIsPip?tj.MEDIA_EXIT_PIP_REQUEST:tj.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new iy.CustomEvent(e,{composed:!0,bubbles:!0}))}}sC.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tJ.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${tJ.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${tJ.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${tJ.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${sR}</slot>
      <slot name="exit">${sR}</slot>
    </slot>
  `},sC.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${iu("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${iu("Exit picture in picture mode")}</slot>
  `},iy.customElements.get("media-pip-button")||iy.customElements.define("media-pip-button",sC);var sO=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},sN=(e,t,i)=>(sO(e,t,"read from private field"),i?i.call(e):t.get(e)),sU=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)};let sP="rates",sx=[1,1.2,1.5,1.7,2];function sV(e){return Math.round(100*e)/100}class sH extends ry{constructor(){var e;super(),sU(this,e0,new aE(this,sP,{defaultValue:sx})),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${sV(null!=(e=this.mediaPlaybackRate)?e:1)}x`}static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_PLAYBACK_RATE,sP]}attributeChangedCallback(e,t,i){if(super.attributeChangedCallback(e,t,i),e===sP&&(sN(this,e0).value=i),e===tJ.MEDIA_PLAYBACK_RATE){let e=i?+i:Number.NaN,t=sV(Number.isNaN(e)?1:e);this.container.innerHTML=`${t}x`,this.setAttribute("aria-label",iu("Playback rate {playbackRate}",{playbackRate:t}))}}get rates(){return sN(this,e0)}set rates(e){e?Array.isArray(e)?sN(this,e0).value=e.join(" "):"string"==typeof e&&(sN(this,e0).value=e):sN(this,e0).value=""}get mediaPlaybackRate(){return iW(this,tJ.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){iF(this,tJ.MEDIA_PLAYBACK_RATE,e)}handleClick(){var e,t;let i=Array.from(sN(this,e0).values(),e=>+e).sort((e,t)=>e-t),a=null!=(t=null!=(e=i.find(e=>e>this.mediaPlaybackRate))?e:i[0])?t:1,r=new iy.CustomEvent(tj.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:a});this.dispatchEvent(r)}}e0=new WeakMap,sH.getSlotTemplateHTML=function(e){let t=e.mediaplaybackrate?sV(+e.mediaplaybackrate):1;return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${t}x</slot>
  `},sH.getTooltipContentHTML=function(){return iu("Playback rate")},iy.customElements.get("media-playback-rate-button")||iy.customElements.define("media-playback-rate-button",sH);let sW=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,sF=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,s$=e=>{let t=e.mediaPaused?iu("play"):iu("pause");e.setAttribute("aria-label",t)};class sB extends ry{static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_PAUSED,tJ.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),s$(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),(e===tJ.MEDIA_PAUSED||e===tJ.MEDIA_LANG)&&s$(this)}get mediaPaused(){return i$(this,tJ.MEDIA_PAUSED)}set mediaPaused(e){iB(this,tJ.MEDIA_PAUSED,e)}handleClick(){let e=this.mediaPaused?tj.MEDIA_PLAY_REQUEST:tj.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new iy.CustomEvent(e,{composed:!0,bubbles:!0}))}}sB.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tJ.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${tJ.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${tJ.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${tJ.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${sW}</slot>
      <slot name="pause">${sF}</slot>
    </slot>
  `},sB.getTooltipContentHTML=function(){return`
    <slot name="tooltip-play">${iu("Play")}</slot>
    <slot name="tooltip-pause">${iu("Pause")}</slot>
  `},iy.customElements.get("media-play-button")||iy.customElements.define("media-play-button",sB);let sK={PLACEHOLDER_SRC:"placeholdersrc",SRC:"src"},sG=e=>{e.style.removeProperty("background-image")},sq=(e,t)=>{e.style["background-image"]=`url('${t}')`};class sY extends iy.HTMLElement{static get observedAttributes(){return[sK.PLACEHOLDER_SRC,sK.SRC]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(e,t,i){e===sK.SRC&&(null==i?this.image.removeAttribute(sK.SRC):this.image.setAttribute(sK.SRC,i)),e===sK.PLACEHOLDER_SRC&&(null==i?sG(this.image):sq(this.image,i))}get placeholderSrc(){return iK(this,sK.PLACEHOLDER_SRC)}set placeholderSrc(e){iG(this,sK.SRC,e)}get src(){return iK(this,sK.SRC)}set src(e){iG(this,sK.SRC,e)}}sY.shadowRootOptions={mode:"open"},sY.getTemplateHTML=function(e){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `},iy.customElements.get("media-poster-image")||iy.customElements.define("media-poster-image",sY);var sQ=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},sj=(e,t,i)=>(sQ(e,t,"read from private field"),i?i.call(e):t.get(e)),sZ=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},sz=(e,t,i,a)=>(sQ(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class sX extends rz{constructor(){super(),sZ(this,e1,void 0),sz(this,e1,this.shadowRoot.querySelector("slot"))}static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_PREVIEW_CHAPTER,tJ.MEDIA_LANG]}attributeChangedCallback(e,t,i){if(super.attributeChangedCallback(e,t,i),(e===tJ.MEDIA_PREVIEW_CHAPTER||e===tJ.MEDIA_LANG)&&i!==t&&null!=i){if(sj(this,e1).textContent=i,""!==i){let e=iu("chapter: {chapterName}",{chapterName:i});this.setAttribute("aria-valuetext",e)}else this.removeAttribute("aria-valuetext")}}get mediaPreviewChapter(){return iK(this,tJ.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){iG(this,tJ.MEDIA_PREVIEW_CHAPTER,e)}}e1=new WeakMap,iy.customElements.get("media-preview-chapter-display")||iy.customElements.define("media-preview-chapter-display",sX);var sJ=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},s0=(e,t,i)=>(sJ(e,t,"read from private field"),i?i.call(e):t.get(e)),s1=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},s2=(e,t,i,a)=>(sJ(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class s5 extends iy.HTMLElement{constructor(){if(super(),s1(this,e2,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=iD(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tZ.MEDIA_CONTROLLER,tJ.MEDIA_PREVIEW_IMAGE,tJ.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,t,i;let a=this.getAttribute(tZ.MEDIA_CONTROLLER);a&&(s2(this,e2,null==(e=this.getRootNode())?void 0:e.getElementById(a)),null==(i=null==(t=s0(this,e2))?void 0:t.associateElement)||i.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=s0(this,e2))?void 0:e.unassociateElement)||t.call(e,this),s2(this,e2,null)}attributeChangedCallback(e,t,i){var a,r,s,n,o;[tJ.MEDIA_PREVIEW_IMAGE,tJ.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===tZ.MEDIA_CONTROLLER&&(t&&(null==(r=null==(a=s0(this,e2))?void 0:a.unassociateElement)||r.call(a,this),s2(this,e2,null)),i&&this.isConnected&&(s2(this,e2,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(n=s0(this,e2))?void 0:n.associateElement)||o.call(n,this)))}get mediaPreviewImage(){return iK(this,tJ.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){iG(this,tJ.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(tJ.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(e=>+e)}set mediaPreviewCoords(e){if(!e){this.removeAttribute(tJ.MEDIA_PREVIEW_COORDS);return}this.setAttribute(tJ.MEDIA_PREVIEW_COORDS,e.join(" "))}update(){let e,t;let i=this.mediaPreviewCoords,a=this.mediaPreviewImage;if(!(i&&a))return;let[r,s,n,o]=i,l=a.split("#")[0],d=getComputedStyle(this),{maxWidth:u,maxHeight:h,minWidth:c,minHeight:m}=d;if("fill"===(d.getPropertyValue("--media-preview-thumbnail-object-fit").trim()||"contain")){let i=parseInt(u)/n,a=parseInt(h)/o,r=parseInt(c)/n,s=parseInt(m)/o;e=i<1?i:Math.max(i,r),t=a<1?a:Math.max(a,s)}else{let i=Math.min(parseInt(u)/n,parseInt(h)/o),a=Math.max(parseInt(c)/n,parseInt(m)/o),r=i<1?i:a>1?a:1;e=r,t=r}let{style:p}=iV(this.shadowRoot,":host"),E=iV(this.shadowRoot,"img").style,v=this.shadowRoot.querySelector("img"),b=1>Math.min(e,t)?"min":"max";p.setProperty(`${b}-width`,"initial","important"),p.setProperty(`${b}-height`,"initial","important"),p.width=`${n*e}px`,p.height=`${o*t}px`;let g=()=>{E.width=`${this.imgWidth*e}px`,E.height=`${this.imgHeight*t}px`,E.display="block"};v.src!==l&&(v.onload=()=>{this.imgWidth=v.naturalWidth,this.imgHeight=v.naturalHeight,g(),v.onload=null},v.src=l,g()),g(),E.transform=`translate(-${r*e}px, -${s*t}px)`}}e2=new WeakMap,s5.shadowRootOptions={mode:"open"},s5.getTemplateHTML=function(e){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `},iy.customElements.get("media-preview-thumbnail")||iy.customElements.define("media-preview-thumbnail",s5);var s3=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},s4=(e,t,i)=>(s3(e,t,"read from private field"),i?i.call(e):t.get(e)),s7=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},s8=(e,t,i,a)=>(s3(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class s9 extends rz{constructor(){super(),s7(this,e5,void 0),s8(this,e5,this.shadowRoot.querySelector("slot")),s4(this,e5).textContent=ip(0)}static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===tJ.MEDIA_PREVIEW_TIME&&null!=i&&(s4(this,e5).textContent=ip(parseFloat(i)))}get mediaPreviewTime(){return iW(this,tJ.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){iF(this,tJ.MEDIA_PREVIEW_TIME,e)}}e5=new WeakMap,iy.customElements.get("media-preview-time-display")||iy.customElements.define("media-preview-time-display",s9);let s6={SEEK_OFFSET:"seekoffset"},ne=e=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${e}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`,nt=(e,t)=>{e.setAttribute("aria-label",iu("seek back {seekOffset} seconds",{seekOffset:t}))};class ni extends ry{static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_CURRENT_TIME,s6.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=iW(this,s6.SEEK_OFFSET,30)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),nt(this,this.seekOffset),e===s6.SEEK_OFFSET&&(this.seekOffset=iW(this,s6.SEEK_OFFSET,30))}get seekOffset(){return iW(this,s6.SEEK_OFFSET,30)}set seekOffset(e){iF(this,s6.SEEK_OFFSET,e),this.setAttribute("aria-label",iu("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),iC(iN(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return iW(this,tJ.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(e){iF(this,tJ.MEDIA_CURRENT_TIME,e)}handleClick(){let e=Math.max(this.mediaCurrentTime-this.seekOffset,0),t=new iy.CustomEvent(tj.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}}ni.getSlotTemplateHTML=function(e,t){return`
    <slot name="icon">${ne(t.seekOffset)}</slot>
  `},ni.getTooltipContentHTML=function(){return iu("Seek backward")},iy.customElements.get("media-seek-backward-button")||iy.customElements.define("media-seek-backward-button",ni);let na={SEEK_OFFSET:"seekoffset"},nr=e=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${e}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`,ns=(e,t)=>{e.setAttribute("aria-label",iu("seek forward {seekOffset} seconds",{seekOffset:t}))};class nn extends ry{static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_CURRENT_TIME,na.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=iW(this,na.SEEK_OFFSET,30)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),ns(this,this.seekOffset),e===na.SEEK_OFFSET&&(this.seekOffset=iW(this,na.SEEK_OFFSET,30))}get seekOffset(){return iW(this,na.SEEK_OFFSET,30)}set seekOffset(e){iF(this,na.SEEK_OFFSET,e),this.setAttribute("aria-label",iu("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),iC(iN(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return iW(this,tJ.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(e){iF(this,tJ.MEDIA_CURRENT_TIME,e)}handleClick(){let e=this.mediaCurrentTime+this.seekOffset,t=new iy.CustomEvent(tj.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}}nn.getSlotTemplateHTML=function(e,t){return`
    <slot name="icon">${nr(t.seekOffset)}</slot>
  `},nn.getTooltipContentHTML=function(){return iu("Seek forward")},iy.customElements.get("media-seek-forward-button")||iy.customElements.define("media-seek-forward-button",nn);var no=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},nl=(e,t,i)=>(no(e,t,"read from private field"),i?i.call(e):t.get(e)),nd=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},nu=(e,t,i,a)=>(no(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),nh=(e,t,i)=>(no(e,t,"access private method"),i);let nc={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},nm=[...Object.values(nc),tJ.MEDIA_CURRENT_TIME,tJ.MEDIA_DURATION,tJ.MEDIA_SEEKABLE],np=["Enter"," "],nE="&nbsp;/&nbsp;",nv=(e,{timesSep:t=nE}={})=>{var i,a;let r=null!=(i=e.mediaCurrentTime)?i:0,[,s]=null!=(a=e.mediaSeekable)?a:[],n=0;Number.isFinite(e.mediaDuration)?n=e.mediaDuration:Number.isFinite(s)&&(n=s);let o=e.remaining?ip(0-(n-r)):ip(r);return e.showDuration?`${o}${t}${ip(n)}`:o},nb=e=>{var t;let i=e.mediaCurrentTime,[,a]=null!=(t=e.mediaSeekable)?t:[],r=null;if(Number.isFinite(e.mediaDuration)?r=e.mediaDuration:Number.isFinite(a)&&(r=a),null==i||null===r){e.setAttribute("aria-description",iu("video not loaded, unknown time."));return}let s=e.remaining?im(0-(r-i)):im(i);if(!e.showDuration){e.setAttribute("aria-description",s);return}let n=iu("{currentTime} of {totalTime}",{currentTime:s,totalTime:im(r)});e.setAttribute("aria-description",n)},ng=e=>{e.setAttribute("aria-label",iu("playback time"))};class nA extends rz{constructor(){super(),nd(this,e8),nd(this,e6),nd(this,tt),nd(this,ta),nd(this,e3,void 0),nd(this,e4,null),nd(this,e7,e=>{let{metaKey:t,altKey:i,key:a}=e;if(t||i||!np.includes(a)){this.removeEventListener("keyup",nl(this,e4));return}this.addEventListener("keyup",nl(this,e4))}),nu(this,e3,this.shadowRoot.querySelector("slot")),nl(this,e3).innerHTML=`${nv(this)}`}static get observedAttributes(){return[...super.observedAttributes,...nm,"disabled"]}connectedCallback(){let{style:e}=iV(this.shadowRoot,":host(:hover:not([notoggle]))");e.setProperty("cursor","var(--media-cursor, pointer)"),e.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.setAttribute("aria-label",iu("playback time")),nh(this,tt,ti).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),nh(this,e6,te).call(this),super.disconnectedCallback()}attributeChangedCallback(e,t,i){ng(this),nm.includes(e)?this.update():"disabled"===e&&i!==t?null==i?nh(this,tt,ti).call(this):nh(this,ta,tr).call(this):e===nc.NO_TOGGLE&&i!==t&&(this.noToggle?nh(this,ta,tr).call(this):nh(this,tt,ti).call(this)),super.attributeChangedCallback(e,t,i)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return i$(this,nc.REMAINING)}set remaining(e){iB(this,nc.REMAINING,e)}get showDuration(){return i$(this,nc.SHOW_DURATION)}set showDuration(e){iB(this,nc.SHOW_DURATION,e)}get noToggle(){return i$(this,nc.NO_TOGGLE)}set noToggle(e){iB(this,nc.NO_TOGGLE,e)}get mediaDuration(){return iW(this,tJ.MEDIA_DURATION)}set mediaDuration(e){iF(this,tJ.MEDIA_DURATION,e)}get mediaCurrentTime(){return iW(this,tJ.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){iF(this,tJ.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(tJ.MEDIA_SEEKABLE);if(e)return e.split(":").map(e=>+e)}set mediaSeekable(e){if(null==e){this.removeAttribute(tJ.MEDIA_SEEKABLE);return}this.setAttribute(tJ.MEDIA_SEEKABLE,e.join(":"))}update(){let e=nv(this);nb(this),e!==nl(this,e3).innerHTML&&(nl(this,e3).innerHTML=e)}}e3=new WeakMap,e4=new WeakMap,e7=new WeakMap,e8=new WeakSet,e9=function(){nl(this,e4)||(nu(this,e4,e=>{let{key:t}=e;if(!np.includes(t)){this.removeEventListener("keyup",nl(this,e4));return}this.toggleTimeDisplay()}),this.addEventListener("keydown",nl(this,e7)),this.addEventListener("click",this.toggleTimeDisplay))},e6=new WeakSet,te=function(){nl(this,e4)&&(this.removeEventListener("keyup",nl(this,e4)),this.removeEventListener("keydown",nl(this,e7)),this.removeEventListener("click",this.toggleTimeDisplay),nu(this,e4,null))},tt=new WeakSet,ti=function(){this.noToggle||this.hasAttribute("disabled")||(this.setAttribute("role","button"),this.enable(),nh(this,e8,e9).call(this))},ta=new WeakSet,tr=function(){this.removeAttribute("role"),this.disable(),nh(this,e6,te).call(this)},nA.getSlotTemplateHTML=function(e,t){return`
    <slot>${nv(t)}</slot>
  `},iy.customElements.get("media-time-display")||iy.customElements.define("media-time-display",nA);var nf=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},n_=(e,t,i)=>(nf(e,t,"read from private field"),i?i.call(e):t.get(e)),nT=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},nI=(e,t,i,a)=>(nf(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),ny=(e,t,i,a)=>({set _(value){nI(e,t,value,i)},get _(){return n_(e,t,a)}});class nw{constructor(e,t,i){nT(this,ts,void 0),nT(this,tn,void 0),nT(this,to,void 0),nT(this,tl,void 0),nT(this,td,void 0),nT(this,tu,void 0),nT(this,th,void 0),nT(this,tc,void 0),nT(this,tm,0),nT(this,tp,(e=performance.now())=>{nI(this,tm,requestAnimationFrame(n_(this,tp))),nI(this,tl,performance.now()-n_(this,to));let t=1e3/this.fps;if(n_(this,tl)>t){nI(this,to,e-n_(this,tl)%t);let i=1e3/((e-n_(this,tn))/++ny(this,td)._),a=(e-n_(this,tu))/1e3/this.duration,r=n_(this,th)+a*this.playbackRate;r-n_(this,ts).valueAsNumber>0?nI(this,tc,this.playbackRate/this.duration/i):(nI(this,tc,.995*n_(this,tc)),r=n_(this,ts).valueAsNumber+n_(this,tc)),this.callback(r)}}),nI(this,ts,e),this.callback=t,this.fps=i}start(){0===n_(this,tm)&&(nI(this,to,performance.now()),nI(this,tn,n_(this,to)),nI(this,td,0),n_(this,tp).call(this))}stop(){0!==n_(this,tm)&&(cancelAnimationFrame(n_(this,tm)),nI(this,tm,0))}update({start:e,duration:t,playbackRate:i}){let a=e-n_(this,ts).valueAsNumber,r=Math.abs(t-this.duration);(a>0||a<-.5/t||r>=.5)&&this.callback(e),nI(this,th,e),nI(this,tu,performance.now()),this.duration=t,this.playbackRate=i}}ts=new WeakMap,tn=new WeakMap,to=new WeakMap,tl=new WeakMap,td=new WeakMap,tu=new WeakMap,th=new WeakMap,tc=new WeakMap,tm=new WeakMap,tp=new WeakMap;var nS=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},nk=(e,t,i)=>(nS(e,t,"read from private field"),i?i.call(e):t.get(e)),nL=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},nM=(e,t,i,a)=>(nS(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),nR=(e,t,i)=>(nS(e,t,"access private method"),i);let nD=e=>{let t=e.range,i=im(+nO(e)),a=im(+e.mediaSeekableEnd),r=i&&a?iu("{currentTime} of {totalTime}",{currentTime:i,totalTime:a}):iu("video not loaded, unknown time.");t.setAttribute("aria-valuetext",r)},nC=(e,t=e.mediaCurrentTime)=>{let i=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,a=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(a)?0:Math.max(0,Math.min((t-i)/(a-i),1))},nO=(e,t=e.range.valueAsNumber)=>{let i=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,a=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(a)?0:t*(a-i)+i};class nN extends rF{constructor(){super(),nL(this,tS),nL(this,tM),nL(this,tD),nL(this,tO),nL(this,tU),nL(this,tx),nL(this,tH),nL(this,tE,null),nL(this,tv,void 0),nL(this,tb,void 0),nL(this,tg,void 0),nL(this,tA,void 0),nL(this,tf,void 0),nL(this,t_,void 0),nL(this,tT,void 0),nL(this,tI,void 0),nL(this,ty,void 0),nL(this,tw,()=>{nR(this,tS,tk).call(this)?nk(this,tv).start():nk(this,tv).stop()}),nL(this,tL,e=>{this.dragging||(ie(e)&&(this.range.valueAsNumber=e),nk(this,ty)||this.updateBar())}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),nM(this,tb,this.shadowRoot.querySelectorAll('[part~="box"]')),nM(this,tA,this.shadowRoot.querySelector('[part~="preview-box"]')),nM(this,tf,this.shadowRoot.querySelector('[part~="current-box"]'));let e=getComputedStyle(this);nM(this,t_,parseInt(e.getPropertyValue("--media-box-padding-left"))),nM(this,tT,parseInt(e.getPropertyValue("--media-box-padding-right"))),nM(this,tv,new nw(this.range,nk(this,tL),60))}static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_PAUSED,tJ.MEDIA_DURATION,tJ.MEDIA_SEEKABLE,tJ.MEDIA_CURRENT_TIME,tJ.MEDIA_PREVIEW_IMAGE,tJ.MEDIA_PREVIEW_TIME,tJ.MEDIA_PREVIEW_CHAPTER,tJ.MEDIA_BUFFERED,tJ.MEDIA_PLAYBACK_RATE,tJ.MEDIA_LOADING,tJ.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute("aria-label",iu("seek")),nk(this,tw).call(this),nM(this,tE,this.getRootNode()),null==(e=nk(this,tE))||e.addEventListener("transitionstart",this)}disconnectedCallback(){var e;super.disconnectedCallback(),nk(this,tv).stop(),null==(e=nk(this,tE))||e.removeEventListener("transitionstart",this),nM(this,tE,null)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),t!=i&&(e===tJ.MEDIA_CURRENT_TIME||e===tJ.MEDIA_PAUSED||e===tJ.MEDIA_ENDED||e===tJ.MEDIA_LOADING||e===tJ.MEDIA_DURATION||e===tJ.MEDIA_SEEKABLE?(nk(this,tv).update({start:nC(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),nk(this,tw).call(this),nD(this)):e===tJ.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===tJ.MEDIA_DURATION||e===tJ.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=nk(this,tI),this.updateBar()))}get mediaChaptersCues(){return nk(this,tI)}set mediaChaptersCues(e){var t;nM(this,tI,e),this.updateSegments(null==(t=nk(this,tI))?void 0:t.map(e=>({start:nC(this,e.startTime),end:nC(this,e.endTime)})))}get mediaPaused(){return i$(this,tJ.MEDIA_PAUSED)}set mediaPaused(e){iB(this,tJ.MEDIA_PAUSED,e)}get mediaLoading(){return i$(this,tJ.MEDIA_LOADING)}set mediaLoading(e){iB(this,tJ.MEDIA_LOADING,e)}get mediaDuration(){return iW(this,tJ.MEDIA_DURATION)}set mediaDuration(e){iF(this,tJ.MEDIA_DURATION,e)}get mediaCurrentTime(){return iW(this,tJ.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){iF(this,tJ.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return iW(this,tJ.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){iF(this,tJ.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(tJ.MEDIA_BUFFERED);return e?e.split(" ").map(e=>e.split(":").map(e=>+e)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(tJ.MEDIA_BUFFERED);return}let t=e.map(e=>e.join(":")).join(" ");this.setAttribute(tJ.MEDIA_BUFFERED,t)}get mediaSeekable(){let e=this.getAttribute(tJ.MEDIA_SEEKABLE);if(e)return e.split(":").map(e=>+e)}set mediaSeekable(e){if(null==e){this.removeAttribute(tJ.MEDIA_SEEKABLE);return}this.setAttribute(tJ.MEDIA_SEEKABLE,e.join(":"))}get mediaSeekableEnd(){var e;let[,t=this.mediaDuration]=null!=(e=this.mediaSeekable)?e:[];return t}get mediaSeekableStart(){var e;let[t=0]=null!=(e=this.mediaSeekable)?e:[];return t}get mediaPreviewImage(){return iK(this,tJ.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){iG(this,tJ.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return iW(this,tJ.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){iF(this,tJ.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return i$(this,tJ.MEDIA_ENDED)}set mediaEnded(e){iB(this,tJ.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var e;let t;let i=this.mediaBuffered;if(!i.length)return;if(this.mediaEnded)t=1;else{let a=this.mediaCurrentTime,[,r=this.mediaSeekableStart]=null!=(e=i.find(([e,t])=>e<=a&&a<=t))?e:[];t=nC(this,r)}let{style:a}=iV(this.shadowRoot,"#buffered");a.setProperty("width",`${100*t}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let e=iV(this.shadowRoot,"#current-rail"),t=iV(this.shadowRoot,'[part~="current-box"]'),i=nR(this,tM,tR).call(this,nk(this,tf)),a=nR(this,tD,tC).call(this,i,this.range.valueAsNumber),r=nR(this,tO,tN).call(this,i,this.range.valueAsNumber);e.style.transform=`translateX(${a})`,e.style.setProperty("--_range-width",`${i.range.width}`),t.style.setProperty("--_box-shift",`${r}`),t.style.setProperty("--_box-width",`${i.box.width}px`),t.style.setProperty("visibility","initial")}handleEvent(e){switch(super.handleEvent(e),e.type){case"input":nR(this,tH,tW).call(this);break;case"pointermove":nR(this,tU,tP).call(this,e);break;case"pointerup":nk(this,ty)&&nM(this,ty,!1);break;case"pointerdown":nM(this,ty,!0);break;case"pointerleave":nR(this,tx,tV).call(this,null);break;case"transitionstart":iU(e.target,this)&&setTimeout(()=>nk(this,tw).call(this),0)}}}tE=new WeakMap,tv=new WeakMap,tb=new WeakMap,tg=new WeakMap,tA=new WeakMap,tf=new WeakMap,t_=new WeakMap,tT=new WeakMap,tI=new WeakMap,ty=new WeakMap,tw=new WeakMap,tS=new WeakSet,tk=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&ix(this)},tL=new WeakMap,tM=new WeakSet,tR=function(e){var t;let i=(null!=(t=this.getAttribute("bounds")?iP(this,`#${this.getAttribute("bounds")}`):this.parentElement)?t:this).getBoundingClientRect(),a=this.range.getBoundingClientRect(),r=e.offsetWidth,s=-(a.left-i.left-r/2),n=i.right-a.left-r/2;return{box:{width:r,min:s,max:n},bounds:i,range:a}},tD=new WeakSet,tC=function(e,t){let i=`${100*t}%`,{width:a,min:r,max:s}=e.box;if(!a)return i;if(!Number.isNaN(r)){let e=`calc(1 / var(--_range-width) * 100 * ${r}% + var(--media-box-padding-left))`;i=`max(${e}, ${i})`}if(!Number.isNaN(s)){let e=`calc(1 / var(--_range-width) * 100 * ${s}% - var(--media-box-padding-right))`;i=`min(${i}, ${e})`}return i},tO=new WeakSet,tN=function(e,t){let{width:i,min:a,max:r}=e.box,s=t*e.range.width;if(s<a+nk(this,t_)){let t=e.range.left-e.bounds.left-nk(this,t_);return`${s-i/2+t}px`}if(s>r-nk(this,tT)){let t=e.bounds.right-e.range.right-nk(this,tT);return`${s+i/2-t-e.range.width}px`}return 0},tU=new WeakSet,tP=function(e){let t=[...nk(this,tb)].some(t=>e.composedPath().includes(t));if(!this.dragging&&(t||!e.composedPath().includes(this))){nR(this,tx,tV).call(this,null);return}let i=this.mediaSeekableEnd;if(!i)return;let a=iV(this.shadowRoot,"#preview-rail"),r=iV(this.shadowRoot,'[part~="preview-box"]'),s=nR(this,tM,tR).call(this,nk(this,tA)),n=(e.clientX-s.range.left)/s.range.width;n=Math.max(0,Math.min(1,n));let o=nR(this,tD,tC).call(this,s,n),l=nR(this,tO,tN).call(this,s,n);a.style.transform=`translateX(${o})`,a.style.setProperty("--_range-width",`${s.range.width}`),r.style.setProperty("--_box-shift",`${l}`),r.style.setProperty("--_box-width",`${s.box.width}px`),1>Math.abs(Math.round(nk(this,tg))-Math.round(n*i))&&n>.01&&n<.99||(nM(this,tg,n*i),nR(this,tx,tV).call(this,nk(this,tg)))},tx=new WeakSet,tV=function(e){this.dispatchEvent(new iy.CustomEvent(tj.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:e}))},tH=new WeakSet,tW=function(){nk(this,tv).stop();let e=nO(this);this.dispatchEvent(new iy.CustomEvent(tj.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e}))},nN.shadowRootOptions={mode:"open"},nN.getContainerTemplateHTML=function(e){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${tJ.MEDIA_PREVIEW_IMAGE}], [${tJ.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${tJ.MEDIA_PREVIEW_IMAGE}], [${tJ.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${tJ.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${tJ.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${tJ.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${tJ.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${tJ.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${tJ.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${tJ.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${tJ.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${tJ.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${tJ.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${tJ.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${tJ.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${s5.shadowRootOptions.mode}">
            ${s5.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `},iy.customElements.get("media-time-range")||iy.customElements.define("media-time-range",nN);var nU=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},nP=(e,t,i)=>(nU(e,t,"read from private field"),i?i.call(e):t.get(e)),nx=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)};let nV=e=>e.mediaMuted?0:e.mediaVolume,nH=e=>`${Math.round(100*e)}%`;class nW extends rF{constructor(){super(...arguments),nx(this,tF,()=>{let e=this.range.value,t=new iy.CustomEvent(tj.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)})}static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_VOLUME,tJ.MEDIA_MUTED,tJ.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",iu("volume")),this.range.addEventListener("input",nP(this,tF))}disconnectedCallback(){this.range.removeEventListener("input",nP(this,tF)),super.disconnectedCallback()}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),(e===tJ.MEDIA_VOLUME||e===tJ.MEDIA_MUTED)&&(this.range.valueAsNumber=nV(this),this.range.setAttribute("aria-valuetext",nH(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return iW(this,tJ.MEDIA_VOLUME,1)}set mediaVolume(e){iF(this,tJ.MEDIA_VOLUME,e)}get mediaMuted(){return i$(this,tJ.MEDIA_MUTED)}set mediaMuted(e){iB(this,tJ.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return iK(this,tJ.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){iG(this,tJ.MEDIA_VOLUME_UNAVAILABLE,e)}}tF=new WeakMap,iy.customElements.get("media-volume-range")||iy.customElements.define("media-volume-range",nW);class nF extends ry{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,tJ.MEDIA_LOOP]}connectedCallback(){var e;super.connectedCallback(),this.setAttribute("role","switch"),this.container=(null==(e=this.shadowRoot)?void 0:e.querySelector("#icon"))||null,this.container&&(this.container.textContent=iu("Loop"))}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===tJ.MEDIA_LOOP&&this.container&&this.setAttribute("aria-checked",this.mediaLoop?"true":"false")}get mediaLoop(){return i$(this,tJ.MEDIA_LOOP)}set mediaLoop(e){iB(this,tJ.MEDIA_LOOP,e)}handleClick(){let e=!this.mediaLoop,t=new iy.CustomEvent(tj.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}}function n$(e){return"boolean"==typeof e?e?"":void 0:"function"==typeof e?void 0:Array.isArray(e)&&e.every(e=>"string"==typeof e||"number"==typeof e||"boolean"==typeof e)?e.join(" "):"object"!=typeof e||null===e?e:void 0}nF.getSlotTemplateHTML=function(e){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${tJ.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `},nF.getTooltipContentHTML=function(){return iu("Loop")},iy.customElements.get("media-loop-button")||iy.customElements.define("media-loop-button",nF),tY({tagName:"media-gesture-receiver",elementClass:iZ,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-container",elementClass:i4,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-chrome-dialog",elementClass:ai,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-keyboard-shortcuts-dialog",elementClass:au,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});let nB=tY({tagName:"media-controller",elementClass:ri,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});tY({tagName:"media-tooltip",elementClass:rb,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-chrome-button",elementClass:ry,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-airplay-button",elementClass:rk,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-captions-button",elementClass:rD,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-cast-button",elementClass:rU,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-chrome-range",elementClass:rF,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});let nK=tY({tagName:"media-control-bar",elementClass:rq,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});tY({tagName:"media-text-display",elementClass:rz,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-duration-display",elementClass:r2,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-error-dialog",elementClass:si,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});let nG=tY({tagName:"media-fullscreen-button",elementClass:su,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});tY({tagName:"media-live-button",elementClass:sv,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-loading-indicator",elementClass:sy,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});let nq=tY({tagName:"media-mute-button",elementClass:sM,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});tY({tagName:"media-pip-button",elementClass:sC,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});let nY=tY({tagName:"media-playback-rate-button",elementClass:sH,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),nQ=tY({tagName:"media-play-button",elementClass:sB,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});tY({tagName:"media-poster-image",elementClass:sY,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-preview-chapter-display",elementClass:sX,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-preview-thumbnail",elementClass:s5,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-preview-time-display",elementClass:s9,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-seek-backward-button",elementClass:ni,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),tY({tagName:"media-seek-forward-button",elementClass:nn,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});let nj=tY({tagName:"media-time-display",elementClass:nA,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),nZ=tY({tagName:"media-time-range",elementClass:nN,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}}),nz=tY({tagName:"media-volume-range",elementClass:nW,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}});tY({tagName:"media-loop-button",elementClass:nF,react:t$,toAttributeValue:n$,defaultProps:{suppressHydrationWarning:!0}})}}]);