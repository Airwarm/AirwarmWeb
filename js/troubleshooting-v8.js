(function(){
"use strict";
const src={
 thermostat:"https://passivuk.zendesk.com/hc/en-gb/articles/26080817808017-How-to-use-the-Passiv-Thermostat",
 programmer:"https://passivuk.zendesk.com/hc/en-gb/articles/26108844119185-How-to-use-the-Passiv-Programmer",
 charge:"https://passivuk.zendesk.com/hc/en-gb/articles/25541256044561-How-do-I-charge-my-thermostat",
 hub:"https://passivuk.zendesk.com/hc/en-gb/articles/25541341365521-Hub-is-offline"
};
const T=(title,where,steps,source,keys=[])=>[title,steps,source,where,keys];
const routes={
 "No heating":[
 T("Check your thermostat","The small room temperature control on your wall.",["Press any front button once to wake the Passiv Thermostat.","Check whether the screen comes on. If heating is already working, choose Yes; otherwise continue."],src.thermostat,["thermostat"]),
 T("Charge a flat wireless thermostat","The small wireless Passiv Thermostat, if fitted.",["If the screen woke normally and this is not a flat wireless thermostat, skip this check. Only remove the known wireless model. Gently lift it from the bracket from the bottom edge.","Charge using a standard 5 V USB-A to USB-C phone charger, uncovered on a flat surface. Do not use a laptop or fast USB-C charger.","Once charged (up to four hours), return it to its wall bracket. If wired or unsure, skip this check."],src.charge,["thermostat"]),
 T("Check the heating is not switched off","The larger Passiv Programmer with four buttons along the bottom.",["Press a button once if the screen is blank. Press Centre to open the menu.","Use Up or Down to select Away mode; press Centre. If the top ON/OFF switch is ON by mistake, highlight it, press Centre and check it shows OFF.","Return to the menu, select Summer mode and use Centre to turn it off if you want heating. For other controls use your handover guide."],src.programmer,["programmer"]),
 T("Set your usual room temperature","The small room thermostat, not the Samsung heat pump screen.",["Press a button to wake the display, then press again to show your target.","Use Up or Down to choose your normal comfortable temperature above the current room temperature. Press Centre to confirm.","Give the heating time to respond. After the test, hold Centre for 5 seconds and select Resume schedule if you want to restore the usual programme."],src.thermostat,["thermostat"]),
 T("Allow the hot water to finish heating","Your normal Programmer or app.",["Your radiators may pause while the hot water tank heats. Allow the normal cycle to finish and recheck the room temperature.","If the house is becoming too cold or someone is vulnerable, contact AIRWARM promptly."],src.programmer,["programmer"]),
 T("Look for a warning","The normal control display, only if safely accessible.",["If you see a fault code, write it down exactly. Do not enter installer menus or repeatedly reset the heat pump.","If your home is still cold, choose No to send us the checks you have tried."],null,["programmer","samsung"])
 ],
 "No hot water":[
 T("Check the other taps","A working hot tap, such as a kitchen or bathroom basin.",["Carefully check whether another hot tap has the same problem. If only one outlet is affected, tell us which one in your report.","If all taps are now hot, choose Yes. Do not dismantle a tap."],null,[]),
 T("Check the water is not switched off","The larger Passiv Programmer, if your installation uses it for hot water.",["Press any button to wake the display. If a Hot water percentage tile is shown at the top, Passiv controls hot water.","Press Centre to open the menu, then use Up or Down and Centre to select Away mode. If the top switch is ON by mistake, highlight it, press Centre and verify OFF.","If there is no hot-water tile, use your own separate hot-water controller and handover instructions."],src.programmer,["programmer"]),
 T("Check the usual hot-water schedule","Your Programmer or separate hot-water controller.",["Open your normal schedule using the handover guide. Make sure a hot-water period is enabled.","If it has been accidentally switched off, return it to the usual schedule. Do not change safety temperatures."],src.programmer,["programmer"]),
 T("Try a normal hot-water boost","The larger four-button Passiv Programmer, if it controls your hot water.",["If the screen is blank, press any button once. Press Centre on the home screen to open the menu.","Use Up or Down to highlight Hot water boost. Press Centre to start the one-hour boost. If already active, leave it running.","Allow the boost to finish and carefully recheck a tap. For other controllers, use only the ordinary boost in your handover."],src.programmer,["programmer"]),
 T("Look for a warning","The normal heat pump or Programmer display, if safely accessible.",["Note the exact code, if showing one, and whether your heating is working.","If you still have no hot water after the ordinary boost, choose No to report it. Do not touch cylinder valves or unfamiliar immersion controls."],null,["programmer","samsung"])
 ],
 "System pressure":[
 T("Read the heating pressure","The gauge for your heating water, not the tap-water pressure gauge.",["Only read a gauge or display you can safely reach without climbing or removing covers.","Compare the reading to the normal cold range stated in your own handover guide. If you have not been shown the normal range, choose Not sure.","Only choose Yes if the pressure and heating are back to normal."],null,["heatingGauge"]),
 T("Use your own approved filling instructions","The filling point identified in your installation handover. Do not work from a photo alone.",["Only top up if your engineer has shown you the exact valves and approved a written filling method for your system.","Follow that method exactly. If you have not been shown, do not operate any valves. Contact AIRWARM instead.","Do not keep topping up if the pressure drops again."],null,[]),
 T("Check for a visible leak","Only the visible, easily accessible area near your heating system.",["Look from a safe position for signs of water leaking. Do not touch a hot pipe or wet electrical equipment.","If there is significant leakage or wet electrics, stop. If pressure keeps dropping or remains unclear, report it."],null,[])
 ],
 "Passiv Hub offline":[
 T("Check your home internet","Your phone or another device on your normal home Wi-Fi.",["Try opening a webpage on a different device connected to your Wi-Fi.","If the internet is down, use the working wall Programmer/thermostat to control heating locally and follow your broadband provider’s usual guidance. Recheck the Passiv app when the internet returns."],src.hub,["router"]),
 T("Check accessible network connections","The Passiv Hub (separate small box) and your home router, if easily accessible.",["Ensure the visible network cable is firmly plugged in at both ends. If network adapters are fitted, look at their ordinary status lights.","Do not climb into the loft, open covers or alter wiring. Skip inaccessible checks."],src.hub,["hub","router","network"]),
 T("Check whether you changed your router","The Passiv app on your phone.",["If you recently changed your broadband router, open Settings → Account → System in the app.","Follow the app’s instructions to update the internet connection. If the router has not changed, move on."],src.hub,[]),
 T("Check the Hub has power","The small Passiv Hub and its own ordinary plug socket, if safely accessible.",["Look for normal indicator lights. Check the visible power lead is firmly connected.","If the Hub is inaccessible, do not climb or move equipment. Continue or contact us."],src.hub,["hub"]),
 T("Restart only the Passiv Hub once","The identified Hub’s own dry, undamaged, accessible plug.",["Switch off the Hub at its ordinary socket or unplug only the Hub. Never switch off the heat pump during this check.","Wait one minute, restore power, then give the Hub a few minutes to reconnect. Do not do this during an update.","Reopen the app. If it is still offline, choose No."],src.hub,["hub"])
 ],
 "Fault code showing":[
 T("Write down the warning","The normal control display.",["Note the exact code or take a photo if you can safely reach the screen.","Only follow an ordinary homeowner action explained for that exact code in your own guide. Never enter installer menus."],null,["programmer","samsung"]),
 T("Check ordinary settings","The normal room thermostat and Programmer.",["Check your usual temperature, schedule and Away or Summer mode. Correct an ordinary setting only if you know it is wrong.","If the warning remains or comes back, choose No. Do not repeatedly reset the system."],src.programmer,["thermostat","programmer"])
 ],
 "One radiator cold":[
 T("Check its ordinary temperature dial","The numbered temperature dial on one end of the cold radiator, if fitted. It is not the small capped balancing valve.",["If the room is colder than you want and the radiator has an ordinary adjustable dial, turn it to a higher normal number. Do not force it, remove the head, or alter the capped valve at the other end.","Leave any radiator that your installer said must stay open exactly as it is. Allow normal heating time, then check whether the room is warming."],"https://www.stelrad.com/news-events/blog/how-to-turn-on-a-radiator/",[]),
 T("Check the room is asking for heat","The small room thermostat or your usual heating schedule.",["While heating is running, check your room target is above the room temperature. Raise it to your usual comfort setting if it was set too low.","If several rooms are cold, choose No and tell AIRWARM, or go back to the problem list and choose No heating."],src.thermostat,["thermostat"]),
 T("Tell us which radiator is affected","The cold radiator, without removing anything.",["Note the room, whether the whole radiator is cold or only part of it, and whether other rooms warm normally.","Do not bleed or refill this system unless AIRWARM has approved and shown you how for your installation. If it is still cold, choose No to send the observations."],null,[])
 ],
 "Something else":[
 T("Check your everyday controls","Your normal room thermostat and Programmer.",["Check that the usual temperatures and heating/hot-water schedules are set as intended. Correct an accidental normal setting using your handover."],src.programmer,["thermostat","programmer"]),
 T("Check what is happening","Only the easily visible equipment, from a safe position.",["Heat pumps can run steadily and release steam briefly during defrost. Do not touch the outdoor fan or chip ice.","If the issue persists, note when it happens and any warning. Significant leaks, electrical danger or unusual persistent ice need attention."],null,["outdoor"])
 ]
};
const $=id=>document.getElementById(id), panels=["tg-safety","tg-stop","tg-choose","tg-question","tg-review","tg-resolved"];
let safety="",route="",step=0,answers=[],stopped=false;
const demo=window.AIRWARM_OWNER_DEMO||null;
const validReference=x=>typeof x==="string"&&/^AW-[A-Z0-9]{4,24}$/i.test(x.trim())?x.trim().toUpperCase():"";
const qrReference=validReference(demo?demo.ref:new URLSearchParams(location.search).get("job"));
function setupReference(){
 const field=$("tg-ref");field.value=qrReference;field.readOnly=!!qrReference;
 $("tg-ref-label").textContent=qrReference?"Job reference (from your QR code)":"Job reference (optional if you did not open your job QR)";
 $("tg-ref-help").textContent=qrReference?"Automatically filled in for this report.":"Scan the QR code in your AIRWARM handover to fill this in automatically. You can still send a report without it.";
}
setupReference();
const profile=demo?.profile||null;
const contactFields=[["Name","tg-name","name"],["Property address","tg-address","address"],["Email","tg-contact-email","email"],["Phone","tg-contact-phone","phone"]];
let contactStatus="";
function setupContact(){
 contactStatus="";
 $("tg-profile").hidden=!profile;
 $("tg-contact-fields").hidden=!!profile;
 $("tg-contact-heading").textContent=profile?"Are your details still correct?":"Contact details (optional)";
 $("tg-contact-note").textContent=profile?"Please check your details before preparing the report.":"The general QR guide does not load personal information. If you want us to contact you, enter your preferred contact details.";
 contactFields.forEach(([label,id,key])=>{
  $(id).value=profile?.[key]||"";
  if(profile)$("tg-profile-"+key).textContent=profile[key]||"Not recorded";
 });
 $("tg-confirm-contact").setAttribute("aria-pressed","false");
 $("tg-change-contact").setAttribute("aria-pressed","false");
}
function selectContact(correct){
 contactStatus=correct?"Confirmed by homeowner":"Updated by homeowner — verify before changing the job record";
 $("tg-confirm-contact").setAttribute("aria-pressed",String(correct));
 $("tg-change-contact").setAttribute("aria-pressed",String(!correct));
 $("tg-contact-fields").hidden=correct;
 if(!correct)$("tg-name").focus();
 updateLink();
}
$("tg-confirm-contact").onclick=()=>selectContact(true);
$("tg-change-contact").onclick=()=>selectContact(false);
setupContact();
function contactReport(){
 if(profile&&!contactStatus)return ["Contact details: not confirmed by homeowner (verify before use)"];
 const out=contactFields.map(([label,id,key])=>label+": "+(profile&&contactStatus==="Confirmed by homeowner"?(profile[key]||""):$(id).value.trim())).filter(line=>!line.endsWith(": "));
 if(profile)out.unshift("Contact details: "+contactStatus);
 return out;
}
function locationPanel(q){
 const p=$("tg-location");p.replaceChildren();const strong=document.createElement("strong");strong.textContent="Where to look";p.append(strong);
 const loc=document.createElement("p");loc.textContent=q[3];p.append(loc);
 const approved=demo?.photos(q[4])||[];
 approved.forEach(r=>{
   const note=document.createElement("p");note.className="tg-photo-location";note.textContent=r.title+": "+r.location;p.append(note);
   const detail=document.createElement("details"),sum=document.createElement("summary"),img=document.createElement("img");sum.textContent="View photo of "+r.title;img.src=r.img;img.alt=r.title+" — "+r.location;img.className="tg-location-image";detail.append(sum,img);p.append(detail);
 });
}
function show(id){panels.forEach(p=>{$(p).hidden=p!==id});const h=$(id).querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:"start"});}}
document.querySelectorAll("[data-safe]").forEach(b=>b.addEventListener("click",()=>{safety=b.dataset.safe;stopped=safety!=="No";route="";step=0;answers=[];show(stopped?"tg-stop":"tg-choose")}));
$("tg-to-safety").onclick=()=>show("tg-safety");
Object.keys(routes).forEach(name=>{const b=document.createElement("button");b.type="button";b.className="aw-btn aw-btn--primary";b.textContent=name;b.addEventListener("click",()=>{route=name;step=0;answers=[];stopped=false;question()});$("tg-routes").append(b)});
function question(){const q=routes[route][step];$("tg-progress").textContent=route+" • Check "+(step+1)+" of "+routes[route].length;$("tg-title").textContent=(step===0?"1st port of call: ":"")+q[0];locationPanel(q);const hint=$("tg-hint");hint.replaceChildren();q[1].forEach(t=>{const li=document.createElement("li");li.textContent=t;hint.append(li)});const src=$("tg-source");src.replaceChildren();if(q[2]){const a=document.createElement("a");a.href=q[2];a.target="_blank";a.rel="noopener noreferrer";a.textContent="Manufacturer homeowner guidance (opens in a new tab)";src.append(a)}$("tg-back").textContent=step===0?"Back to problem list":"‹ Previous question";$("tg-prompt").textContent="Did this fix the problem?";const opt=$("tg-options");opt.replaceChildren();["Yes","No","Not sure"].forEach(value=>{const b=document.createElement("button");b.type="button";b.className="aw-btn "+(value==="Yes"?"aw-btn--primary":"aw-btn--secondary");b.textContent=value;if(answers[step]===value)b.setAttribute("aria-pressed","true");b.onclick=()=>{answers[step]=value;answers.length=step+1;if(value==="Yes"){show("tg-resolved");return;}if(step+1===routes[route].length){review();return;}step++;question()};opt.append(b)});if(route==="No hot water"&&step===0){const one=document.createElement("button");one.type="button";one.className="aw-btn aw-btn--secondary";one.textContent="Only one tap is cold — report that problem";one.onclick=()=>{answers[step]="Only one tap affected; other hot outlets work";answers.length=step+1;review()};opt.append(one)}show("tg-question")}
$("tg-back").onclick=()=>{if(step===0){show("tg-choose");return;}step--;question()};
$("tg-resolved-back").onclick=()=>question();
$("tg-resolved-done").onclick=()=>reset();
$("tg-stop-now").onclick=()=>{stopped=true;show("tg-stop")};
$("tg-review-back").onclick=()=>{if(stopped){show("tg-safety");return;}if(route)question();else show("tg-safety")};
function compose(){return [(demo?"AIRWARM DEMO — homeowner support report":"AIRWARM customer support report"),"Safety check (signs of immediate danger?): "+safety,"Issue: "+(route||"Safety concern"),...answers.map((a,i)=>routes[route][i][0]+" — Did this fix the problem? "+a),route==="System pressure"?"Pressure guidance: no generic refill directions given. Only use the approved, demonstrated method for your own installation.":"",stopped?"Further checks stopped because of possible danger.":""].filter(Boolean).join("\n")}
function review(){$("tg-review-intro").textContent=stopped?"Checks were stopped for safety. Do not resume until it is safe.":"The available safe steps have been tried or could not be completed. AIRWARM can now help investigate.";$("tg-draft").value=compose();if(route==="System pressure"&&!stopped)$("tg-status").innerHTML="<strong>NOT SENT.</strong> Pressure checks only. Contact AIRWARM before refilling unless a competent installer has approved and demonstrated the exact method for your installed system.";else $("tg-status").textContent="NOT SENT. Opening an email draft does not send an email; you must send it yourself.";updateLink();show("tg-review")}
$("tg-stop-review").onclick=review;
function report(){const fields=[["Job reference","tg-ref"],["Fault code","tg-code"],["Gauge reading","tg-pressure"],["Additional notes","tg-notes"]].map(([label,id])=>label+": "+(id==="tg-ref"&&qrReference?qrReference:$(id).value.trim()));return $("tg-draft").value.trim()+"\n\n"+fields.concat(contactReport()).join("\n")}
function updateLink(){const full=report();$("tg-full-preview").textContent=full;$("tg-email").href="mailto:support@airwarm.co.uk?subject="+encodeURIComponent((demo?"[DEMO] ":"")+"AIRWARM customer support: "+(qrReference?qrReference+" — ":"")+(route||"Safety concern"))+"&body="+encodeURIComponent(full);}
["tg-ref","tg-code","tg-pressure","tg-notes","tg-draft","tg-name","tg-address","tg-contact-email","tg-contact-phone"].forEach(id=>$(id).addEventListener("input",updateLink));
$("tg-email").addEventListener("click",()=>{$("tg-status").textContent="NOT SENT. Your email application should open with a draft. Review it and press Send yourself. If it does not open, copy or download the report."});
$("tg-copy").onclick=async()=>{try{await navigator.clipboard.writeText(report());$("tg-status").textContent="NOT SENT. Report copied. Paste it into your email to support@airwarm.co.uk."}catch(e){$("tg-status").textContent="NOT SENT. Copy is unavailable in this browser. Download the report or select the report text and copy it manually."}};
$("tg-download").onclick=()=>{const blob=new Blob([report()],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="airwarm-support-report.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);$("tg-status").textContent="NOT SENT. Report downloaded. Attach it to an email to support@airwarm.co.uk."};
function reset(){if(!window.confirm("Start again and clear this report?"))return;safety="";route="";step=0;answers=[];stopped=false;["tg-ref","tg-code","tg-pressure","tg-notes","tg-draft"].forEach(id=>$(id).value="");setupReference();setupContact();$("tg-email").href="mailto:support@airwarm.co.uk";show("tg-safety")};$("tg-restart").onclick=reset;
})();