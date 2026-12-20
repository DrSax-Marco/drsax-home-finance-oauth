/* DrSax UI 5.0 RC1 — local preference only */
(()=>{"use strict";
const key="drsax.ui.theme.v1", choices={midnight:"Midnight Glass",silver:"Frosted Silver",obsidian:"Obsidian Glass",aurora:"Aurora Glass",auto:"Automatico",legacy:"Titanium 2.0"};
const valid=v=>Object.prototype.hasOwnProperty.call(choices,v);
const media=window.matchMedia("(prefers-color-scheme: dark)");
let selected="midnight";try{const saved=localStorage.getItem(key);if(valid(saved))selected=saved}catch{}
function apply(){const theme=selected==="auto"?(media.matches?"midnight":"silver"):selected;if(theme==="legacy")delete document.documentElement.dataset.drsaxTheme;else document.documentElement.dataset.drsaxTheme=theme;}
apply();
function mount(){const target=document.querySelector(".topbar .shell");if(!target||target.querySelector(".drsax-theme-picker"))return;const label=document.createElement("label");label.className="drsax-theme-picker";label.textContent="Tema";const select=document.createElement("select");for(const [value,name] of Object.entries(choices)){const option=document.createElement("option");option.value=value;option.textContent=name;select.append(option)}select.value=selected;select.addEventListener("change",()=>{if(!valid(select.value))return;selected=select.value;try{localStorage.setItem(key,selected)}catch{}apply()});label.append(select);target.append(label)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
if(media.addEventListener)media.addEventListener("change",()=>{if(selected==="auto")apply()});
})();