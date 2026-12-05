    
/* NAPPY SPACE 
   64 Little Messages
   Original reflections inspired by the 64 I Ching hexagrams.
   Not fortune-telling.
*/

const rooms = {
  misty: {
    number: "ROOM 01",
    name: "Misty",
    theme: "Quietness & Acceptance",
    description: "A quiet corner to pause, breathe and simply be.",
    character: "Misty's little world",
    background: "#e8dfd0"
  },
  mochi: {
    number: "ROOM 02",
    name: "Mochi",
    theme: "Love & Connection",
    description: "A little reminder that connection can be found in simple moments.",
    character: "Mochi's little world",
    background: "#efe3d1"
  },
  susu: {
    number: "ROOM 03",
    name: "Susu",
    theme: "Hope & New Beginnings",
    description: "Every new day carries the possibility of something gentle.",
    character: "Susu's little world",
    background: "#e7e4d3"
  },
  pudding: {
    number: "ROOM 04",
    name: "Pudding",
    theme: "Letting Go & Rest",
    description: "You are allowed to slow down. Rest is part of the journey.",
    character: "Pudding's little world",
    background: "#e4ded3"
  },
  coke: {
    number: "ROOM 05",
    name: "Cream",
    theme: "Journeys & Possibilities",
    description: "There is always another little corner of the world to explore.",
    character: "Cream's little world",
    background: "#dce3e3"
  }
};


/* Room switching */

const roomNavigation = document.querySelector(".room-navigation");
const roomTabs = document.querySelectorAll(".room-tab");
const character = document.getElementById("character");
const scene = document.getElementById("room-scene");

roomNavigation?.addEventListener("click", (event) => {
  const tab = event.target.closest(".room-tab");
  if (!tab) return;

  const room = rooms[tab.dataset.room];
  if (!room) return;

  roomTabs.forEach((item) => item.classList.remove("active"));
  tab.classList.add("active");

  document.querySelector(".room-label").textContent = room.number;
  document.getElementById("room-name").textContent = room.name;
  document.getElementById("room-theme").textContent = room.theme;
  document.getElementById("room-description").textContent = room.description;

  const isMisty = tab.dataset.room === "misty";
  const isMochi = tab.dataset.room === "mochi";
  const isSusu = tab.dataset.room === "susu";
  const isPudding = tab.dataset.room === "pudding";
  const isCream = tab.dataset.room === "coke";

  // Remove decorations from the previous room
  scene.querySelector(".mochi-room-decor")?.remove();
  scene.querySelector(".susu-room-decor")?.remove();
  scene.querySelector(".pudding-room-decor")?.remove();
  scene.querySelector(".cream-room-decor")?.remove();

  // Show Misty's decorations only in Misty's room
  scene.querySelectorAll(
    ".misty-window, .misty-bamboo, .misty-incense"
  ).forEach((item) => {
    item.style.display = isMisty ? "" : "none";
  });

  scene.style.background = isMisty ? "" : room.background;

  scene.classList.toggle("room-mochi", isMochi);
  scene.classList.toggle("room-susu", isSusu);
  scene.classList.toggle("room-pudding", isPudding);
  scene.classList.toggle("room-cream", isCream);

if (isMisty) {
    character.innerHTML = `
      <div class="misty-cat">
        <div class="misty-tail"></div>
        <div class="misty-body"></div>
        <div class="misty-ear misty-ear-left"></div>
        <div class="misty-ear misty-ear-right"></div>
        <div class="misty-head"></div>
      </div>

      <      <div class="toy-horus">
        <div class="toy-horus-ankh"></div>
        <div class="toy-horus-nemes toy-horus-nemes-l"></div>
        <div class="toy-horus-nemes toy-horus-nemes-r"></div>
        <div class="toy-horus-head">
          <span class="toy-horus-eye toy-horus-eye-l"></span>
          <span class="toy-horus-eye toy-horus-eye-r"></span>
          <span class="toy-horus-beak"></span>
        </div>
        <div class="toy-horus-cap"></div>
        <div class="toy-horus-collar"></div>
        <div class="toy-horus-body"></div>
        <div class="toy-horus-feet"></div>
      </div>
    `;

} else if (isMochi) {
    character.innerHTML = `
      <div class="mochi-cat">
        <div class="mochi-tail"></div>
        <div class="mochi-body"></div>
        <div class="mochi-ear mochi-ear-left"></div>
        <div class="mochi-ear mochi-ear-right"></div>
        <div class="mochi-head">
          <span class="mochi-eye mochi-eye-left"></span>
          <span class="mochi-eye mochi-eye-right"></span>
          <span class="mochi-nose"></span>
        </div>
      </div>

            <div class="toy-mochi">
        <div class="toy-mochi-heart"></div>
        <div class="toy-mochi-stem"></div>
        <div class="toy-mochi-head">
          <span class="toy-mochi-eye toy-mochi-eye-l"></span>
          <span class="toy-mochi-eye toy-mochi-eye-r"></span>
          <span class="toy-mochi-cheek toy-mochi-cheek-l"></span>
          <span class="toy-mochi-cheek toy-mochi-cheek-r"></span>
        </div>
        <div class="toy-mochi-body"></div>
        <div class="toy-mochi-feet"></div>
      </div>
    `;


    scene.insertAdjacentHTML("beforeend", `
      <div class="mochi-room-decor">
        <div class="mochi-wind-chime">
          <div class="wind-chime-string"></div>
          <div class="wind-chime-bell"></div>
          <div class="wind-chime-paper"></div>
        </div>

        <div class="mochi-milk-carton">
          <div class="milk-top"></div>
          <span class="milk-label">MILK</span>
        </div>

        <div class="mochi-cat-mug">
          <div class="mug-ear mug-ear-left"></div>
          <div class="mug-ear mug-ear-right"></div>
          <div class="mug-handle"></div>
          <div class="mug-face">
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    `);

  } else if (isSusu) {
    character.innerHTML = `
      <div class="susu-cat">
        <div class="susu-tail"></div>
        <div class="susu-body"></div>
        <div class="susu-ear susu-ear-left"></div>
        <div class="susu-ear susu-ear-right"></div>
        <div class="susu-head">
          <span class="susu-mark"></span>
          <span class="susu-eye susu-eye-left"></span>
          <span class="susu-eye susu-eye-right"></span>
          <span class="susu-nose"></span>
        </div>
      </div>
    `;

    scene.insertAdjacentHTML("beforeend", `
      <div class="susu-room-decor">
        <div class="susu-wood-shelf"></div>

        <div class="susu-kettle">
          <div class="susu-kettle-handle"></div>
          <div class="susu-kettle-spout"></div>
          <div class="susu-kettle-lid"></div>
          <div class="susu-kettle-body"></div>
          <div class="susu-kettle-base"></div>
          <div class="susu-steam steam-one"></div>
          <div class="susu-steam steam-two"></div>
          <div class="susu-steam steam-three"></div>
        </div>

        <div class="susu-tea-jar jar-one">
          <div class="susu-jar-lid"></div>
          <div class="susu-tea-leaves"></div>
        </div>

        <div class="susu-tea-jar jar-two">
          <div class="susu-jar-lid"></div>
          <div class="susu-tea-leaves"></div>
        </div>

                <div class="toy-sprout">
          <div class="toy-sprout-leaf toy-sprout-leaf-l"></div>
          <div class="toy-sprout-leaf toy-sprout-leaf-r"></div>
          <div class="toy-sprout-stem"></div>
          <div class="toy-sprout-head">
            <span class="toy-sprout-eye toy-sprout-eye-l"></span>
            <span class="toy-sprout-eye toy-sprout-eye-r"></span>
            <span class="toy-sprout-cheek toy-sprout-cheek-l"></span>
            <span class="toy-sprout-cheek toy-sprout-cheek-r"></span>
          </div>
          <div class="toy-sprout-body"></div>
          <div class="toy-sprout-feet"></div>
        </div>
    `);

  } else if (isPudding) {
    character.innerHTML = `
      <div class="pudding-cat">
        <div class="pudding-tail"></div>
        <div class="pudding-body"></div>
        <div class="pudding-ear pudding-ear-left"></div>
        <div class="pudding-ear pudding-ear-right"></div>
        <div class="pudding-head">
          <span class="pudding-eye pudding-eye-left"></span>
          <span class="pudding-eye pudding-eye-right"></span>
          <span class="pudding-nose"></span>
          <span class="pudding-drool"></span>
        </div>
        <div class="pudding-nap-bubble"></div>
      </div>
    `;

    scene.insertAdjacentHTML("beforeend", `
      <div class="pudding-room-decor">
        <div class="pudding-window">
          <div class="pudding-window-sky"></div>
          <div class="pudding-window-view">
            <div class="pudding-distant-building"></div>
            <div class="pudding-street"></div>
          </div>
          <div class="pudding-window-cross"></div>
        </div>

        <div class="pudding-humidifier">
          <div class="pudding-mist mist-one"></div>
          <div class="pudding-mist mist-two"></div>
          <div class="pudding-mist mist-three"></div>
          <div class="pudding-humidifier-body"></div>
          <div class="pudding-humidifier-light"></div>
        </div>

                <div class="toy-cyclops">
          <div class="toy-cyclops-antenna"></div>
          <div class="toy-cyclops-head">
            <div class="toy-cyclops-eye"><span class="toy-cyclops-pupil"></span></div>
          </div>
          <div class="toy-cyclops-arm toy-cyclops-arm-l"></div>
          <div class="toy-cyclops-arm toy-cyclops-arm-r"></div>
          <div class="toy-cyclops-body"></div>
          <div class="toy-cyclops-feet"></div>
        </div>
    `);

    } else if (isCream) {
    character.innerHTML = `
      <div class="cream-cat">
        <div class="cream-tail"></div>
        <div class="cream-body"></div>
        <div class="cream-ear cream-ear-left"></div>
        <div class="cream-ear cream-ear-right"></div>
        <div class="cream-head">
          <span class="cream-eye cream-eye-left"></span>
          <span class="cream-eye cream-eye-right"></span>
          <span class="cream-nose"></span>
        </div>
      </div>
    `;

    scene.insertAdjacentHTML("beforeend", `
      <div class="cream-room-decor">

        <div class="cream-fried-chicken-bag">
          <div class="cream-bag-top"></div>
          <div class="cream-drumstick">
            <div class="drumstick-bone"></div>
          </div>
        </div>

        <div class="cream-tv">
          <div class="cream-tv-screen">
            <div class="cream-aquarium">
              <div class="aquarium-plant plant-one"></div>
              <div class="aquarium-plant plant-two"></div>
              <div class="aquarium-fish fish-one"></div>
              <div class="aquarium-fish fish-two"></div>
            </div>
            <span class="cream-tv-title">魚樂無窮</span>
          </div>
          <div class="cream-tv-stand"></div>
          <div class="cream-tv-light"></div>
        </div>

                <div class="toy-dish">
          <div class="toy-dish-bowl">
            <span class="toy-dish-horn"></span>
            <span class="toy-dish-dot"></span>
          </div>
          <div class="toy-dish-head">
            <div class="toy-dish-visor">
              <span class="toy-dish-eye"></span>
              <span class="toy-dish-eye"></span>
            </div>
          </div>
          <div class="toy-dish-body"><span class="toy-dish-led"></span></div>
          <div class="toy-dish-feet"></div>
        </div>
    `);

  } else {
    character.innerHTML = "";
  }
});


// Each entry:
// [number, Chinese name, English hexagram name, English message, Chinese message]


const marbleColours = [
  "#B98789", "#C68F83", "#B87965", "#C6A080",
  "#B9A78E", "#9D8D7D", "#B7A16D", "#91A08B",
  "#858E78", "#829B98", "#729493", "#879DAF",
  "#778A9C", "#A29AAF", "#AA8E9F", "#96999A"
];

function getMarbleColour(number) {
  const index = Math.floor((Number(number) - 1) / 4);
  return marbleColours[index] || "#B9A78E";
}


const reflections = [
  ["01", "乾為天", "The Creative",
    "A little courage can open a new sky.",
    "心裏有方向，就先踏出第一步。你不必等一切準備妥當，才開始前行。"],

  ["02", "坤為地", "The Receptive",
    "There is quiet strength in allowing things to grow.",
    "不必事事爭先。懂得包容與等待，本身就是一種力量。"],

  ["03", "水雷屯", "Difficulty at the Beginning",
    "Every beginning deserves your patience.",
    "起步時的混亂，不代表走錯了路。先站穩腳步，再一步一步向前。"],

  ["04", "山水蒙", "Youthful Folly",
    "It is okay not to know everything yet.",
    "不懂，並不可恥。保持好奇、願意學習，就是明白的開始。"],

  ["05", "水天需", "Waiting",
    "Waiting is not the same as giving up.",
    "有些事需要時間醞釀。照顧好自己，等待屬於你的時機。"],

  ["06", "天水訟", "Conflict",
    "Not every disagreement needs to be won.",
    "放下爭辯，不一定是認輸，而是明白甚麼更值得守護。"],

  ["07", "地水師", "The Army",
    "True strength knows when to stand together.",
    "面對困難，不必獨自硬撐。清晰的方向和適當的支持，都能帶來力量。"],

  ["08", "水地比", "Holding Together",
    "We are not meant to walk every road alone.",
    "信任需要真誠與時間。珍惜願意同行的人，也慢慢選擇值得託付的關係。"],

  ["09", "風天小畜", "Small Taming",
    "Small steps gather quiet strength.",
    "暫時未能大步前進，也可以先把眼前的小事做好。一點一滴，力量會慢慢累積。"],

  ["10", "天澤履", "Treading",
    "Move gently, but know where you stand.",
    "處境複雜時，謹慎一點無妨。對人保持尊重，也記得守住自己的界線。"],

  ["11", "地天泰", "Peace",
    "May you find room to breathe and grow.",
    "當一切漸漸和順，就好好享受這份安穩，也讓自己自在地成長。"],

  ["12", "天地否", "Standstill",
    "A closed door is not your whole journey.",
    "事情暫時停滯，不必勉強自己衝破所有阻礙。守住初心，等待局面轉變。"],

  ["13", "天火同人", "Fellowship",
    "Different paths can still share a little light.",
    "即使各有不同，也可以互相理解。真誠的連結，不需要大家都一樣。"],

  ["14", "火天大有", "Great Possession",
    "Remember what you already hold within you.",
    "你擁有的不只是成果，還有經歷、能力和身邊的人。懂得善用，也懂得感恩。"],

  ["15", "地山謙", "Modesty",
    "Quiet confidence does not need to be loud.",
    "謙遜不是看輕自己，而是清楚自己的能力，同時尊重別人。"],

  ["16", "雷地豫", "Enthusiasm",
    "Let yourself welcome a little joy.",
    "當期待重新燃起，容許自己感受喜悅，同時保持清醒與準備。"],

  ["17", "澤雷隨", "Following",
    "Be open to change, but stay true to yourself.",
    "順應環境，不等於失去自己。多聽別人的想法，也記得自己真正重視甚麼。"],

  ["18", "山風蠱", "Work on What Has Been Spoiled",
    "Understanding begins when we are willing to look closer.",
    "有些問題要被看見，才能慢慢處理。願意調整，不代表過去的你不夠好。"],

  ["19", "地澤臨", "Approach",
    "Make room for what is coming closer.",
    "當新的機會或關係靠近，保持開放，並以耐心和責任去迎接。"],

  ["20", "風地觀", "Contemplation",
    "A little distance can bring a clearer view.",
    "不急於下判斷。退後一步觀察，也許會看見之前忽略的事。"],

  ["21", "火雷噬嗑", "Biting Through",
    "Some things need to be faced, not avoided.",
    "面對阻礙，需要清晰和果斷。找出問題所在，才能真正處理它。"],

  ["22", "山火賁", "Grace",
    "Beauty can be found in the simplest things.",
    "不必刻意追求完美。簡單、真誠、恰到好處，已經很美。"],

  ["23", "山地剝", "Splitting Apart",
    "When things fall away, hold on to what truly matters.",
    "有些東西正在離開，不必勉強挽留。先守住你最重要的部分，其餘的，慢慢來。"],

  ["24", "地雷復", "Return",
    "Every return can be a quiet new beginning.",
    "即使曾經迷失，也能重新找回方向。不必責怪自己，願意重新開始，已經很不容易。"],

  ["25", "天雷無妄", "Innocence",
    "Let sincerity guide your next step.",
    "保持真誠，不必事事算計。做好自己能做的，也接受無法掌控的部分。"],

  ["26", "山天大畜", "Great Taming",
    "Strength grows when we learn to hold it wisely.",
    "真正的力量來自累積與節制。把時間用來學習和沉澱，讓自己準備得更好。"],

  ["27", "山雷頤", "Nourishment",
    "Be mindful of what you feed your heart and mind.",
    "留意自己每天吸收的事物、說出的話，以及如何照顧身心。你也值得被好好滋養。"],

  ["28", "澤風大過", "Great Exceeding",
    "When the weight feels heavy, seek a better balance.",
    "當責任超出所能承受，不必只是硬撐。適時尋求支持，重新調整步伐。"],

  ["29", "坎為水", "The Abysmal",
    "Even through uncertainty, take one careful step.",
    "困難可能接連而來，但你不必一次解決所有事。保持警覺，一步一步走過眼前的路。"],

  ["30", "離為火", "The Clinging",
    "Let your inner light guide you through.",
    "即使前路有些迷茫，也別忘了心中珍惜的光。看清自己，就能找到方向。"],

  ["31", "澤山咸", "Influence",
    "A genuine connection begins with an open heart.",
    "真正的感應來自真誠與互相尊重。用心感受，也讓彼此保有自己的空間。"],

  ["32", "雷風恆", "Duration",
    "What matters deserves steady care.",
    "長久的關係和目標，需要持續的心意。不必急着看見成果，穩穩地走下去。"],

  ["33", "天山遯", "Retreat",
    "Stepping back can be an act of wisdom.",
    "暫時退後，是為了保留力量、看清局勢。離開不適合的位置，也是一種選擇。"],

  ["34", "雷天大壯", "Great Power",
    "Use your strength with care and purpose.",
    "有力量，不代表要處處強硬。懂得節制和尊重，力量才真正發揮。"],

  ["35", "火地晉", "Progress",
    "Let yourself see how far you have come.",
    "進步未必天天看得見。回頭看看走過的路，你可能已比想像中走得更遠。"],

  ["36", "地火明夷", "Darkening of the Light",
    "Protect your light when the world feels difficult.",
    "當環境不容你盡情發光，先好好保護自己。光芒暫時收起，並沒有消失。"],

  ["37", "風火家人", "The Family",
    "Care begins with the little things we do.",
    "關係需要日常的關心、責任與尊重。溫暖往往藏在平凡的小事裏。"],

  ["38", "火澤睽", "Opposition",
    "Difference does not always mean disconnection.",
    "意見不同，不一定代表無法理解。即使不能完全一致，也可以尊重彼此的立場。"],

  ["39", "水山蹇", "Obstruction",
    "When the road is blocked, look for another way.",
    "前路受阻時，不必一味硬闖。停下來看看四周，尋找合適的幫助或方向。"],

  ["40", "雷水解", "Deliverance",
    "Give yourself permission to put something down.",
    "當困難開始鬆動，讓自己慢慢放下壓力。已經可以放下的重擔，不必再背着。"],

  ["41", "山澤損", "Decrease",
    "Letting go of a little can make room for more.",
    "減少不必要的負擔，才看得清真正重要的事。放下，不等於失去一切。"],

  ["42", "風雷益", "Increase",
    "A little kindness can widen the circle of good.",
    "當你有餘力，不妨把善意分享出去。小小的付出，也可能帶來長遠的影響。"],

  ["43", "澤天夬", "Breakthrough",
    "Find the courage to face what needs to change.",
    "有些事不能一直迴避。清楚說出自己的立場，勇敢面對需要改變的地方。"],

  ["44", "天風姤", "Coming to Meet",
    "Stay aware of what enters your life.",
    "新的人事物可能突然出現。保持開放，也要懂得分辨甚麼適合自己。"],

  ["45", "澤地萃", "Gathering Together",
    "There is strength in finding your people.",
    "找到可以互相支持的人，是一份珍貴的力量。真誠的同行，讓人不再孤單。"],

  ["46", "地風升", "Pushing Upward",
    "Growth often happens one small step at a time.",
    "成長未必轟轟烈烈。方向清晰、願意持續，小小的進步也值得被看見。"],

  ["47", "澤水困", "Oppression",
    "Even in hard times, your worth remains.",
    "當生活令人感到受困，也不要因此否定自己的價值。先照顧好自己，再慢慢尋找出路。"],

  ["48", "水風井", "The Well",
    "Return to the sources that truly nourish you.",
    "真正有價值的事物，需要持續照料。重新找回那些滋養你的根源。"],

  ["49", "澤火革", "Revolution",
    "Change begins when the old no longer serves.",
    "當舊方法不再合適，改變值得認真考慮。看清時機，再勇敢調整。"],

  ["50", "火風鼎", "The Cauldron",
    "Let your experiences become something meaningful.",
    "過去的經歷可以轉化成智慧。好好整理所學，讓自己慢慢成為更成熟的人。"],

  ["51", "震為雷", "The Arousing",
    "A sudden change can help us find our ground.",
    "面對突如其來的事，先讓自己安定下來。即使受到驚動，也能重新站穩。"],

  ["52", "艮為山", "Keeping Still",
    "Stillness can be its own kind of progress.",
    "不必每一刻都向前衝。安靜下來，知道何時停止，也是一種智慧。"],

  ["53", "風山漸", "Development",
    "Meaningful growth takes the time it takes.",
    "穩固的成長需要時間。不必和別人比較，按自己的步伐前進。"],

  ["54", "雷澤歸妹", "The Marrying Maiden",
    "Make choices that leave room for your own needs.",
    "面對關係和選擇，不要只為迎合別人而忽略自己。看清自己的位置與需要。"],

  ["55", "雷火豐", "Abundance",
    "Be present with the richness of this moment.",
    "豐盛的時刻值得珍惜，也要明白一切都會變化。用心感受當下，讓美好留在心裏。"],

  ["56", "火山旅", "The Wanderer",
    "Even far from home, you can carry yourself with you.",
    "人生有時像一段旅程，未必時刻有歸屬感。記得自己的初心，珍惜沿途遇見的人和事。"],

  ["57", "巽為風", "The Gentle",
    "Gentle persistence can reach where force cannot.",
    "不一定要用強硬的方式改變事情。溫和而持續的力量，有時更能走得深遠。"],

  ["58", "兌為澤", "The Joyous",
    "Let honest joy find its way back to you.",
    "真正的喜悅來自真誠交流和內心自在。容許自己分享快樂，也接受別人的善意。"],

  ["59", "風水渙", "Dispersion",
    "What is scattered needs understanding, not blame.",
    "當事情變得分散或混亂，先不要急着責怪自己。重新整理心緒，找回仍然連得上的部分。"],

  ["60", "水澤節", "Limitation",
    "Healthy boundaries make room for a better balance.",
    "適當的界線不是限制自由，而是保護你的時間、心力和重要的事物。"],

  ["61", "風澤中孚", "Inner Truth",
    "Let trust begin with honesty.",
    "真誠是信任的起點。對別人坦誠，也誠實面對自己的感受。"],

  ["62", "雷山小過", "Small Exceeding",
    "Small matters deserve care; big steps can wait.",
    "環境不適合冒進時，先做好眼前的小事。謹慎不是膽怯，而是懂得衡量時機。"],

  ["63", "水火既濟", "After Completion",
    "Completion is a moment to care for what comes next.",
    "完成一件事值得欣慰，也要留心之後的維持與變化。珍惜成果，繼續用心照料。"],

  ["64", "火水未濟", "Before Completion",
    "Your story is still unfolding. Keep going gently.",
    "未完成，不代表失敗。前面的路仍在延伸，給自己多一點耐心，繼續走下去。"]
];



/* Garapon reflection draw */

const drawButton = document.getElementById("draw-button");
const result = document.getElementById("result");

function showReflection(item) {
  if (!result) return;

  const [
    number,
    chineseName,
    englishName,
    englishMessage,
    chineseMessage
  ] = item;

  const marbleColour = getMarbleColour(number);

  result.innerHTML = `
    <div class="reflection-layout">
      <div class="marble-display">
        <div class="glass-marble" style="--marble-colour: ${marbleColour}">
          <span>${number}</span>
        </div>
        <small>MARBLE ${number}</small>
      </div>

      <div class="reflection-message">
        <h3>${chineseName}</h3>
        <p class="hexagram-english">${englishName}</p>
        <p class="message-english"><strong>${englishMessage}</strong></p>
        <p class="message-chinese">${chineseMessage}</p>
      </div>
    </div>
  `;
}

function drawReflection() {
  const item = reflections[
    Math.floor(Math.random() * reflections.length)
  ];

  showReflection(item);
}

/* Keep the original draw button working */

if (drawButton) {
  drawButton.addEventListener("click", drawReflection);
}

/* Garapon handle and matching marble drop */

const garaponHandle = document.getElementById("garapon-handle");
const garaponMachine = document.querySelector(".garapon-machine");

if (garaponHandle) {
  garaponHandle.addEventListener("click", () => {

    if (garaponHandle.classList.contains("is-turning")) {
      return;
    }

    // Select one reflection
    const item = reflections[
      Math.floor(Math.random() * reflections.length)
    ];

    const marbleColour = getMarbleColour(item[0]);

    // Start the machine
    garaponHandle.classList.add("is-turning");
    garaponMachine?.classList.add("is-mixing");
playMarbleDropSound(0.85);
    // Wait for the handle rotation
    setTimeout(() => {

      garaponHandle.classList.remove("is-turning");
      garaponMachine?.classList.remove("is-mixing");

      if (!garaponMachine) {
        showReflection(item);
        return;
      }

      // Create the matching glass marble
      const fallingMarble = document.createElement("span");
      fallingMarble.className = "dropped-marble";

      fallingMarble.style.setProperty(
        "--marble-colour",
        marbleColour
      );

      garaponMachine.appendChild(fallingMarble);

      // Show the selected reflection
      setTimeout(() => {
        fallingMarble.remove();
        showReflection(item);
      }, 1000);

    }, 850);

  });
}

/* Nappy Space - Room Sounds */

const soundToggle = document.getElementById("sound-toggle");

const roomSoundFiles = {
  misty: "sfxmint-instrument-singing-bowl-37.wav",
  mochi: "wind-chimes-hanging-chimes-dreamcatcher-2-sfxjar.mp3",
  susu: "sfxmint-underwater-ambience-01.mp3",
  pudding: "sfxmint-cat-purr-07.mp3",
  coke: "sfxmint-underwater-ambience-01.mp3"
};

let soundEnabled = false;
let roomAudio = null;
let activeSoundFile = "";

function playRoomSound(roomKey) {
  if (!soundEnabled) return;

  const soundFile = roomSoundFiles[roomKey];
  if (!soundFile) return;

  if (activeSoundFile === soundFile && roomAudio) {
    roomAudio.play().catch(() => {});
    return;
  }

  if (roomAudio) {
    roomAudio.pause();
  }

  roomAudio = new Audio(soundFile);
  roomAudio.volume = 0.25;
  roomAudio.loop = true;
  activeSoundFile = soundFile;

  roomAudio.play().catch(() => {
    soundEnabled = false;
    soundToggle.textContent = "Sound Off";
    soundToggle.classList.remove("is-on");
    soundToggle.setAttribute("aria-pressed", "false");
  });
}

if (soundToggle) {
  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;

    soundToggle.textContent = soundEnabled ? "Sound On" : "Sound Off";
    soundToggle.classList.toggle("is-on", soundEnabled);
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));

    if (soundEnabled) {
      const activeRoom = document.querySelector(".room-tab.active");
      playRoomSound(activeRoom?.dataset.room || "misty");
    } else if (roomAudio) {
      roomAudio.pause();
    }
  });
}

/* Change sound when switching rooms */
roomNavigation?.addEventListener("click", () => {
  const activeRoom = document.querySelector(".room-tab.active");

  if (activeRoom && soundEnabled) {
    playRoomSound(activeRoom.dataset.room);
  }
});
 
/* Nappy Space - Storybook Navigation */

const storyBookmarks = document.querySelectorAll(".story-bookmark");
const residentStories = document.querySelectorAll(".resident-story[data-story-page]");

storyBookmarks.forEach((bookmark) => {
  bookmark.addEventListener("click", () => {
    const selectedStory = bookmark.dataset.story;

    storyBookmarks.forEach((item) => {
      item.classList.toggle("active", item === bookmark);
    });

    residentStories.forEach((story) => {
      const isSelected = story.dataset.storyPage === selectedStory;
      story.hidden = !isSelected;
      story.classList.toggle("active", isSelected);
    });
  });
});
  
document.querySelectorAll("[data-curious-story]").forEach((button) => {
  button.addEventListener("click", () => {
    const storyId = button.dataset.curiousStory;
    const selectedStory = document.getElementById(
      `curious-story-${storyId}`
    );

    const isOpen = !selectedStory.hidden;

    document.querySelectorAll(".curious-story").forEach((story) => {
      story.hidden = true;
    });

    document.querySelectorAll("[data-curious-story]").forEach((item) => {
      item.setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      selectedStory.hidden = false;
      button.setAttribute("aria-expanded", "true");
    }
  });
});


/* Nappy Space - Gentle Glass Marble Sound */

function playMarbleDropSound(delay = 0.85) {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  const audioContext = new AudioContextClass();
  const startAt = audioContext.currentTime + delay;

  const notes = [1760, 1320];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    const noteStart = startAt + index * 0.035;

    volume.gain.setValueAtTime(0.0001, noteStart);
    volume.gain.exponentialRampToValueAtTime(
      0.045, noteStart + 0.015
    );
    volume.gain.exponentialRampToValueAtTime(
      0.0001, noteStart + 0.3
    );

    oscillator.connect(volume);
    volume.connect(audioContext.destination);

    oscillator.start(noteStart);
    oscillator.stop(noteStart + 0.32);

    if (index === notes.length - 1) {
      oscillator.onended = () => audioContext.close();
    }
  });

  audioContext.resume();
}
/* Nappy Space - Walking Paws */

(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const PAW =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">' +
    '<ellipse cx="12" cy="16.5" rx="5" ry="4"/>' +
    '<circle cx="5.5" cy="10" r="2.2"/><circle cx="9.5" cy="6" r="2.2"/>' +
    '<circle cx="14.5" cy="6" r="2.2"/><circle cx="18.5" cy="10" r="2.2"/></svg>';

  function walk() {
    if (document.hidden) return;

    const w = innerWidth;
    const h = innerHeight;
    const dir = Math.random() < 0.5 ? 1 : -1;
    const x0 = dir === 1 ? -20 : w + 20;
    const x1 = dir === 1 ? w + 20 : -20;
    const y0 = h * (0.2 + Math.random() * 0.6);
    const y1 = y0 + (Math.random() * 200 - 100);
    const ang = Math.atan2(y1 - y0, x1 - x0);
    const n = Math.max(8, Math.round(w / 70));

    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        const t = n > 1 ? i / (n - 1) : 0;
        const side = (i % 2 ? 1 : -1) * 10;
        const el = document.createElement("span");
        el.className = "paw-step";
        el.innerHTML = PAW;
        el.style.left = x0 + (x1 - x0) * t - Math.sin(ang) * side + "px";
        el.style.top = y0 + (y1 - y0) * t + Math.cos(ang) * side + "px";
        el.style.setProperty("--rot", (ang * 180) / Math.PI + 90 + "deg");
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 3200);
      }, i * 350);
    }
  }

  setTimeout(walk, 3000);
  setInterval(walk, 20000);
})();
/* =================================
   五位朋友嘅玩偶（全部靜止）
   ================================= */

/* ---------- Misty：荷魯斯小鷹 ---------- */
.toy-horus { position: absolute; left: -52px; bottom: 2px; width: 56px; height: 72px; z-index: 4; pointer-events: none; }
.toy-horus-nemes { position: absolute; top: 12px; width: 11px; height: 30px; z-index: 1; background: repeating-linear-gradient(180deg, #8FA3B5 0 4px, #D8C08E 4px 8px); border-radius: 5px 5px 9px 9px; }
.toy-horus-nemes-l { left: 6px; }
.toy-horus-nemes-r { left: 39px; }
.toy-horus-head { position: absolute; left: 11px; top: 6px; width: 34px; height: 32px; z-index: 2; background: #E8D6B4; border-radius: 50% 50% 46% 46%; }
.toy-horus-head::before, .toy-horus-head::after { content: ""; position: absolute; top: 19px; width: 7px; height: 5px; background: #E3A9A0; opacity: 0.75; border-radius: 50%; }
.toy-horus-head::before { left: 1px; }
.toy-horus-head::after  { right: 1px; }
.toy-horus-cap { position: absolute; left: 11px; top: 3px; width: 34px; height: 15px; z-index: 3; background: repeating-linear-gradient(90deg, #8FA3B5 0 4px, #D8C08E 4px 8px); border-bottom: 2px solid #B8975A; border-radius: 17px 17px 0 0; }
.toy-horus-eye { position: absolute; top: 14px; width: 5px; height: 6px; background: #302923; border-radius: 50%; }
.toy-horus-eye-l { left: 8px; }
.toy-horus-eye-r { right: 8px; }
.toy-horus-eye::before { content: ""; position: absolute; top: 1px; left: 1px; width: 2px; height: 2px; background: #fff; border-radius: 50%; }
.toy-horus-eye::after { content: ""; position: absolute; left: 1.5px; top: 6px; width: 2px; height: 6px; background: #302923; border-radius: 0 0 2px 2px; }
.toy-horus-beak { position: absolute; left: 50%; top: 18px; transform: translateX(-50%); width: 0; height: 0; border-left: 4px solid transparent; border-right: 4px solid transparent; border-top: 8px solid #D9A85F; }
.toy-horus-collar { position: absolute; left: 8px; top: 34px; width: 40px; height: 18px; z-index: 3; background: radial-gradient(circle at 50% 0, transparent 0 8px, #8FA3B5 8px 11px, #D8C08E 11px 14px, #C99A96 14px 17px, transparent 17.5px); }
.toy-horus-body { position: absolute; left: 15px; top: 42px; width: 26px; height: 22px; z-index: 1; background: #EDE3CF; border: 1px solid #CDBB98; border-radius: 8px 8px 12px 12px; }
.toy-horus-body::before { content: ""; position: absolute; top: 10px; left: 0; right: 0; height: 3px; background: #D8C08E; }
.toy-horus-feet { position: absolute; left: 14px; top: 62px; width: 28px; height: 8px; background: #D9B98A; border-radius: 50%; }
.toy-horus-ankh { position: absolute; left: 48px; top: 6px; width: 10px; height: 22px; z-index: 4; }
.toy-horus-ankh::before { content: ""; position: absolute; left: 1px; top: 0; width: 8px; height: 9px; border: 2px solid #D2B06A; border-radius: 50%; }
.toy-horus-ankh::after { content: ""; position: absolute; inset: 0; background: linear-gradient(#D2B06A, #D2B06A) 4px 9px / 2px 13px no-repeat, linear-gradient(#D2B06A, #D2B06A) 0 13px / 10px 2px no-repeat; }

/* ---------- Mochi：薰衣草心心小外星人 ---------- */
.toy-mochi { position: absolute; left: -46px; bottom: 2px; width: 44px; height: 66px; z-index: 4; pointer-events: none; }
.toy-mochi-heart { position: absolute; left: 16px; top: 0; width: 12px; height: 11px; }
.toy-mochi-heart::before, .toy-mochi-heart::after { content: ""; position: absolute; top: 0; width: 6px; height: 10px; background: #E9A5AD; border-radius: 6px 6px 0 0; }
.toy-mochi-heart::before { left: 6px; transform: rotate(-45deg); transform-origin: 0 100%; }
.toy-mochi-heart::after  { left: 0;   transform: rotate(45deg);  transform-origin: 100% 100%; }
.toy-mochi-stem { position: absolute; left: 21px; top: 10px; width: 2px; height: 8px; background: #9298B5; }
.toy-mochi-head { position: absolute; left: 4px; top: 16px; width: 36px; height: 32px; background: #CBCEE4; border: 1px solid #9298B5; border-radius: 50% 50% 46% 46%; }
.toy-mochi-eye { position: absolute; top: 11px; width: 7px; height: 9px; background: #2f2d3a; border-radius: 50%; }
.toy-mochi-eye-l { left: 7px; }
.toy-mochi-eye-r { right: 7px; }
.toy-mochi-eye::after { content: ""; position: absolute; top: 2px; left: 1.5px; width: 2px; height: 2px; background: #fff; border-radius: 50%; }
.toy-mochi-cheek { position: absolute; top: 21px; width: 6px; height: 4px; background: #E9A5AD; opacity: 0.75; border-radius: 50%; }
.toy-mochi-cheek-l { left: 3px; }
.toy-mochi-cheek-r { right: 3px; }
.toy-mochi-body { position: absolute; left: 11px; top: 46px; width: 22px; height: 16px; background: #B8BBD5; border: 1px solid #9298B5; border-radius: 9px 9px 11px 11px; }
.toy-mochi-body::after { content: ""; position: absolute; left: 8px; top: 5px; width: 5px; height: 5px; background: #E9A5AD; border-radius: 50%; }
.toy-mochi-feet { position: absolute; left: 10px; top: 60px; width: 24px; height: 6px; background: #9298B5; border-radius: 50%; }

/* ---------- 蘇蘇：小芽外星人 ---------- */
.toy-sprout { position: absolute; right: 9%; bottom: 95px; width: 34px; height: 50px; }
.toy-sprout-stem { position: absolute; left: 16px; top: 3px; width: 2px; height: 8px; background: #7E8D70; }
.toy-sprout-leaf { position: absolute; top: 0; width: 11px; height: 7px; }
.toy-sprout-leaf-l { left: 6px;  background: #89977A; border-radius: 100% 0 100% 0; transform: rotate(-12deg); }
.toy-sprout-leaf-r { left: 18px; background: #A4A17A; border-radius: 0 100% 0 100%; transform: rotate(12deg); }
.toy-sprout-head { position: absolute; left: 2px; top: 9px; width: 30px; height: 27px; background: rgba(177, 211, 205, 0.8); border: 1px solid #75A099; border-radius: 50% 50% 45% 45%; }
.toy-sprout-eye { position: absolute; top: 9px; width: 6px; height: 8px; background: #435B56; border-radius: 50%; }
.toy-sprout-eye-l { left: 6px; }
.toy-sprout-eye-r { right: 6px; }
.toy-sprout-eye::after { content: ""; position: absolute; top: 2px; left: 1px; width: 2px; height: 2px; background: #fff; border-radius: 50%; }
.toy-sprout-cheek { position: absolute; top: 18px; width: 5px; height: 3px; background: #F3B66D; opacity: 0.55; border-radius: 50%; }
.toy-sprout-cheek-l { left: 2px; }
.toy-sprout-cheek-r { right: 2px; }
.toy-sprout-body { position: absolute; left: 8px; top: 34px; width: 18px; height: 14px; background: rgba(177, 211, 205, 0.7); border: 1px solid #75A099; border-radius: 8px 8px 10px 10px; }
.toy-sprout-feet { position: absolute; left: 7px; top: 46px; width: 20px; height: 4px; background: #75A099; border-radius: 50%; opacity: 0.7; }

/* ---------- Pudding：單眼小紅怪 ---------- */
.toy-cyclops { position: absolute; right: 10%; bottom: 95px; width: 38px; height: 52px; }
.toy-cyclops-antenna { position: absolute; left: 18px; top: 2px; width: 2px; height: 8px; background: #9E5A53; }
.toy-cyclops-antenna::before { content: ""; position: absolute; left: -2px; top: -5px; width: 6px; height: 6px; background: #EBB8AC; border-radius: 50%; box-shadow: 0 0 5px #EBB8AC; }
.toy-cyclops-head { position: absolute; left: 3px; top: 9px; width: 32px; height: 28px; background: #C27B72; border: 1px solid #9E5A53; border-radius: 50% 50% 46% 46%; }
.toy-cyclops-head::before, .toy-cyclops-head::after { content: ""; position: absolute; top: 18px; width: 6px; height: 4px; background: #EDBFB5; opacity: 0.85; border-radius: 50%; }
.toy-cyclops-head::before { left: 1px; }
.toy-cyclops-head::after  { right: 1px; }
.toy-cyclops-eye { position: absolute; left: 50%; top: 4px; margin-left: -9px; width: 18px; height: 17px; overflow: hidden; background: #F8F0E4; border: 1px solid #9E5A53; border-radius: 50%; }
.toy-cyclops-pupil { position: absolute; left: 4px; top: 3px; width: 9px; height: 9px; background: #4A2626; border-radius: 50%; }
.toy-cyclops-pupil::after { content: ""; position: absolute; left: 2px; top: 1.5px; width: 3px; height: 3px; background: #fff; border-radius: 50%; }
.toy-cyclops-body { position: absolute; left: 10px; top: 36px; width: 18px; height: 12px; background: #C27B72; border: 1px solid #9E5A53; border-radius: 8px 8px 10px 10px; }
.toy-cyclops-arm { position: absolute; top: 37px; width: 5px; height: 9px; background: #C27B72; border: 1px solid #9E5A53; border-radius: 4px; }
.toy-cyclops-arm-l { left: 5px;  transform: rotate(18deg); }
.toy-cyclops-arm-r { right: 5px; transform: rotate(-18deg); }
.toy-cyclops-feet { position: absolute; left: 9px; top: 47px; width: 20px; height: 5px; background: #9E5A53; border-radius: 50%; }

/* ---------- Cream：衛星碟小機械人 ---------- */
.toy-dish { position: absolute; right: 5%; bottom: 94px; width: 40px; height: 60px; }
.toy-dish-bowl { position: absolute; left: 7px; top: 0; width: 26px; height: 20px; z-index: 2; transform: rotate(16deg); transform-origin: 50% 100%; }
.toy-dish-bowl::before { content: ""; position: absolute; left: 0; bottom: 0; width: 26px; height: 11px; background: linear-gradient(180deg, #E8E4DA, #C9C4B8); border: 1px solid #A9A396; border-radius: 0 0 50% 50% / 0 0 100% 100%; }
.toy-dish-horn { position: absolute; left: 12px; bottom: 5px; width: 2px; height: 12px; background: #8F9A94; }
.toy-dish-dot { position: absolute; left: 10px; bottom: 15px; width: 6px; height: 6px; background: #E6B8A2; border-radius: 50%; box-shadow: 0 0 4px #E6B8A2; }
.toy-dish-head { position: absolute; left: 5px; top: 18px; width: 30px; height: 24px; z-index: 3; background: #AFBFBB; border: 1px solid #8F9F9B; border-radius: 11px; }
.toy-dish-head::before, .toy-dish-head::after { content: ""; position: absolute; top: 17px; width: 5px; height: 3px; background: #E6B8A2; opacity: 0.7; border-radius: 50%; }
.toy-dish-head::before { left: 2px; }
.toy-dish-head::after  { right: 2px; }
.toy-dish-visor { position: absolute; left: 3px; top: 5px; width: 22px; height: 12px; background: #4F5C5A; border-radius: 7px; }
.toy-dish-eye { position: absolute; top: 3px; width: 4px; height: 6px; background: #C5E6D6; border-radius: 3px; box-shadow: 0 0 4px #C5E6D6; }
.toy-dish-eye:nth-child(1) { left: 5px; }
.toy-dish-eye:nth-child(2) { left: 13px; }
.toy-dish-body { position: absolute; left: 10px; top: 40px; width: 20px; height: 14px; background: #B9C6C2; border: 1px solid #8F9F9B; border-radius: 7px 7px 6px 6px; }
.toy-dish-led { position: absolute; left: 6px; top: 3px; width: 6px; height: 6px; background: #E6B8A2; border-radius: 50%; }
.toy-dish-feet { position: absolute; left: 8px; top: 53px; width: 24px; height: 6px; background: #8F9F9B; border-radius: 50%; }

/* 手機：Cream 玩偶縮細少少，避免撞到電視 */
@media (max-width: 600px) {
  .toy-dish { right: 1%; transform: scale(0.8); transform-origin: bottom right; }
}
