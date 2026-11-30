"use strict";

// Embedded from GG26-governor.csv so this three-file site also works offline.
const jurisdictions = [
  {
    "jurisdiction": "Allegany",
    "moore": 7139,
    "cox": 13859,
    "ellis": 364,
    "white": 499,
    "others": 22,
    "total": 21883
  },
  {
    "jurisdiction": "Anne Arundel",
    "moore": 132005,
    "cox": 90520,
    "ellis": 5106,
    "white": 4425,
    "others": 932,
    "total": 232988
  },
  {
    "jurisdiction": "Baltimore City",
    "moore": 144773,
    "cox": 15363,
    "ellis": 5699,
    "white": 5207,
    "others": 428,
    "total": 171470
  },
  {
    "jurisdiction": "Baltimore County",
    "moore": 187096,
    "cox": 102461,
    "ellis": 7133,
    "white": 6898,
    "others": 993,
    "total": 304581
  },
  {
    "jurisdiction": "Calvert",
    "moore": 17408,
    "cox": 20722,
    "ellis": 849,
    "white": 778,
    "others": 96,
    "total": 39853
  },
  {
    "jurisdiction": "Caroline",
    "moore": 3427,
    "cox": 7882,
    "ellis": 207,
    "white": 255,
    "others": 25,
    "total": 11796
  },
  {
    "jurisdiction": "Carroll",
    "moore": 26386,
    "cox": 44749,
    "ellis": 1648,
    "white": 1331,
    "others": 241,
    "total": 74355
  },
  {
    "jurisdiction": "Cecil",
    "moore": 12706,
    "cox": 21441,
    "ellis": 643,
    "white": 780,
    "others": 51,
    "total": 35621
  },
  {
    "jurisdiction": "Charles",
    "moore": 50882,
    "cox": 16324,
    "ellis": 1319,
    "white": 1559,
    "others": 131,
    "total": 70215
  },
  {
    "jurisdiction": "Dorchester",
    "moore": 5139,
    "cox": 7369,
    "ellis": 183,
    "white": 353,
    "others": 15,
    "total": 13059
  },
  {
    "jurisdiction": "Frederick",
    "moore": 67111,
    "cox": 44816,
    "ellis": 2513,
    "white": 1867,
    "others": 221,
    "total": 116528
  },
  {
    "jurisdiction": "Garrett",
    "moore": 2539,
    "cox": 8044,
    "ellis": 119,
    "white": 218,
    "others": 12,
    "total": 10932
  },
  {
    "jurisdiction": "Harford",
    "moore": 46994,
    "cox": 59315,
    "ellis": 2372,
    "white": 2241,
    "others": 290,
    "total": 111212
  },
  {
    "jurisdiction": "Howard",
    "moore": 99539,
    "cox": 33909,
    "ellis": 3804,
    "white": 2286,
    "others": 422,
    "total": 139960
  },
  {
    "jurisdiction": "Kent",
    "moore": 4158,
    "cox": 4403,
    "ellis": 159,
    "white": 150,
    "others": 13,
    "total": 8883
  },
  {
    "jurisdiction": "Montgomery",
    "moore": 311044,
    "cox": 62211,
    "ellis": 7043,
    "white": 5245,
    "others": 911,
    "total": 386454
  },
  {
    "jurisdiction": "Prince George's",
    "moore": 275478,
    "cox": 20648,
    "ellis": 5877,
    "white": 5539,
    "others": 834,
    "total": 308376
  },
  {
    "jurisdiction": "Queen Anne's",
    "moore": 8503,
    "cox": 15291,
    "ellis": 481,
    "white": 407,
    "others": 59,
    "total": 24741
  },
  {
    "jurisdiction": "Saint Mary's",
    "moore": 17412,
    "cox": 22923,
    "ellis": 910,
    "white": 1075,
    "others": 68,
    "total": 42388
  },
  {
    "jurisdiction": "Somerset",
    "moore": 2979,
    "cox": 4351,
    "ellis": 87,
    "white": 178,
    "others": 6,
    "total": 7601
  },
  {
    "jurisdiction": "Talbot",
    "moore": 8908,
    "cox": 9106,
    "ellis": 266,
    "white": 238,
    "others": 49,
    "total": 18567
  },
  {
    "jurisdiction": "Washington",
    "moore": 20779,
    "cox": 27383,
    "ellis": 1010,
    "white": 1019,
    "others": 76,
    "total": 50267
  },
  {
    "jurisdiction": "Wicomico",
    "moore": 16286,
    "cox": 16400,
    "ellis": 642,
    "white": 848,
    "others": 54,
    "total": 34230
  },
  {
    "jurisdiction": "Worcester",
    "moore": 9190,
    "cox": 14566,
    "ellis": 392,
    "white": 467,
    "others": 30,
    "total": 24645
  }
];

const candidates = [
  { key: "moore", name: "Moore", party: "Democratic", color: "#2871a4" },
  { key: "cox", name: "Cox", party: "Republican", color: "#b94646" },
  { key: "ellis", name: "Ellis", party: "Green", color: "#aa781c" },
  { key: "white", name: "White", party: "Working Peoples", color: "#457761" },
  { key: "others", name: "Others", color: "#78828d" }
];
const numberFormat = new Intl.NumberFormat("en-US");
const percentFormat = new Intl.NumberFormat("en-US", {
  style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2
});

function share(votes, total) {
  return total > 0 ? votes / total : 0;
}

// Include Others in every denominator; never average county percentages.
const statewide = jurisdictions.reduce((totals, county) => {
  for (const key of ["total", ...candidates.map(candidate => candidate.key)]) {
    totals[key] = (totals[key] || 0) + county[key];
  }
  return totals;
}, {});

function createRows(result, includeVotes, winnerKeys = new Set()) {
  const fragment = document.createDocumentFragment();
  for (const candidate of candidates) {
    const fraction = share(result[candidate.key], result.total);
    const row = document.createElement("tr");
    row.style.setProperty("--candidate-color", candidate.color);
    if (winnerKeys.has(candidate.key)) row.className = "winner";
    const name = document.createElement("th");
    name.scope = "row";
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.setAttribute("aria-hidden", "true");
    const candidateName = document.createElement("span");
    candidateName.className = "candidate-name";
    candidateName.textContent = candidate.name;
    name.append(dot, candidateName);
    if (candidate.party) {
      const party = document.createElement("span");
      party.className = "party-label";
      party.textContent = candidate.party;
      name.append(party);
    }
    if (winnerKeys.has(candidate.key)) {
      const badge = document.createElement("span");
      badge.className = "winner-badge";
      badge.textContent = winnerKeys.size > 1 ? "Tied" : "Winner";
      name.append(badge);
    }
    row.append(name);
    if (includeVotes) {
      const votes = document.createElement("td");
      votes.className = "number";
      votes.textContent = numberFormat.format(result[candidate.key]);
      row.append(votes);
    }
    const percentage = document.createElement("td");
    percentage.className = "number share";
    percentage.textContent = percentFormat.format(fraction);
    const barCell = document.createElement("td");
    barCell.className = "bar-column";
    barCell.setAttribute("aria-hidden", "true");
    const track = document.createElement("span");
    track.className = "track";
    const fill = document.createElement("span");
    fill.className = "fill";
    fill.style.setProperty("--share", `${fraction * 100}%`);
    track.append(fill);
    barCell.append(track);
    row.append(percentage, barCell);
    fragment.append(row);
  }
  return fragment;
}

const countySelect = document.getElementById("county-select");
const countyResults = document.getElementById("county-results");
for (const county of jurisdictions) {
  const option = document.createElement("option");
  option.value = county.jurisdiction;
  option.textContent = county.jurisdiction;
  countySelect.append(option);
}

function renderCounty() {
  const county = jurisdictions.find(item => item.jurisdiction === countySelect.value);
  if (!county) return;
  const contenders = candidates.filter(candidate => candidate.key !== "others");
  const winningVotes = Math.max(...contenders.map(candidate => county[candidate.key]));
  const winners = contenders.filter(candidate => county[candidate.key] === winningVotes);
  const winnerKeys = new Set(winners.map(candidate => candidate.key));
  const heading = document.createElement("div");
  heading.className = "county-heading";
  const headingCopy = document.createElement("div");
  headingCopy.className = "county-heading-copy";
  const title = document.createElement("h3");
  title.textContent = county.jurisdiction;
  const winner = document.createElement("p");
  winner.className = "county-winner";
  const winnerLabel = winners.length > 1 ? "Tie:" : "Winner:";
  winner.append(document.createTextNode(`${winnerLabel} `));
  winners.forEach((candidate, index) => {
    if (index > 0) winner.append(document.createTextNode(" / "));
    const winnerName = document.createElement("strong");
    winnerName.textContent = candidate.name;
    winner.append(winnerName, document.createTextNode(` (${candidate.party})`));
  });
  headingCopy.append(title, winner);
  const total = document.createElement("p");
  total.textContent = `${numberFormat.format(county.total)} total votes`;
  heading.append(headingCopy, total);
  const table = document.createElement("table");
  const caption = document.createElement("caption");
  caption.className = "sr-only";
  caption.textContent = `${county.jurisdiction} candidate percentages`;
  const header = document.createElement("thead");
  header.innerHTML = '<tr><th scope="col">Candidate</th><th scope="col" class="number">Share</th><th scope="col" class="bar-column"><span class="sr-only">Share of votes</span></th></tr>';
  const body = document.createElement("tbody");
  body.append(createRows(county, false, winnerKeys));
  table.append(caption, header, body);
  countyResults.replaceChildren(heading, table);
}

document.getElementById("statewide-total").textContent = numberFormat.format(statewide.total);
document.getElementById("statewide-results").append(createRows(statewide, true));
countySelect.addEventListener("change", renderCounty);
renderCounty();
