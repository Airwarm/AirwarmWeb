(function(){
"use strict";
const routes={
  "No heating": [
    [
      "Wake your thermostat",
      "Press a normal control button to wake the display. For Passiv, press a front button. If it is blank, move to the next check; do not touch any wiring. If it wakes, see whether the room is warming as expected.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/26080817808017-How-to-use-the-Passiv-Thermostat"
    ],
    [
      "Charge a flat wireless thermostat if applicable",
      "Only if you know you have a wireless Passiv Thermostat with a flat battery: follow the device's charging instructions using a standard 5 V USB-A to USB-C charger (not a laptop or USB-C to USB-C charger). When fully charged, return it to its wall bracket so it can communicate. If yours is wired or a different model, do not remove it; move on.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/25541256044561-How-do-I-charge-my-thermostat"
    ],
    [
      "Check Away or Summer mode",
      "On a Passiv Programmer, wake the screen with a button, then press again to enter the normal menu. Scroll with the arrows and choose Away mode or Summer mode using Centre. End any unintended Away period and turn Summer mode off if you want space heating. For other controls use your handover guide; leave service settings alone.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/26108844119185-How-to-use-the-Passiv-Programmer"
    ],
    [
      "Check your room target and schedule",
      "If you have the Passiv Thermostat, wake it, then tap a button again to reveal the set temperature. Adjust with the arrows in half-degree steps to your normal comfortable target above the room temperature. Confirm with Centre, or leave it five seconds. Allow the heating time to respond. To return to the schedule afterwards, hold Centre for five seconds, highlight “Resume schedule” and confirm. For other controls follow your handover guide.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/26080817808017-How-to-use-the-Passiv-Thermostat"
    ],
    [
      "Check whether hot water is taking priority",
      "On systems that use hot-water priority, room heating may pause while the cylinder reheats. Let the normal cycle finish and then check the heating again. Do not alter cylinder controls or safety settings.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/26108844119185-How-to-use-the-Passiv-Programmer"
    ],
    [
      "Check for a displayed warning",
      "If the controls show a code, write it down exactly. Do not repeatedly reset the equipment. If there is no code and rooms remain cold, the simple checks are complete."
    ]
  ],
  "No hot water": [
    ["Check Away mode first","If your Passiv Programmer controls hot water, tap to wake it and tap again to enter the menu. Navigate with the arrows and use Centre to open Away mode. If an Away period is active by mistake, end it so heating and hot water can operate normally. For other controls use your handover guide.","https://passivuk.zendesk.com/hc/en-gb/articles/26108844119185-How-to-use-the-Passiv-Programmer"],
    [
      "Check your normal hot-water schedule",
      "Use the hot-water controls shown in your handover guide. Confirm that there is a scheduled heating period and that it is enabled. Some Passiv systems control space heating only, so use the separate hot-water controller if that is how yours was installed.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/26108844119185-How-to-use-the-Passiv-Programmer"
    ],
    [
      "Allow the cylinder to recover",
      "If you have used a lot of hot water recently or it is currently reheating, let the normal cycle finish and recheck a tap carefully. Do not increase temperature limits."
    ],
    [
      "Try your usual hot-water boost",
      "If Passiv is confirmed to control your cylinder, press a Programmer button to wake it, then again to access its menu. Scroll to “Hot water boost” with the arrows and confirm using Centre. Give the boost an hour and recheck carefully. Selecting the same item again ends it early. Other systems: use only the ordinary boost explained in your handover. Never change safety temperatures or use an unfamiliar immersion heater.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/26108844119185-How-to-use-the-Passiv-Programmer"
    ],
    [
      "Check for warnings",
      "Note any displayed fault code and whether heating still works. If no hot water after the ordinary schedule and boost, further investigation is needed."
    ]
  ],
  "System pressure": [
    [
      "Read the pressure safely",
      "Look at the gauge or normal display only if easily accessible. Compare with the normal range in your own commissioning handover instructions. Do not use any generic pressure range or operate valves. If you have not been shown the normal range, choose Not sure."
    ],
    [
      "Follow only your approved handover method",
      "If a competent installer has specifically approved and demonstrated the exact refill procedure on your installed system, follow only that written method, and stop if it differs or is unclear. This guide gives no generic filling steps. Otherwise do not refill. Recheck the reading only if safe."
    ],
    [
      "Look for visible leaks",
      "Check only what is visible from a safe position. If you see significant leakage or wet electrics, stop checks immediately using the safety button. If the pressure is out of the approved range, keeps dropping, or the issue remains unclear, we need to investigate."
    ]
  ],
  "Passiv Hub offline": [
    [
      "Check your home internet",
      "Try opening a normal webpage on another device connected to your home Wi-Fi. If internet is down, wait for it to return or follow your broadband provider's guidance. The Passiv Programmer and Thermostat can still provide local control, if working normally. Recheck the app when internet returns.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/25541341365521-Hub-is-offline"
    ],
    [
      "Check accessible network connections",
      "If your Hub and router are safely accessible, check that the Ethernet network cable is firmly connected at both ends. If you use an approved network extender, check its normal status lights and accessible network plugs. Do not climb, open covers or alter wiring.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/25541341365521-Hub-is-offline"
    ],
    [
      "Has your broadband router changed?",
      "If you replaced the router, follow Passiv's app instructions under Settings, Account, System to amend your internet connection. If the router has not changed or you cannot access this safely, move on.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/25541341365521-Hub-is-offline"
    ],
    [
      "Check power to the Hub",
      "Check normal indicator lights and whether the Hub's own accessible 3-pin plug and low-voltage power lead are firmly connected. No climbing or access to wiring. If the Hub still has no lights or the connection is inaccessible, move on.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/25541341365521-Hub-is-offline"
    ],
    [
      "Restart the Passiv Hub once",
      "Only if you have positively identified the Hub's own accessible, dry, undamaged plug: switch off its socket or unplug the Hub, leave it off for one minute, then restore power. Allow several minutes to reconnect before checking the app. Do not switch off the heat pump or other equipment; do not try this during an update or if access is unsafe.",
      "https://passivuk.zendesk.com/hc/en-gb/articles/25541341365521-Hub-is-offline"
    ]
  ],
  "Fault code showing": [
    [
      "Record and check the exact code",
      "Read the code from your normal control display and write it down. If your handover or manufacturer homeowner guide offers a safe user action for this exact code, follow only that guidance. Never open covers, alter settings, or repeatedly reset the system."
    ],
    [
      "Check normal homeowner controls",
      "If the display allows, check your usual schedule, target temperature and Away/Summer mode. Correct only an unintended ordinary homeowner setting. Do not guess if the code remains."
    ],
    [
      "Recheck the display",
      "If the code has cleared and heating and hot water are both working as expected, monitor the system. If it persists or recurs, report it with the exact code."
    ]
  ],
  "Something else": [
    [
      "Check your usual homeowner controls",
      "Confirm that your heating and hot water schedules and target temperatures are set as intended. Correct an unintended ordinary setting using your handover guide."
    ],
    [
      "Check for a normal operating change",
      "Heat pumps can run steadily for long periods or briefly release steam during defrost. If your own handover guide explains what you are seeing, monitor for normal operation. Ice that never clears, significant leaks or electrical danger need attention; stop if unsafe."
    ],
    [
      "Recheck your system",
      "If the issue persists, note what you can safely observe, when it happens and any warning message. Further investigation may be needed."
    ]
  ]
};
const $=id=>document.getElementById(id), panels=["tg-safety","tg-stop","tg-choose","tg-question","tg-review","tg-resolved"];
let safety="",route="",step=0,answers=[],stopped=false;
function show(id){panels.forEach(p=>{$(p).hidden=p!==id});const h=$(id).querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:"start"});}}
document.querySelectorAll("[data-safe]").forEach(b=>b.addEventListener("click",()=>{safety=b.dataset.safe;stopped=safety!=="No";route="";step=0;answers=[];show(stopped?"tg-stop":"tg-choose")}));
$("tg-to-safety").onclick=()=>show("tg-safety");
Object.keys(routes).forEach(name=>{const b=document.createElement("button");b.type="button";b.className="aw-btn aw-btn--primary";b.textContent=name;b.addEventListener("click",()=>{route=name;step=0;answers=[];stopped=false;question()});$("tg-routes").append(b)});
function question(){const q=routes[route][step];$("tg-progress").textContent=route+" • Check "+(step+1)+" of "+routes[route].length;$("tg-title").textContent=q[0];$("tg-hint").textContent=q[1];const src=$("tg-source");src.replaceChildren();if(q[2]){const a=document.createElement("a");a.href=q[2];a.target="_blank";a.rel="noopener noreferrer";a.textContent="Manufacturer homeowner guidance (opens in a new tab)";src.append(a)}$("tg-back").textContent=step===0?"Back to problem list":"‹ Previous question";$("tg-prompt").textContent="Did that fix it?";const opt=$("tg-options");opt.replaceChildren();["Yes","No","Not sure"].forEach(value=>{const b=document.createElement("button");b.type="button";b.className="aw-btn "+(value==="Yes"?"aw-btn--primary":"aw-btn--secondary");b.textContent=value;if(answers[step]===value)b.setAttribute("aria-pressed","true");b.onclick=()=>{answers[step]=value;answers.length=step+1;if(value==="Yes"){show("tg-resolved");return;}if(step+1===routes[route].length){review();return;}step++;question()};opt.append(b)});show("tg-question")}
$("tg-back").onclick=()=>{if(step===0){show("tg-choose");return;}step--;question()};
$("tg-resolved-back").onclick=()=>question();
$("tg-resolved-done").onclick=()=>reset();
$("tg-stop-now").onclick=()=>{stopped=true;show("tg-stop")};
$("tg-review-back").onclick=()=>{if(stopped){show("tg-safety");return;}if(route)question();else show("tg-safety")};
function compose(){return ["AIRWARM customer support report","Safety check (signs of immediate danger?): "+safety,"Issue: "+(route||"Safety concern"),...answers.map((a,i)=>routes[route][i][0]+" — Did that fix it? "+a),route==="System pressure"?"Pressure guidance: no generic refill directions given. Only use the approved, demonstrated method for your own installation.":"",stopped?"Further checks stopped because of possible danger.":""].filter(Boolean).join("\n")}
function review(){$("tg-review-intro").textContent=stopped?"Checks were stopped for safety. Do not resume until it is safe.":"The available safe steps have been tried or could not be completed. Airwarm can now help investigate.";$("tg-draft").value=compose();if(route==="System pressure"&&!stopped)$("tg-status").innerHTML="<strong>NOT SENT.</strong> Pressure checks only. Contact Airwarm before refilling unless a competent installer has approved and demonstrated the exact method for your installed system.";else $("tg-status").textContent="NOT SENT. Opening an email draft does not send an email; you must send it yourself.";updateLink();show("tg-review")}
$("tg-stop-review").onclick=review;
function report(){const fields=[["Job reference","tg-ref"],["Fault code","tg-code"],["Gauge reading","tg-pressure"],["Additional notes","tg-notes"]].map(([label,id])=>label+": "+$(id).value.trim());return $("tg-draft").value.trim()+"\n\n"+fields.join("\n")}
function updateLink(){$("tg-email").href="mailto:support@airwarm.co.uk?subject="+encodeURIComponent("Airwarm customer support: "+(route||"Safety concern"))+"&body="+encodeURIComponent(report());}
["tg-ref","tg-code","tg-pressure","tg-notes","tg-draft"].forEach(id=>$(id).addEventListener("input",updateLink));
$("tg-email").addEventListener("click",()=>{$("tg-status").textContent="NOT SENT. Your email application should open with a draft. Review it and press Send yourself. If it does not open, copy or download the report."});
$("tg-copy").onclick=async()=>{try{await navigator.clipboard.writeText(report());$("tg-status").textContent="NOT SENT. Report copied. Paste it into your email to support@airwarm.co.uk."}catch(e){$("tg-status").textContent="NOT SENT. Copy is unavailable in this browser. Download the report or select the report text and copy it manually."}};
$("tg-download").onclick=()=>{const blob=new Blob([report()],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="airwarm-support-report.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);$("tg-status").textContent="NOT SENT. Report downloaded. Attach it to an email to support@airwarm.co.uk."};
function reset(){if(!window.confirm("Start again and clear this report?"))return;safety="";route="";step=0;answers=[];stopped=false;["tg-ref","tg-code","tg-pressure","tg-notes","tg-draft"].forEach(id=>$(id).value="");$("tg-email").href="mailto:support@airwarm.co.uk";show("tg-safety")};$("tg-restart").onclick=reset;
})();