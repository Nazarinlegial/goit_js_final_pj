import{a as se}from"./vendor-D5GkNzM3.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();const S="/goit_js_final_pj/assets/sprite-b50_DFWG.svg",O={success:"icon-info",error:"icon-close",warning:"icon-star",info:"icon-info"},ce=3e3,le=500;function ue(){let e=document.getElementById("toast-container");return e||(e=document.createElement("div"),e.id="notification-container",document.body.appendChild(e)),e}function k(e,t){const n=ue(),r=O[e]||O.info,i=document.createElement("div");i.className=`notification notification-${e}`,i.innerHTML=`
    <svg class="toast-icon" width="20" height="20">
      <use href="${S}#${r}"></use>
    </svg>
    <p class="toast-message">${t}</p>
  `,n.appendChild(i),setTimeout(()=>{i.classList.add("fade-out"),setTimeout(()=>i.remove(),le)},ce)}const F={success:e=>k("success",e),error:e=>k("error",e),warning:e=>k("warning",e),info:e=>k("info",e)},de="https://your-energy.b.goit.study/api",h=se.create({baseURL:de}),_={400:"Bad request. Please check your input.",401:"Unauthorized. Please log in.",404:"Resource not found.",409:"This email has already been used.",500:"Server error. Please try again later.",default:"Something went wrong. Please try again."};h.interceptors.response.use(e=>e,e=>{var i;if(!e.response){const a=navigator.onLine?"Unable to connect to server. Please try again later.":"No internet connection. Please check your network.";return F.error(a),Promise.reject(e)}const t=e.response.status,r=((i=e.response.data)==null?void 0:i.message)||_[t]||_.default;return F.error(r),Promise.reject(e)});async function fe(){const{data:e}=await h.get("/quote");return e}async function ge({filter:e,page:t=1,limit:n=12}){const{data:r}=await h.get("/filters",{params:{filter:e,page:t,limit:n}});return r}async function me({bodypart:e,muscles:t,equipment:n,keyword:r,page:i=1,limit:a=10}){const c={page:i,limit:a};e&&(c.bodypart=e),t&&(c.muscles=t),n&&(c.equipment=n),r&&(c.keyword=r);const{data:l}=await h.get("/exercises",{params:c});return l}async function z(e){const{data:t}=await h.get(`/exercises/${e}`);return t}async function pe(e,t,n,r=""){const i={rate:t,email:n};r&&(i.review=r);const{data:a}=await h.patch(`/exercises/${e}/rating`,i);return a}async function he(e){const{data:t}=await h.post("/subscription",{email:e});return t}const ve=`<li class="workout-tile {{cardClass}}" data-id="{{id}}">
  <div class="workout-tile-header">
    <div class="workout-tile-left">
      <span class="workout-type-badge">WORKOUT</span>
      <span class="workout-rating" aria-label="Rating: {{ratingFormatted}} out of 5">
        {{ratingFormatted}}
        <svg width="18" height="18" class="workout-rating-star" aria-hidden="true">
          <use href="/img/sprite.svg#icon-star"></use>
        </svg>
      </span>
      <button type="button" class="bookmark-delete-btn" data-id="{{id}}" aria-label="Remove {{name}} from favorites">
        <svg width="20" height="20" aria-hidden="true">
          <use href="/img/sprite.svg#icon-trash"></use>
        </svg>
      </button>
    </div>
    <button class="workout-start-btn" data-id="{{id}}" aria-label="Start exercise {{name}}">
      Start
      <svg width="16" height="16" aria-hidden="true">
        <use href="/img/sprite.svg#icon-arrow"></use>
      </svg>
    </button>
  </div>

  <div class="workout-tile-body">
    <span class="workout-icon">
      <svg width="16px" height="16px" aria-hidden="true">
        <use href="/img/sprite.svg#icon-quote"></use>
      </svg>
    </span>
    <h3 class="workout-tile-title">{{name}}</h3>
  </div>

  <ul class="workout-tile-meta">
    <li class="meta-item">
      <span class="meta-label">Burned calories:</span>
      <span class="meta-value">{{burnedCalories}} / {{time}} min</span>
    </li>
    <li class="meta-item">
      <span class="meta-label">Body part:</span>
      <span class="meta-value">{{bodyPart}}</span>
    </li>
    <li class="meta-item">
      <span class="meta-label">Target:</span>
      <span class="meta-value">{{target}}</span>
    </li>
  </ul>
</li>
`,ye=`<li class="section-tile" data-filter="{{filter}}" data-name="{{name}}">
  <img src="{{imgURL}}" alt="" class="section-tile-bg">
  <div class="section-tile-overlay"></div>
  <div class="section-tile-content">
    <h3 class="section-name">
      <a href="#" class="section-link">{{name}}</a>
    </h3>
    <p class="section-type">{{filter}}</p>
  </div>
</li>
`,be=`<div class="favorites-empty">
  <p class="favorites-empty-text">
    It appears that you haven't added any exercises to your favorites yet. To get started, you can
    add exercises that you like to your favorites for easier access in the future.
  </p>
</div>
`,we=`<ul class="page-list">
  <li>
    <a href="#" class="page-btn pager-first" data-page="1" aria-label="Go to first page">
      <svg width="13" height="12" class="page-icon flip" aria-hidden="true">
        <use href="/img/sprite.svg#icon-double-arrow-right"></use>
      </svg>
    </a>
  </li>
  <li>
    <a href="#" class="page-btn pager-prev" aria-label="Go to previous page">
      <svg width="20" height="20" class="page-icon flip" aria-hidden="true">
        <use href="/img/sprite.svg#icon-arrow-right"></use>
      </svg>
    </a>
  </li>
  <li>
    <ul class="page-numbers"></ul>
  </li>
  <li>
    <a href="#" class="page-btn pager-next" aria-label="Go to next page">
      <svg width="20" height="20" class="page-icon" aria-hidden="true">
        <use href="/img/sprite.svg#icon-arrow-right"></use>
      </svg>
    </a>
  </li>
  <li>
    <a href="#" class="page-btn pager-last" aria-label="Go to last page">
      <svg width="13" height="12" class="page-icon" aria-hidden="true">
        <use href="/img/sprite.svg#icon-double-arrow-right"></use>
      </svg>
    </a>
  </li>
</ul>
`,Le={"workout-tile":ve,"section-tile":ye,"favorites-empty":be,pagination:we};async function w(e){const t=Le[e];return t?t.replace(/\/img\/sprite\.svg/g,S):(console.warn(`Template not found: ${e}`),"")}function $(e,t){return e.replace(/\{\{(\w+)\}\}/g,(n,r)=>t[r]!==void 0?t[r]:"")}function Ee(e){const t=document.getElementById("quote-text"),n=document.getElementById("quote-author");t&&e.quote&&(t.textContent=e.quote),n&&e.author&&(n.textContent=e.author)}async function ke(e,t){const n=document.getElementById(t);if(!n)return;if(e.length===0){n.innerHTML='<p class="no-results">No exercises found. Try another filter.</p>';return}const r=await w("workout-tile"),i=e.map(a=>$(r,{id:a._id,rating:a.rating||0,ratingFormatted:a.rating?a.rating.toFixed(1):"0.0",cardClass:"",name:a.name,burnedCalories:a.burnedCalories||0,time:a.time||0,bodyPart:a.bodyPart||"N/A",target:a.target||"N/A"})).join("");n.className="workouts-grid",n.innerHTML=i}async function Ce(e,t){const n=document.getElementById(t);if(!n)return;if(e.length===0){n.innerHTML='<p class="no-results">No categories found.</p>';return}const r=await w("section-tile"),i=e.map(a=>$(r,{filter:a.filter,name:a.name,imgURL:a.imgURL||""})).join("");n.className="sections-grid",n.innerHTML=i}async function H(e,t){const n=document.getElementById(t);if(!n)return;if(e.length===0){const a=await w("favorites-empty");n.innerHTML=a;return}const r=await w("workout-tile"),i=e.map(a=>$(r,{id:a._id,name:a.name,burnedCalories:a.burnedCalories||0,time:a.time||0,bodyPart:a.bodyPart||"N/A",target:a.target||"N/A",rating:a.rating||0,ratingFormatted:a.rating?a.rating.toFixed(1):"0.0",cardClass:"is-favorite"})).join("");n.className="favorites-grid",n.innerHTML=i}function Fe(e){return e.replace(/-([a-z])/g,(t,n)=>n.toUpperCase())}function d(e,t,n,r=t){if(!e)return!1;const i=Fe(`listener-${r}`);return e.dataset[i]==="true"?!1:(e.dataset[i]="true",e.addEventListener(t,n),!0)}function o(e){return document.getElementById(e)}function xe(e,t=document){return t.querySelector(e)}function Te(e,t){const n=o(e)||xe(t);n&&n.scrollIntoView({behavior:"smooth"})}function C(e,t,n){t?(e.classList.add("disabled"),e.setAttribute("aria-disabled","true"),e.removeAttribute("data-page")):(e.classList.remove("disabled"),e.removeAttribute("aria-disabled"),e.dataset.page=n)}function Se(e,t){const n=[];if(t<=3){for(let a=1;a<=t;a++)n.push(a);return n}let r,i;e===1?(r=1,i=3):e===t?(r=t-2,i=t):(r=e-1,i=e+1),r>1&&n.push("...");for(let a=r;a<=i;a++)n.push(a);return i<t&&n.push("..."),n}async function x(e,t,n="pager-container"){const r=o(n);if(!r)return;if(t<=1){r.innerHTML="";return}if(!r.querySelector(".page-list")){const u=await w("pagination");r.innerHTML=u}const i=r.querySelector(".pager-first"),a=r.querySelector(".pager-prev"),c=r.querySelector(".pager-next"),l=r.querySelector(".pager-last"),v=r.querySelector(".page-numbers");C(i,e===1,1),C(a,e===1,e-1),C(c,e===t,e+1),C(l,e===t,t);const E=Se(e,t).map(u=>u==="..."?'<li aria-hidden="true"><span class="page-dots">...</span></li>':u===e?`<li><a href="#" class="page-number current" aria-current="page">${u}</a></li>`:`<li><a href="#" class="page-number" data-page="${u}">${u}</a></li>`).join("");v.innerHTML=E}function j(e,t="pager-container"){const n=o(t);return n?d(n,"click",i=>{const a=i.target.closest(".page-number, .page-btn");if(!a||a.classList.contains("disabled")||a.classList.contains("current"))return;i.preventDefault();const c=Number(a.dataset.page);c&&!isNaN(c)&&e(c)},"pager"):void 0}function Me(e="workouts-header"){Te(e,".workouts-section")}let g=[];function G(e){if(e.key==="Escape"&&g.length>0){const t=g[g.length-1];p(t)}}function Y(e){const t=document.getElementById(e);if(!t)return;t.classList.remove("hidden"),document.body.classList.add("modal-open"),g.includes(e)||g.push(e),g.length===1&&document.addEventListener("keydown",G);const n=t.querySelector(".modal-backdrop");n&&d(n,"click",()=>p(e),`backdrop-${e}`)}function p(e){const t=document.getElementById(e);t&&(t.classList.add("hidden"),g=g.filter(n=>n!==e),g.length===0&&(document.body.classList.remove("modal-open"),document.removeEventListener("keydown",G)))}let A=null,b=null;function Be(){const e=document.querySelector("#rating-stars .rating-radio:checked");return e?parseFloat(e.value):0}function K(){const e=o("rating-form"),t=o("rating-display-value");e&&e.reset(),t&&(t.textContent="0.0")}function Ae(){const e=o("rating-stars"),t=o("rating-display-value");e&&e.dataset.listenerRating!=="true"&&(e.dataset.listenerRating="true",e.addEventListener("change",n=>{if(n.target.classList.contains("rating-radio")){const r=parseFloat(n.target.value);t&&(t.textContent=r.toFixed(1))}}))}function V(){const e=o("rating-form");e&&b&&(e.removeEventListener("submit",b),b=null),A=null}function Re(){p("workout-modal"),Y("rating-modal"),K(),Ae()}function D(){V(),p("rating-modal"),K()}function Ne(e){V(),A=e;const t=o("rating-popup-close-btn");t&&(t.onclick=()=>{D()});const n=o("rating-form");n&&(b=async r=>{if(r.preventDefault(),!n.checkValidity()){n.reportValidity();return}const i=Be(),a=o("rating-email"),c=o("rating-review"),l=a==null?void 0:a.value.trim(),v=(c==null?void 0:c.value.trim())||"";try{await pe(A,i,l,v),F.success("Рейтинг успішно відправлено!"),D()}catch(y){console.error("Не вдалося відправити рейтинг:",y)}},n.addEventListener("submit",b))}const J="favoriteWorkouts";function M(){try{const e=localStorage.getItem(J);return e?JSON.parse(e):[]}catch(e){return console.error("Failed to get favorites:",e),[]}}function Q(e){localStorage.setItem(J,JSON.stringify(e))}function qe(e){try{const t=M();return t.some(n=>n._id===e._id)?!1:(t.push(e),Q(t),!0)}catch(t){return console.error("Failed to add favorite:",t),!1}}function Z(e){try{const n=M().filter(r=>r._id!==e);return Q(n),!0}catch(t){return console.error("Failed to remove favorite:",t),!1}}function R(e){return M().some(t=>t._id===e)}function U(){const e=o("modal-close-btn"),t=o("give-rating-btn"),n=o("add-to-favorites-btn");e&&(e.onclick=null),t&&(t.onclick=null),n&&(n.onclick=null)}function Pe(e){if(!e)return;const t=o("modal-workout-gif");t&&(t.src=e.gifUrl||"",t.alt=e.name||"Вправа");const n=o("modal-workout-title");n&&(n.textContent=e.name||"Вправа");const r=o("modal-workout-rating");if(r){const u=e.rating||0,I=Math.floor(u);r.innerHTML=`
      <span class="rating-value">${u.toFixed(1)}</span>
      <div class="rating-stars">
        ${Array.from({length:5},(ut,oe)=>`<svg class="star ${oe<I?"filled":""}" width="18" height="18" aria-hidden="true">
            <use href="${S}#icon-star"></use>
          </svg>`).join("")}
      </div>
    `}const i=o("modal-target");i&&(i.textContent=e.target||"Н/Д");const a=o("modal-bodypart");a&&(a.textContent=e.bodyPart||"Н/Д");const c=o("modal-equipment");c&&(c.textContent=e.equipment||"Н/Д");const l=o("modal-popular");l&&(l.textContent=e.popularity||"0");const v=o("modal-calories");v&&(v.textContent=`${e.burnedCalories||0}/${e.time||0} хв`);const y=o("modal-description");y&&(y.textContent=e.description||"Опис відсутній.");const E=o("workout-popup");E&&(E.dataset.workoutId=e._id)}function W(e){const t=o("add-to-favorites-btn");t&&(R(e)?t.innerHTML=`
      <span class="btn-text">Remove from favorites</span>
      <svg width="20" height="20" aria-hidden="true">
        <use href="${S}#icon-trash"></use>
      </svg>
    `:t.innerHTML=`
      <span class="btn-text">Add to favorites</span>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 3.5C10 3.5 6.5 1 3.5 3.5C0.5 6 2 10 10 16.5C18 10 19.5 6 16.5 3.5C13.5 1 10 3.5 10 3.5Z" stroke="currentColor" stroke-width="1.5"/>
      </svg>
    `)}function $e(e,t={}){U();const{onFavoriteChange:n}=t,r=o("modal-close-btn");r&&(r.onclick=()=>{U(),p("workout-modal")});const i=o("give-rating-btn");i&&(i.onclick=()=>{Re(),Ne(e)});const a=o("add-to-favorites-btn");a&&(W(e),a.onclick=async()=>{if(R(e))Z(e);else{const c=await z(e);qe(c)}W(e),n&&n(e,R(e))})}async function X(e,t={}){try{const n=await z(e);Pe(n),Y("workout-modal"),$e(e,t)}catch(n){console.error(`Failed to fetch exercise details for ${e}:`,n)}}const N="motivation-of-the-day";function ee(){return new Date().toISOString().split("T")[0]}function Ie(){try{const e=localStorage.getItem(N);if(!e)return null;const{quote:t,author:n,date:r}=JSON.parse(e);return r===ee()?{quote:t,author:n}:(localStorage.removeItem(N),null)}catch(e){return console.error("Error reading cached motivation:",e),null}}function Oe(e,t){try{localStorage.setItem(N,JSON.stringify({quote:e,author:t,date:ee()}))}catch(n){console.error("Error caching motivation:",n)}}async function te(){try{let e=Ie();e||(e=await fe(),Oe(e.quote,e.author)),Ee(e)}catch(e){console.error("Failed to initialize motivation:",e)}}const T={mobile:767,desktop:1440};function ne(){return window.innerWidth<=T.mobile}function _e(){return window.innerWidth>T.mobile&&window.innerWidth<T.desktop}function re(){return window.innerWidth>=T.desktop}function He(){return ne()?9:12}function De(){return ne()?8:10}function q(){return re()?1/0:_e()?10:8}function Ue(){return!re()}function ie(e,t=300){let n;const r=()=>{clearTimeout(n),n=setTimeout(e,t)};return window.addEventListener("resize",r),()=>{clearTimeout(n),window.removeEventListener("resize",r)}}function ae(e,{timeout:t=2e3}={}){const n=()=>{"requestIdleCallback"in window?window.requestIdleCallback(()=>e(),{timeout:t}):setTimeout(e,1)};document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0})}function We(e,t=600){let n=null;return function(...r){n&&clearTimeout(n),n=setTimeout(()=>{e.apply(this,r),n=null},t)}}const s={view:"categories",filter:"Muscles",category:null,categoryFilter:null,keyword:"",page:1};function P(){return s.view==="categories"?He():De()}async function f(){const e=o("workouts-container");try{const t=P();if(s.view==="categories"){const n=await ge({filter:s.filter,page:s.page,limit:t});Ce(n.results,"workouts-container"),x(n.page?Number(n.page):1,n.totalPages||1)}else{const n={limit:t,page:s.page};s.categoryFilter==="Muscles"?n.muscles=s.category.toLowerCase():s.categoryFilter==="Body parts"?n.bodypart=s.category.toLowerCase():s.categoryFilter==="Equipment"&&(n.equipment=s.category.toLowerCase()),s.keyword&&(n.keyword=s.keyword);const r=await me(n);ke(r.results,"workouts-container"),x(r.page?Number(r.page):1,r.totalPages||1)}}catch(t){console.error("Fetch error:",t),e&&(e.innerHTML='<p class="error-message">Failed to load data. Please try again.</p>')}}function ze(e){e&&e!==s.page&&(s.page=e,f(),Me())}function je(e){const t=o("section-title"),n=o("exercise-search-form");t&&(t.innerHTML=`Exercises / <span class="section-name">${e}</span>`),n&&n.classList.remove("hidden")}function Ge(){const e=o("section-title"),t=o("exercise-search-form"),n=o("exercise-search-input"),r=o("exercise-clear-btn");e&&(e.textContent="Exercises"),t&&t.classList.add("hidden"),n&&(n.value=""),r&&r.classList.add("hidden")}function Ye(){const e=o("filter-tabs");e&&d(e,"click",async t=>{const n=t.target.closest(".filter-tab");if(n){document.querySelectorAll(".filter-tab").forEach(r=>{r.classList.remove("active"),r.setAttribute("aria-pressed","false")}),n.classList.add("active"),n.setAttribute("aria-pressed","true"),s.filter=n.dataset.filter,s.view="categories",s.page=1,s.keyword="",s.category=null,Ge();try{await f()}catch(r){console.error("Failed to fetch data:",r)}}},"filter-tabs")}function Ke(){const e=o("exercise-search-form"),t=o("exercise-search-input"),n=o("exercise-clear-btn");if(!e||!t)return;d(t,"input",()=>{t.value.trim()?n.classList.remove("hidden"):n.classList.add("hidden")},"search-input"),d(n,"click",async()=>{t.value="",n.classList.add("hidden"),t.focus(),s.keyword="",s.page=1;try{await f()}catch(i){console.error("Failed to fetch exercises:",i)}},"search-clear");const r=We(async()=>{const i=t.value.trim();if(i.length===0){s.keyword="",s.page=1;try{await f()}catch(a){console.error("Failed to fetch exercises:",a)}}else if(i.length>=2){s.keyword=i,s.page=1;try{await f()}catch(a){console.error("Failed to search exercises:",a)}}},600);d(t,"input",r,"search-debounced"),d(e,"submit",async i=>{i.preventDefault();const a=t.value.trim();s.keyword=a,s.page=1;try{await f()}catch(c){console.error("Failed to search exercises:",c)}},"search-submit")}function Ve(){const e=o("workouts-container");e&&d(e,"click",async t=>{const n=t.target.closest(".section-tile");if(n){t.preventDefault();const i=n.dataset.name,a=n.dataset.filter;if(!i)return;s.view="exercises",s.category=i,s.categoryFilter=a,s.page=1,s.keyword="",je(i),Ke();try{await f()}catch(c){console.error("Failed to fetch exercises:",c)}return}const r=t.target.closest(".workout-start-btn");if(r){const i=r.dataset.id;i&&X(i)}},"workouts")}function Je(){let e=P();ie(()=>{const t=P();t!==e&&(e=t,s.page=1,f())})}function Qe(){const e=document.querySelector(".main-content");e&&e.classList.add("loaded"),ae(async()=>{try{await te(),await f()}catch(t){console.error("Error initializing home page:",t)}}),Ye(),Ve(),j(ze),Je()}const m={page:1};async function L(){if(!o("favorites-container"))return;const t=M();if(t.length===0){await H([],"favorites-container"),x(1,1,"favorites-pager");return}const n=q(),r=Ue(),i=r?Math.ceil(t.length/n):1;m.page>i&&(m.page=i);const a=r?(m.page-1)*n:0,c=r?a+n:t.length,l=t.slice(a,c);await H(l,"favorites-container"),r&&x(m.page,i,"favorites-pager")}function Ze(e){e&&e!==m.page&&(m.page=e,L())}async function Xe(e){p("workout-popup"),p("workout-modal"),await L()}function et(){const e=o("favorites-container");e&&d(e,"click",async t=>{const n=t.target.closest(".bookmark-delete-btn");if(n){t.stopPropagation();const i=n.dataset.id;if(i){Z(i);try{await L()}catch(a){console.error("Не вдалося відобразити обране:",a)}}return}const r=t.target.closest(".workout-start-btn");if(r){t.stopPropagation();const i=r.dataset.id;i&&X(i,{onFavoriteChange:(a,c)=>{c||Xe()}})}},"favorites")}function tt(){let e=q();ie(()=>{const t=q();t!==e&&(e=t,m.page=1,L())})}function nt(){const e=document.querySelector(".favorites-page");e&&e.classList.add("loaded"),ae(async()=>{try{await te(),await L()}catch(t){console.error("Error initializing favorites page:",t)}}),et(),j(Ze,"favorites-pager"),tt()}function rt(){const e=o("mobile-menu"),t=o("burger-btn");e&&(e.showModal(),document.body.style.overflow="hidden"),t&&t.setAttribute("aria-expanded","true")}function B(){const e=o("mobile-menu");e&&e.close()}function it(){const e=o("burger-btn"),t=o("mobile-menu"),n=o("mobile-close-btn");if(!e||!t||!n)return;e.addEventListener("click",rt),n.addEventListener("click",B),t.addEventListener("click",i=>{i.target===t&&B()}),t.querySelectorAll(".mobile-nav-link").forEach(i=>{i.addEventListener("click",B)}),t.addEventListener("close",()=>{e.setAttribute("aria-expanded","false"),document.body.style.overflow=""})}function at(){const e=window.location.pathname;document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(n=>{const r=n.getAttribute("href");e.endsWith(r.replace("./","/"))||e.endsWith("/")&&r.includes("index.html")||e.endsWith("/index.html")&&r.includes("index.html")||e.includes("favorites")&&r.includes("favorites")?(n.setAttribute("aria-current","page"),n.classList.add("active")):(n.removeAttribute("aria-current"),n.classList.remove("active"))})}function ot(){it(),at()}document.addEventListener("DOMContentLoaded",ot);function st(){console.log("initYear called");try{const e=document.querySelector(".footer-copyright");if(console.log("footerCopyright element:",e),!e){console.warn("Footer copyright element not found");return}const t=new Date().getFullYear();console.log("Current year:",t),e.textContent=`©${t}`,console.log("Year updated successfully")}catch(e){console.error("Error updating footer year:",e)}}function ct(){const e=window.location.pathname,t=document.getElementById("nav-home"),n=document.getElementById("nav-favorites");e.includes("favorites")?n==null||n.classList.add("active"):t==null||t.classList.add("active")}function lt(){const e=document.getElementById("subscription-form");e&&e.addEventListener("submit",async t=>{t.preventDefault();const n=e.email.value;try{await he(n),F.success("Successfully subscribed!"),e.reset()}catch{}})}document.addEventListener("DOMContentLoaded",()=>{st(),ct(),lt(),document.getElementById("workouts-container")&&Qe(),document.getElementById("favorites-container")&&nt()});
//# sourceMappingURL=main-XVRO5vev.js.map
