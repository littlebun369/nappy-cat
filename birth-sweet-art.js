
/* NAPPY SPACE
   366 Days Birth Sweets
   Unified Morandi SVG Illustration
*/

(function () {
  const palettes = [
    { cream: "#F2E9DC", pink: "#D9AFA9", green: "#AAB7A0", brown: "#A98268", gold: "#D7BD86" },
    { cream: "#F3EBDD", pink: "#D8B9B0", green: "#A6B6A5", brown: "#A98B76", gold: "#D9C18E" },
    { cream: "#EEE5D8", pink: "#D5AAA6", green: "#B3BDA7", brown: "#9E806D", gold: "#D8B987" },
    { cream: "#F4EBDD", pink: "#DDBDB0", green: "#A5B4A6", brown: "#AA8B73", gold: "#D8C18F" }
  ];

  function classify(item) {
    const name = [
      item.japanese || "",
      item.english || "",
      item.chinese || ""
    ].join(" ").toLowerCase();

    if (/dango|団子|糰子/.test(name)) return "dango";
    if (/pudding|purin|プリン|布甸/.test(name)) return "pudding";
    if (/taiyaki|たい焼き|鯛魚燒/.test(name)) return "taiyaki";
    if (/dorayaki|どら焼き|銅鑼燒/.test(name)) return "dorayaki";
    if (/pancake|班戟/.test(name)) return "pancake";
    if (/roll cake|卷蛋/.test(name)) return "roll";
    if (/cake|ケーキ|蛋糕|ショート/.test(name)) return "cake";
    if (/cookie|クッキー|餅乾/.test(name)) return "cookie";
    if (/bread|pan|パン|麵包/.test(name)) return "bread";
    if (/jelly|agar|寒天|果凍|蕨餅|わらび/.test(name)) return "jelly";
    if (/mochi|餅|大福|麻糬|櫻餅/.test(name)) return "mochi";

    return "wagashi";
  }

  function drawing(type, p) {
    switch (type) {
      case "dango":
        return `
          <path d="M105 65 L218 165" stroke="${p.brown}" stroke-width="5" stroke-linecap="round"/>
          <circle cx="125" cy="83" r="25" fill="${p.pink}" stroke="${p.brown}" stroke-width="2"/>
          <circle cx="163" cy="116" r="25" fill="${p.cream}" stroke="${p.brown}" stroke-width="2"/>
          <circle cx="200" cy="148" r="25" fill="${p.green}" stroke="${p.brown}" stroke-width="2"/>
        `;

      case "pudding":
        return `
          <path d="M115 91 L205 91 L194 166 Q160 181 126 166 Z"
            fill="${p.gold}" stroke="${p.brown}" stroke-width="3"/>
          <path d="M115 91 Q160 76 205 91 Q160 108 115 91"
            fill="${p.brown}"/>
          <ellipse cx="160" cy="88" rx="45" ry="9" fill="${p.gold}"/>
          <path d="M130 112 Q160 122 190 112" fill="none"
            stroke="${p.cream}" stroke-width="3" opacity=".8"/>
        `;

      case "taiyaki":
        return `
          <path d="M75 116 Q95 84 132 96 Q160 65 188 96
            Q226 82 244 115 Q226 135 208 137
            Q181 171 144 146 Q105 164 75 116 Z"
            fill="${p.gold}" stroke="${p.brown}" stroke-width="3"/>
          <path d="M105 111 Q160 130 213 111"
            fill="none" stroke="${p.brown}" stroke-width="2" opacity=".7"/>
          <circle cx="119" cy="108" r="4" fill="${p.brown}"/>
          <path d="M160 99 Q177 111 160 125" fill="none"
            stroke="${p.brown}" stroke-width="2"/>
        `;

      case "dorayaki":
        return `
          <ellipse cx="160" cy="130" rx="83" ry="39"
            fill="${p.brown}" stroke="${p.brown}" stroke-width="3"/>
          <ellipse cx="160" cy="111" rx="83" ry="39"
            fill="${p.gold}" stroke="${p.brown}" stroke-width="3"/>
          <path d="M82 128 Q160 154 238 128"
            fill="none" stroke="${p.brown}" stroke-width="4"/>
          <path d="M104 101 Q160 78 216 101"
            fill="none" stroke="${p.cream}" stroke-width="4" opacity=".7"/>
        `;

      case "cake":
        return `
          <path d="M92 148 L160 76 L228 148 Z"
            fill="${p.cream}" stroke="${p.brown}" stroke-width="3"/>
          <path d="M92 148 L228 148 L228 169 L92 169 Z"
            fill="${p.pink}" stroke="${p.brown}" stroke-width="3"/>
          <path d="M160 76 L160 148" stroke="${p.brown}" stroke-width="2" opacity=".5"/>
          <circle cx="160" cy="91" r="11" fill="${p.pink}"/>
          <path d="M130 137 Q160 128 190 137"
            fill="none" stroke="${p.gold}" stroke-width="5"/>
        `;

      case "pancake":
        return `
          <ellipse cx="160" cy="153" rx="76" ry="22"
            fill="${p.brown}" opacity=".65"/>
          <ellipse cx="160" cy="132" rx="78" ry="25"
            fill="${p.gold}" stroke="${p.brown}" stroke-width="2"/>
          <ellipse cx="160" cy="108" rx="72" ry="25"
            fill="${p.cream}" stroke="${p.brown}" stroke-width="2"/>
          <ellipse cx="160" cy="85" rx="65" ry="22"
            fill="${p.gold}" stroke="${p.brown}" stroke-width="2"/>
          <circle cx="160" cy="80" r="9" fill="${p.pink}"/>
        `;

      case "roll":
        return `
          <path d="M90 100 Q90 76 117 76 L204 76
            Q230 76 230 103 L230 145 Q230 169 204 169
            L117 169 Q90 169 90 145 Z"
            fill="${p.green}" stroke="${p.brown}" stroke-width="3"/>
          <path d="M110 100 Q110 91 126 91 L195 91
            Q210 91 210 108 L210 135 Q210 151 194 151
            L126 151 Q110 151 110 135 Z"
            fill="${p.cream}"/>
          <circle cx="160" cy="121" r="25"
            fill="${p.cream}" stroke="${p.brown}" stroke-width="2"/>
          <path d="M160 101 Q184 113 160 141 Q136 129 160 101"
            fill="${p.pink}" stroke="${p.brown}" stroke-width="2"/>
        `;

      case "cookie":
        return `
          <path d="M160 66 Q183 77 203 72 Q215 95 235 106
            Q224 132 234 150 Q208 160 196 179
            Q168 169 145 180 Q129 157 103 158
            Q105 131 84 112 Q106 92 104 73
            Q132 79 160 66 Z"
            fill="${p.gold}" stroke="${p.brown}" stroke-width="3"/>
          <circle cx="130" cy="105" r="6" fill="${p.brown}"/>
          <circle cx="180" cy="97" r="6" fill="${p.brown}"/>
          <circle cx="155" cy="139" r="6" fill="${p.brown}"/>
          <circle cx="199" cy="139" r="5" fill="${p.brown}"/>
        `;

      case "bread":
        return `
          <path d="M90 145 Q76 91 119 80 Q145 61 174 81
            Q216 67 230 112 Q240 151 204 164
            L119 164 Q91 163 90 145 Z"
            fill="${p.gold}" stroke="${p.brown}" stroke-width="3"/>
          <path d="M119 91 L139 111 M158 83 L177 105 M194 92 L207 116"
            stroke="${p.cream}" stroke-width="5" stroke-linecap="round"/>
        `;

      case "jelly":
        return `
          <path d="M104 107 L216 107 L204 163 Q160 179 116 163 Z"
            fill="${p.pink}" stroke="${p.brown}" stroke-width="3" opacity=".9"/>
          <path d="M116 107 Q160 88 204 107 Q160 126 116 107"
            fill="${p.cream}" stroke="${p.brown}" stroke-width="2"/>
          <circle cx="140" cy="104" r="10" fill="${p.green}"/>
          <circle cx="177" cy="101" r="9" fill="${p.gold}"/>
          <circle cx="160" cy="133" r="7" fill="${p.cream}"/>
        `;

      case "mochi":
        return `
          <path d="M91 133 Q92 89 135 82 Q160 58 185 82
            Q228 89 229 133 Q224 170 160 174
            Q96 170 91 133 Z"
            fill="${p.cream}" stroke="${p.brown}" stroke-width="3"/>
          <path d="M119 124 Q160 102 201 124"
            fill="none" stroke="${p.pink}" stroke-width="8"
            stroke-linecap="round"/>
          <path d="M133 145 Q160 155 187 145"
            fill="none" stroke="${p.gold}" stroke-width="3"/>
        `;

      default:
        return `
          <path d="M160 65 Q185 82 214 83 Q211 113 236 132
            Q211 150 207 177 Q179 165 160 187
            Q139 165 111 177 Q108 150 84 132
            Q109 112 106 83 Q135 82 160 65 Z"
            fill="${p.pink}" stroke="${p.brown}" stroke-width="3"/>
          <path d="M160 91 Q185 112 160 151 Q135 112 160 91 Z"
            fill="${p.cream}" stroke="${p.brown}" stroke-width="2"/>
          <circle cx="160" cy="120" r="9" fill="${p.gold}"/>
        `;
    }
  }

  window.birthSweetArt = function (item) {
    if (!item) return "";

    const day = Number(item.day) || 1;
    const palette = palettes[(day - 1) % palettes.length];
    const type = classify(item);

    return `
      <svg
        viewBox="0 0 320 220"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="${item.english || "Japanese sweet"} illustration"
        style="width:100%;max-width:320px;height:auto;display:block;margin:auto;"
      >
        <ellipse cx="160" cy="181" rx="112" ry="16"
          fill="${palette.brown}" opacity=".12"/>
        <ellipse cx="160" cy="174" rx="112" ry="15"
          fill="${palette.cream}" stroke="${palette.brown}"
          stroke-width="2" opacity=".9"/>
        <ellipse cx="160" cy="171" rx="87" ry="8"
          fill="${palette.gold}" opacity=".25"/>
        ${drawing(type, palette)}
        <path d="M58 48 Q66 38 74 48 M246 51 Q254 41 262 51"
          fill="none" stroke="${palette.green}"
          stroke-width="2" stroke-linecap="round" opacity=".8"/>
        <circle cx="80" cy="67" r="3" fill="${palette.pink}"/>
        <circle cx="245" cy="72" r="3" fill="${palette.gold}"/>
      </svg>
    `;
  };
})();
