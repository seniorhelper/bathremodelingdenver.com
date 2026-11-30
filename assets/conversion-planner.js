/* Tub-to-shower question list builder. Runs on this page only; nothing is sent anywhere. */
(function () {
  "use strict";
  var go = document.getElementById("tsp-go"), out = document.getElementById("tsp-out");
  if (!go || !out) { return; }
  var byType = {
    square: ["How will you remove the cast-iron tub, and how will you protect the stairs?", "Where will you cut the plaster back to, and what goes on the wet walls?", "If the upstairs floor is out of level or a joist is damaged, how is that priced?"],
    bungalow: ["Will a 60-inch base fit this alcove as is, or do the walls need to move?", "How deep can the shower be for a seat or a helper?", "Where will the seat and grab bars go, and is there solid backing behind them?"],
    tudor: ["Can you keep the original floor tile outside the shower? What if it cracks?", "Is there enough ceiling height where the person will stand?", "Is the exhaust fan ducted outside, or into the attic?"],
    ranch: ["Will you take the mortar bed off to the studs? What goes back on?", "Will the drain move? Do you need to open the ceiling below?", "How low can the threshold be in this floor?"],
    split: ["Would the lower-level bathroom be a better place for the accessible shower?", "If the bathroom is over the garage, how are the pipes protected from freezing?", "Can the drain move without opening a finished ceiling?"],
    other: ["What is the tub made of, and how will you remove it?", "What is under the floor, and will the drain move?", "What threshold height can this floor take?"]
  };
  var extra = {
    window: "How will you handle the window in the wet wall: replace and seal it, raise it, or close it in? Will the new glass be safety glass?",
    only: "How many days will we be without a working shower, and what is the worst case?",
    walker: "Can you do a low-threshold or roll-in base, with a seat, a handheld shower and clear floor space in front?",
    upstairs: "Is there a main-floor bathroom that could become the everyday bathroom instead?"
  };
  go.addEventListener("click", function () {
    var t = document.getElementById("tsp-type").value;
    var list = (byType[t] || byType.other).slice();
    ["window", "only", "walker", "upstairs"].forEach(function (k) {
      var el = document.getElementById("tsp-" + k);
      if (el && el.checked) { list.push(extra[k]); }
    });
    list.push("Is the permit in your name, and are you EPA lead-safe certified if the house was built before 1978?");
    out.innerHTML = "";
    var h = document.createElement("h3"); h.textContent = "Ask every bidder:"; out.appendChild(h);
    var ol = document.createElement("ol"); ol.className = "checks";
    list.forEach(function (q) { var li = document.createElement("li"); li.textContent = q; ol.appendChild(li); });
    out.appendChild(ol);
    var p = document.createElement("p"); p.className = "small"; p.textContent = "Tip: print this page or take a screenshot before your first estimate."; out.appendChild(p);
    h.setAttribute("tabindex", "-1"); h.focus();
  });
})();
