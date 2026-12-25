const catalog={
 facilities:{title:"Facilities Management",desc:"Coordinate facilities services, meeting rooms, maintenance and assets.",stats:[["12","Sample assets"],["3","Open service requests"],["2","Room bookings"]],records:[
 ["FAC-001","Air conditioning inspection","Maintenance","Scheduled","Building A · Floor 2","Preventive maintenance inspection"],
 ["FAC-002","Meeting room booking","Bookings","Confirmed","Meeting Room A · 10:00–11:00","Team briefing"],
 ["FAC-003","Office cleaning request","Cleaning","In progress","Reception area","Routine cleaning service"],
 ["FAC-004","Workstation monitor","Assets","Available","IT equipment","Inventory sample"],
 ["FAC-005","Meeting Room B","Rooms","Available","Capacity: 12 · TV · Whiteboard","Room availability sample"]]},
 warehouse:{title:"Warehouse Management",desc:"Monitor stock levels, requisitions and inventory records.",stats:[["48","Sample stock items"],["4","Low-stock alerts"],["6","Open requisitions"]],records:[
 ["WH-001","A4 paper cartons","Inventory","In stock","Quantity: 64 · Main store","Office supplies"],
 ["WH-002","Printer toner","Inventory","Low stock","Quantity: 4 · Main store","Reorder threshold: 5"],
 ["WH-003","Laptop docking station","Requisition","Pending","Quantity: 3 · IT store","Sample requisition"],
 ["WH-004","Cleaning materials","Inventory","In stock","Quantity: 28 · Store B","Facilities supplies"],
 ["WH-005","Stationery delivery","Requisition","Approved","Quantity: 12 · Main store","Sample incoming request"]]},
 transport:{title:"Transport Management",desc:"Follow fleet availability, trip requests and schedules.",stats:[["6","Sample vehicles"],["3","Scheduled trips"],["1","Maintenance due"]],records:[
 ["TR-001","Supplier pickup","Trips","Scheduled","28 Dec · 09:00–11:00","Demo trip · Vehicle A"],
 ["TR-002","Vehicle A","Fleet","Available","Sedan · Fleet reference V-A","Sample fleet record"],
 ["TR-003","Interoffice shuttle","Trips","Confirmed","29 Dec · 08:00–09:00","Demo trip · Vehicle B"],
 ["TR-004","Vehicle C","Fleet","Maintenance due","Preventive service","No real registration numbers"],
 ["TR-005","Office delivery","Trips","Pending","30 Dec · 12:00–13:00","Sample transport request"]]},
 access:{title:"Access Card Management",desc:"View visitor registration, temporary access and card records.",stats:[["8","Sample access cards"],["2","Temporary cards"],["1","Replacement request"]],records:[
 ["AC-001","Sample employee A","Permanent cards","Active","Access Card Demo 001","Illustrative employee access"],
 ["AC-002","Sample visitor B","Temporary cards","Scheduled","Visitor Demo 002 · 10:00–12:00","Fictional temporary access"],
 ["AC-003","Sample replacement request","Replacements","Pending","Card Demo 003","Replacement example"],
 ["AC-004","Sample visitor C","Visitors","Registered","Visitor Demo 004","No real visitor information"],
 ["AC-005","Sample employee D","Permanent cards","Active","Access Card Demo 005","Illustrative employee access"]]}
};
let page="overview",category="All",selected=null;
const $=id=>document.getElementById(id);
const escape=str=>String(str).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
function navigate(next){if(next!=="overview"&&!catalog[next])next="overview";page=next;category="All";selected=null;$("search").value="";$("detail").hidden=true;$("overview").hidden=next!=="overview";$("workspace").hidden=next==="overview";
document.querySelectorAll("#nav button").forEach(b=>{if(b.dataset.page===next)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
if(next!=="overview"){const d=catalog[next];$("module-title").textContent=d.title;$("module-desc").textContent=d.desc;$("stats").innerHTML=d.stats.map(([a,b])=>'<div class="stat"><strong>'+escape(a)+'</strong><span>'+escape(b)+'</span></div>').join("");$("table-title").textContent=d.title+" register";renderTabs();renderRows()}
if(location.hash!==("#"+next))history.replaceState(null,"","#"+next);
window.scrollTo({top:0,behavior:"instant"});
}
function renderTabs(){const cats=["All",...new Set(catalog[page].records.map(r=>r[2]))];$("tabs").innerHTML=cats.map(c=>'<button type="button" data-category="'+escape(c)+'" aria-pressed="'+(c===category)+'">'+escape(c)+'</button>').join("")}
function renderRows(){const needle=$("search").value.trim().toLowerCase();const records=catalog[page].records.filter(r=>(category==="All"||r[2]===category)&&r.join(" ").toLowerCase().includes(needle));$("result-count").textContent=records.length+" sample record"+(records.length===1?"":"s");$("rows").innerHTML=records.length?records.map(r=>'<tr><td>'+escape(r[0])+'</td><td>'+escape(r[1])+'</td><td>'+escape(r[2])+'</td><td><span class="badge">'+escape(r[3])+'</span></td><td><button type="button" class="view" data-record="'+escape(r[0])+'" aria-label="View '+escape(r[0])+'">View</button></td></tr>').join(""):'<tr><td colspan="5" class="empty">No sample records match your search.</td></tr>'}
function showDetails(id){const r=catalog[page].records.find(x=>x[0]===id);if(!r)return;selected=id;$("record-title").textContent=r[1];const labels=["Reference","Description","Category","Status","Details","Notes"];$("details").innerHTML=labels.map((label,i)=>'<div><dt>'+escape(label)+'</dt><dd>'+escape(r[i])+'</dd></div>').join("");$("detail").hidden=false;$("detail").scrollIntoView({behavior:"smooth",block:"nearest"})}
document.addEventListener("click",event=>{const b=event.target.closest("button");if(!b)return;if(b.dataset.page){navigate(b.dataset.page)}else if(b.dataset.category){category=b.dataset.category;selected=null;$("detail").hidden=true;renderTabs();renderRows()}else if(b.dataset.record){showDetails(b.dataset.record)}else if(b.id==="close-detail"){$("detail").hidden=true;selected=null}});
$("search").addEventListener("input",()=>{if(page!=="overview"){$("detail").hidden=true;selected=null;renderRows()}});
window.addEventListener("hashchange",()=>navigate(location.hash.slice(1)));
navigate(location.hash.slice(1)||"overview");
