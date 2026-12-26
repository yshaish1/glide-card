import { html, svg, type TemplateResult } from "lit";
import type { DayPart } from "../core/day-part";

/*
 * Flat room illustrations for the `picture` option of the button and title cards. Shapes only, no SVG ids,
 * so many can share a page. Lamps are drawn twice: the shape itself, and light on top of it in the classes
 * below, which the card shows while its entity is on.
 *   glow: a lit bulb   cone: the light it throws   shade: a lit lampshade   wash: a warm tint over it all
 */
interface Picture { label: string; width: number; art: TemplateResult }

const P = (label: string, width: number, art: TemplateResult): Picture => ({ label, width, art });

export const PICTURES = {
  living: P("Living room", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M24 66V34a22 22 0 0 1 44 0V66Z" fill="#F6C98A"/><path d="M28 63V35a18 18 0 0 1 36 0V63Z" fill="#2E5364"/>
    <circle cx="51" cy="41" r="9" fill="#FBE3AE"/><path d="M28 63C36 50 44 58 50 52C56 50 60 56 64 54V63Z" fill="#4C8577"/><path d="M46 17V63M28 42H64" stroke="#F6C98A" stroke-width="2.5"/>
    <path d="M94 0V14" stroke="#E8D3B0" stroke-width="1.5"/><path d="M83 25a11 11 0 0 1 22 0Z" fill="#F3B45C"/><path d="M83 25H105L125 73H63Z" fill="#FFD98A" class="cone"/>
    <ellipse cx="94" cy="25" rx="8" ry="3.5" fill="#FFF1C9" class="glow"/><rect x="22" y="60" width="78" height="30" rx="10" fill="#4F9A92"/><rect x="28" y="64" width="32" height="22" rx="6" fill="#6DB9AE"/>
    <rect x="62" y="64" width="32" height="22" rx="6" fill="#6DB9AE"/><rect x="14" y="70" width="16" height="28" rx="8" fill="#8FD0C3"/><rect x="92" y="70" width="16" height="28" rx="8" fill="#8FD0C3"/>
    <rect x="26" y="82" width="70" height="16" rx="5" fill="#5BA89E"/><rect x="34" y="66" width="17" height="17" rx="4" fill="#F4B26A" transform="rotate(-10 42 74)"/><rect x="72" y="67" width="16" height="16" rx="4" fill="#FBE6C4" transform="rotate(9 80 75)"/>
    <path d="M24 98v6M98 98v6" stroke="#E9B08A" stroke-width="4"/>`),
  dining: P("Dining table", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M60 0V16" stroke="#E8D3B0" stroke-width="1.5"/><path d="M46 30a14 14 0 0 1 28 0Z" fill="#F3B45C"/>
    <path d="M46 30H74L94 78H26Z" fill="#FFD98A" class="cone"/><ellipse cx="60" cy="30" rx="11" ry="3.5" fill="#FFF1C9" class="glow"/><g transform="translate(60 57) scale(0.6)">
    <path d="M0 0C-3-10-12-13-14-22C-5-21 0-14 0-4C-1-16 1-25 8-31C12-20 7-10 1-3C5-11 11-14 16-14C14-6 8-1 0 0Z" fill="#6FA982"/><path d="M-8-1H9L6 13H-5Z" fill="#E9B08A"/></g>
    <path d="M12 48h5l3 28h17v6H33v22h-4V82H21v22h-4Z" fill="#D98B54"/><path d="M108 48h-5l-3 28H83v6h4v22h4V82h8v22h4Z" fill="#D98B54"/><path d="M18 72h21v5H18ZM81 72h21v5H81Z" fill="#FBE6C4"/>
    <rect x="26" y="64" width="68" height="7" rx="3.5" fill="#FBE6C4"/><path d="M57 71h6l2 27h10v5H45v-5h10Z" fill="#E8C795"/>`),
  kitchen: P("Kitchen", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><rect x="8" y="24" width="56" height="5" rx="2" fill="#E9B08A"/><path d="M14 24v-9h9v9ZM27 24V12h7v12Z" fill="#FBE6C4"/>
    <circle cx="50" cy="17" r="7" fill="#6FA982"/><path d="M45 18h10l-2 6h-6Z" fill="#F3B45C"/><path d="M88 0V10" stroke="#E8D3B0" stroke-width="1.5"/>
    <path d="M78 20a10 10 0 0 1 20 0Z" fill="#F3B45C"/><path d="M78 20H98L118 68H58Z" fill="#FFD98A" class="cone"/><ellipse cx="88" cy="20" rx="7" ry="3.5" fill="#FFF1C9" class="glow"/>
    <rect x="6" y="66" width="108" height="6" rx="2" fill="#FBE6C4"/><rect x="9" y="72" width="102" height="30" fill="#D9774A"/><rect x="14" y="76" width="34" height="23" rx="3" fill="#3A2630"/>
    <rect x="18" y="82" width="26" height="13" rx="2" fill="#F6A95B"/><path d="M19 79h24" stroke="#FBE6C4" stroke-width="1.6"/><rect x="53" y="76" width="25" height="23" rx="2" fill="#EB9364"/>
    <rect x="82" y="76" width="25" height="23" rx="2" fill="#EB9364"/><path d="M73 80v8M87 80v8" stroke="#FBE6C4" stroke-width="2.4" stroke-linecap="round"/><path d="M19 52h26v10a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4Z" fill="#4F9A92"/>
    <path d="M15 55h34M20 50h24" stroke="#8FD0C3" stroke-width="3" stroke-linecap="round"/><path d="M80 66V54a7 7 0 0 1 14 0v4" fill="none" stroke="#FBE6C4" stroke-width="3.4" stroke-linecap="round"/>`),
  office: P("Desk", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><rect x="8" y="22" width="26" height="32" rx="3" fill="#FBE6C4"/><path d="M12 48l7-11 5 6 3-4 4 9Z" fill="#6FA982"/>
    <circle cx="26" cy="31" r="3.4" fill="#F3B45C"/><rect x="42" y="28" width="50" height="33" rx="4" fill="#1C2746"/><rect x="45.5" y="31.5" width="43" height="26" rx="2" fill="#6E8FE0"/>
    <path d="M50 38h17M50 43h27M50 48h12" stroke="#E4ECFF" stroke-width="2.4" stroke-linecap="round"/><path d="M64 61h6v7h8v3H56v-3h8Z" fill="#C6CFE8"/><path d="M102 71V48L92 36" fill="none" stroke="#F3B45C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M84 41l9-10 7 7Z" fill="#F3B45C"/><path d="M84 42l12-3-6 32H70Z" fill="#FFD98A" class="cone"/><rect x="6" y="71" width="108" height="6" rx="3" fill="#E9B08A"/>
    <path d="M13 77v27M107 77v27" stroke="#C98B62" stroke-width="5"/><rect x="42" y="66" width="32" height="24" rx="8" fill="#A99BE8"/><path d="M58 90v8M47 103l11-6 11 6" fill="none" stroke="#C6CFE8" stroke-width="3.4" stroke-linecap="round"/>`),
  entrance: P("Entrance and stairs", 200, svg`
    <path d="M4 104H194" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><rect x="18" y="16" width="50" height="88" rx="5" fill="#F0BE85"/><rect x="23" y="21" width="40" height="83" rx="3" fill="#B65A38"/>
    <rect x="29" y="28" width="28" height="24" rx="3" fill="#F9DDA6"/><path d="M43 28v24M29 40h28" stroke="#B65A38" stroke-width="2.4"/><rect x="29" y="60" width="28" height="34" rx="3" fill="#9A472B"/>
    <circle cx="57" cy="57" r="2.8" fill="#FBE6C4"/><g transform="translate(82 91) scale(1)"><path d="M0 0C-3-10-12-13-14-22C-5-21 0-14 0-4C-1-16 1-25 8-31C12-20 7-10 1-3C5-11 11-14 16-14C14-6 8-1 0 0Z" fill="#6FA982"/>
    <path d="M-8-1H9L6 13H-5Z" fill="#E9B08A"/></g><path d="M106 104V92h18V80h18V68h18V56h18V44h16v60Z" fill="#6F83B5"/>
    <path d="M104 90h20v4h-20ZM122 78h20v4h-20ZM140 66h20v4h-20ZM158 54h20v4h-20ZM176 42h18v4h-18Z" fill="#FBE6C4"/><path d="M112 90V66L184 18v24" fill="none" stroke="#F0BE85" stroke-width="3.4" stroke-linejoin="round"/><path d="M130 78V55M148 66V43M166 54V31" stroke="#F0BE85" stroke-width="2"/>
    <path d="M112 0V8" stroke="#E8D3B0" stroke-width="1.5"/><path d="M100 20a12 12 0 0 1 24 0Z" fill="#F3B45C"/><path d="M100 20H124L144 68H80Z" fill="#FFD98A" class="cone"/>
    <ellipse cx="112" cy="20" rx="9" ry="3.5" fill="#FFF1C9" class="glow"/>`),
  bedroom: P("Bedroom", 200, svg`
    <path d="M4 104H194" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><rect x="80" y="10" width="40" height="26" rx="3" fill="#FBE6C4"/><path d="M84 32l10-13 8 8 5-5 9 10Z" fill="#C77792"/>
    <circle cx="110" cy="17" r="3" fill="#F3B45C"/><rect x="50" y="42" width="100" height="42" rx="12" fill="#8E4660"/><rect x="58" y="54" width="38" height="20" rx="8" fill="#FFF1E0"/>
    <rect x="104" y="54" width="38" height="20" rx="8" fill="#FFF1E0"/><path d="M46 80a10 10 0 0 1 10-10h88a10 10 0 0 1 10 10v18H46Z" fill="#E39AA9"/><path d="M46 80a10 10 0 0 1 10-10h88a10 10 0 0 1 10 10v2H46Z" fill="#FBE6C4"/>
    <path d="M116 70h24v28h-24Z" fill="#F3B45C"/><path d="M122 70v28M128 70v28M134 70v28" stroke="#DB9440" stroke-width="1.6"/><path d="M52 98v6M148 98v6" stroke="#5E2B40" stroke-width="5"/>
    <rect x="12" y="78" width="28" height="25" rx="4" fill="#C98B62"/><rect x="160" y="78" width="28" height="25" rx="4" fill="#C98B62"/><path d="M20 90h12M168 90h12" stroke="#FBE6C4" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="26" cy="58" r="25" fill="#FFD98A" class="cone"/><circle cx="174" cy="58" r="25" fill="#FFD98A" class="cone"/><path d="M26 64v14M174 64v14" stroke="#FBE6C4" stroke-width="3"/>
    <path d="M19 48h14l5 17H14ZM167 48h14l5 17h-24Z" fill="#F3B45C"/><path d="M19 48h14l5 17H14ZM167 48h14l5 17h-24Z" fill="#FFF1C9" class="shade"/>`),
  rocket: P("Rocket (kids)", 120, svg`
    <circle cx="22" cy="32" r="11" fill="#F3B45C"/><ellipse cx="22" cy="32" rx="19" ry="4.5" fill="none" stroke="#FBE6C4" stroke-width="2.4" transform="rotate(-18 22 32)"/><path d="M100 22l1.7 4.3 4.3 1.7-4.3 1.7-1.7 4.3-1.7-4.3-4.3-1.7 4.3-1.7ZM16 72l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4Z" fill="#FFF1C9"/>
    <circle cx="52" cy="14" r="1.8" fill="#fff"/><circle cx="104" cy="66" r="1.8" fill="#fff"/><g transform="rotate(38 64 58)">
    <path d="M54 88h20l-4 13-6 9-6-9Z" fill="#F3A145"/><path d="M59 88h10l-5 14Z" fill="#FFE9A8"/><path d="M48 62L34 80v12l16-7ZM80 62l14 18v12l-16-7Z" fill="#E2694A"/>
    <path d="M64 6C82 22 84 52 78 88H50C44 52 46 22 64 6Z" fill="#FBEBD3"/><path d="M64 6C71 12 76 20 78.5 29H49.5C52 20 57 12 64 6Z" fill="#E2694A"/><circle cx="64" cy="47" r="10" fill="#2B4C86"/>
    <circle cx="64" cy="47" r="6.5" fill="#8CC5EA"/><path d="M49 76h30l-1 7H50Z" fill="#6E8FE0"/></g>
    <circle cx="64" cy="60" r="50" fill="#FFD98A" class="wash"/>`),
  teddy: P("Teddy bear (kids)", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M36 10a17 17 0 1 0 12 28A20 20 0 0 1 36 10Z" fill="#FBE3AE"/><circle cx="62" cy="14" r="1.8" fill="#fff"/>
    <circle cx="14" cy="54" r="1.8" fill="#fff"/><path d="M104 14l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6Z" fill="#FFF1C9"/><circle cx="58" cy="40" r="8.5" fill="#C98650"/>
    <circle cx="90" cy="40" r="8.5" fill="#C98650"/><circle cx="58" cy="40" r="4.5" fill="#F3C99A"/><circle cx="90" cy="40" r="4.5" fill="#F3C99A"/>
    <ellipse cx="74" cy="86" rx="23" ry="19" fill="#C98650"/><ellipse cx="74" cy="88" rx="13" ry="13" fill="#F3C99A"/><circle cx="74" cy="53" r="21" fill="#D99A62"/>
    <ellipse cx="74" cy="60" rx="10" ry="8" fill="#FBE6C4"/><circle cx="66" cy="50" r="2.4" fill="#3A2630"/><circle cx="82" cy="50" r="2.4" fill="#3A2630"/>
    <path d="M71 56h6l-3 4Z" fill="#3A2630"/><path d="M74 60v2.5q-3 3-5 0M74 62.5q3 3 5 0" fill="none" stroke="#3A2630" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="54" cy="100" rx="10" ry="6" fill="#D99A62"/>
    <ellipse cx="94" cy="100" rx="10" ry="6" fill="#D99A62"/><path d="M74 75l-10-5v10ZM74 75l10-5v10Z" fill="#8E7BE0"/><rect x="12" y="84" width="20" height="20" rx="4" fill="#8E7BE0"/>
    <rect x="17" y="66" width="17" height="17" rx="4" fill="#F3B45C"/><circle cx="22" cy="94" r="5" fill="#FBE6C4"/><path d="M25.5 70l4.5 8.5h-9Z" fill="#FBE6C4"/>
    <circle cx="66" cy="60" r="50" fill="#FFD98A" class="wash"/>`),
  study: P("Reading corner", 200, svg`
    <path d="M4 104H194" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><rect x="14" y="14" width="66" height="60" rx="5" fill="#FBE6C4"/><rect x="19" y="19" width="56" height="50" fill="#29486A"/>
    <circle cx="60" cy="50" r="8" fill="#F6C98A"/><path d="M19 69V60C30 52 38 62 48 57C58 54 66 62 75 58V69Z" fill="#4C8577"/><path d="M19 22h56M19 28h56M19 34h56M19 40h56" stroke="#C6D3E4" stroke-width="4"/>
    <g transform="translate(24 91) scale(1)"><path d="M0 0C-3-10-12-13-14-22C-5-21 0-14 0-4C-1-16 1-25 8-31C12-20 7-10 1-3C5-11 11-14 16-14C14-6 8-1 0 0Z" fill="#6FA982"/><path d="M-8-1H9L6 13H-5Z" fill="#E9B08A"/>
    </g><rect x="98" y="14" width="42" height="90" rx="4" fill="#B97850"/><path d="M102 18h34v18h-34ZM102 40h34v18h-34ZM102 62h34v18h-34ZM102 84h34v16h-34Z" fill="#6B3F33"/>
    <path d="M105 21h5v15h-5ZM118 23h5v13h-5ZM114 65h6v15h-6Z" fill="#8FD0C3"/><path d="M111 19h6v17h-6ZM128 43h5v15h-5ZM105 63h7v17h-7Z" fill="#F3B45C"/><path d="M106 46h14v4h-14ZM104 51h18v7h-18ZM124 68h9v12h-9Z" fill="#E39AA9"/>
    <path d="M106 90h26v10h-26Z" fill="#8E9FD6"/><path d="M45 70a10 10 0 0 1 10-10h16a10 10 0 0 1 10 10v20H45Z" fill="#5E86C9"/><path d="M38 78a6 6 0 0 1 12 0v8h26v-8a6 6 0 0 1 12 0v20H38Z" fill="#86AAE4"/>
    <path d="M44 98v6M82 98v6" stroke="#FBE6C4" stroke-width="4"/><path d="M168 36V102M156 103h24" stroke="#FBE6C4" stroke-width="3.4" stroke-linecap="round"/><path d="M155 42h26l14 56h-54Z" fill="#FFD98A" class="cone"/>
    <path d="M160 20h16l8 22h-32Z" fill="#F3B45C"/><path d="M160 20h16l8 22h-32Z" fill="#FFF1C9" class="shade"/>`),
  bath: P("Bathtub", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M22 62V26a10 10 0 0 1 20 0v4" fill="none" stroke="#DCE7EA" stroke-width="4" stroke-linecap="round"/><path d="M32 38a10 8 0 0 1 20 0Z" fill="#F3B45C"/>
    <path d="M36 43v6M42 45v7M48 43v6" stroke="#A8DBE8" stroke-width="2.4" stroke-linecap="round"/><circle cx="74" cy="26" r="8" fill="#BFE6EE" fill-opacity=".45"/><circle cx="92" cy="40" r="5.5" fill="#BFE6EE" fill-opacity=".55"/>
    <circle cx="90" cy="16" r="3.6" fill="#BFE6EE" fill-opacity=".7"/><circle cx="76" cy="52" r="8" fill="#F8C04E"/><path d="M83 51l8 2-8 3Z" fill="#E77F45"/>
    <circle cx="78" cy="50" r="1.6" fill="#3A2630"/><path d="M52 62c0-6 10-2 14-5h16c4 2 4 8 0 11H56c-3 0-4-3-4-6Z" fill="#F8C04E"/><circle cx="36" cy="64" r="7" fill="#F4FBFC"/>
    <circle cx="46" cy="65" r="6" fill="#F4FBFC"/><circle cx="96" cy="65" r="6" fill="#F4FBFC"/><path d="M14 68h94v6c0 16-10 24-22 24H36c-12 0-22-8-22-24Z" fill="#5FB0A8"/>
    <rect x="9" y="65" width="104" height="8" rx="4" fill="#FBE6C4"/><path d="M34 97l-4 7M88 97l4 7" stroke="#F3B45C" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="50" r="50" fill="#FFD98A" class="wash"/>`),
  laundry: P("Laundry", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M12 30h64" stroke="#E9B08A" stroke-width="4" stroke-linecap="round"/><rect x="18" y="16" width="15" height="12" rx="3" fill="#8FD0C3"/>
    <rect x="37" y="11" width="11" height="17" rx="3" fill="#F3B45C"/><rect x="53" y="19" width="19" height="9" rx="3" fill="#E39AA9"/><rect x="12" y="40" width="62" height="64" rx="7" fill="#F4EEFB"/>
    <path d="M12 54V47a7 7 0 0 1 7-7h48a7 7 0 0 1 7 7v7Z" fill="#CFC3F0"/><circle cx="22" cy="47" r="2.8" fill="#7C6BC9"/><circle cx="31" cy="47" r="2.8" fill="#7C6BC9"/>
    <rect x="48" y="44" width="20" height="6" rx="3" fill="#7C6BC9"/><circle cx="43" cy="78" r="20" fill="#A99BE8"/><circle cx="43" cy="78" r="15" fill="#2E2A5C"/>
    <path d="M28 79c5-5 9 3 15 0s9-4 15 0a15 15 0 0 1-30 0Z" fill="#7FB9E6"/><circle cx="38" cy="72" r="2.5" fill="#fff"/><path d="M80 76c0-9 10-6 14-10 6 3 14 0 16 10Z" fill="#8FD0C3"/>
    <path d="M76 76h38l-4 28H80Z" fill="#E0A566"/><path d="M78 84h34M79 92h32M88 77l2 27M102 77l-2 27" stroke="#B97B42" stroke-width="2"/><path d="M95 0V12" stroke="#E8D3B0" stroke-width="1.5"/>
    <path d="M84 23a11 11 0 0 1 22 0Z" fill="#F3B45C"/><path d="M84 23H106L126 71H64Z" fill="#FFD98A" class="cone"/><ellipse cx="95" cy="23" rx="8" ry="3.5" fill="#FFF1C9" class="glow"/>`),
  washroom: P("Washroom", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><circle cx="58" cy="37" r="29" fill="#F6C98A"/><circle cx="58" cy="37" r="24.5" fill="#A9D3E6"/>
    <path d="M42 48L66 20M52 55L76 28" stroke="#E6F5FB" stroke-width="4" stroke-linecap="round"/><path d="M18 28h9v14h-9ZM89 28h9v14h-9Z" fill="#F3B45C"/><circle cx="22" cy="35" r="17" fill="#FFD98A" class="cone"/>
    <circle cx="94" cy="35" r="17" fill="#FFD98A" class="cone"/><path d="M18 28h9v14h-9ZM89 28h9v14h-9Z" fill="#FFF1C9" class="shade"/><path d="M58 73V64a6 6 0 0 1 12 0" fill="none" stroke="#DCE7EA" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M38 71h42l-5 9H43Z" fill="#F4FBFC"/><rect x="12" y="78" width="94" height="6" rx="3" fill="#FBE6C4"/><rect x="16" y="84" width="86" height="20" fill="#5F8FC9"/>
    <path d="M59 84v20" stroke="#3E6BA3" stroke-width="2"/><path d="M50 92v5M68 92v5" stroke="#FBE6C4" stroke-width="2.6" stroke-linecap="round"/><rect x="22" y="64" width="9" height="14" rx="3" fill="#E39AA9"/>
    <path d="M26 64v-5h5" fill="none" stroke="#FBE6C4" stroke-width="2.4"/><g transform="translate(95 72) scale(0.55)"><path d="M0 0C-3-10-12-13-14-22C-5-21 0-14 0-4C-1-16 1-25 8-31C12-20 7-10 1-3C5-11 11-14 16-14C14-6 8-1 0 0Z" fill="#6FA982"/>
    <path d="M-8-1H9L6 13H-5Z" fill="#E9B08A"/></g>`),
  boiler: P("Water boiler", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M30 92v12M56 92v12" stroke="#E9B08A" stroke-width="5"/><rect x="16" y="14" width="54" height="80" rx="20" fill="#FBEBD3"/>
    <path d="M50 14a20 20 0 0 1 20 20v40a20 20 0 0 1-20 20c8-5 10-12 10-20V34c0-8-2-15-10-20Z" fill="#E8C9A2"/><circle cx="38" cy="40" r="12" fill="#5B2E2B"/><path d="M38 31c5 6 7 8 7 12a7 7 0 0 1-14 0c0-4 4-5 7-12Z" fill="#F08A48"/>
    <path d="M38 39c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 2-3 3-6Z" fill="#FFE09A"/><rect x="27" y="64" width="22" height="7" rx="3.5" fill="#5B2E2B"/><circle cx="31" cy="67.5" r="2" fill="#8FE0B4" class="glow"/>
    <path d="M70 82h22V62" fill="none" stroke="#E39A6A" stroke-width="5" stroke-linejoin="round"/><path d="M80 62h24" stroke="#E39A6A" stroke-width="5" stroke-linecap="round"/><path d="M84 52c-5-6 5-9 0-16M93 52c-5-6 5-9 0-16M102 52c-5-6 5-9 0-16" fill="none" stroke="#FFD0A0" stroke-width="3" stroke-linecap="round" class="glow"/>
    <circle cx="40" cy="42" r="34" fill="#FFB36A" class="wash"/>`),
  basement: P("Storage / basement", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M34 0V14" stroke="#E8D3B0" stroke-width="1.5"/><path d="M23 25a11 11 0 0 1 22 0Z" fill="#F3B45C"/>
    <path d="M23 25H45L65 73H3Z" fill="#FFD98A" class="cone"/><ellipse cx="34" cy="25" rx="8" ry="3.5" fill="#FFF1C9" class="glow"/><rect x="56" y="18" width="56" height="86" rx="3" fill="#C98B62"/>
    <path d="M61 23h46v20H61ZM61 48h46v22H61ZM61 75h46v25H61Z" fill="#4A3440"/><rect x="65" y="29" width="17" height="14" rx="2" fill="#F0BE85"/><path d="M71 29h5v5h-5Z" fill="#D9774A"/>
    <rect x="87" y="26" width="8" height="17" rx="2" fill="#8FD0C3"/><rect x="97" y="30" width="7" height="13" rx="2" fill="#E39AA9"/><rect x="66" y="54" width="14" height="16" rx="3" fill="#8E9FD6"/>
    <rect x="84" y="57" width="20" height="13" rx="2" fill="#F0BE85"/><path d="M91 57h5v5h-5Z" fill="#D9774A"/><rect x="65" y="82" width="38" height="18" rx="2" fill="#6DB9AE"/>
    <path d="M78 88h12" stroke="#FBE6C4" stroke-width="3" stroke-linecap="round"/><rect x="10" y="80" width="34" height="24" rx="3" fill="#E0A566"/><path d="M23 80h8v9h-8Z" fill="#B97B42"/>
    <rect x="16" y="62" width="24" height="18" rx="3" fill="#F0BE85"/><path d="M25 62h6v7h-6Z" fill="#D9774A"/>`),
  gym: P("Gym", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><rect x="10" y="12" width="46" height="46" rx="5" fill="#A9D3E6"/><path d="M18 46L44 18M30 52L52 28" stroke="#E6F5FB" stroke-width="4" stroke-linecap="round"/>
    <circle cx="34" cy="82" r="21" fill="#E2694A"/><path d="M15 74c12 7 26 7 38 0M14 88c12 7 28 7 40 0" fill="none" stroke="#F29A78" stroke-width="2.5"/><path d="M66 38v66M108 38v66" stroke="#C6CFE8" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 50h58" stroke="#FBE6C4" stroke-width="4" stroke-linecap="round"/><rect x="66" y="36" width="7" height="28" rx="3" fill="#F3B45C"/><rect x="101" y="36" width="7" height="28" rx="3" fill="#F3B45C"/>
    <rect x="60" y="41" width="6" height="18" rx="3" fill="#D9774A"/><rect x="108" y="41" width="6" height="18" rx="3" fill="#D9774A"/><path d="M80 86v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#8E9FD6" stroke-width="4.5"/>
    <circle cx="88" cy="93" r="11.5" fill="#8E9FD6"/><circle cx="88" cy="93" r="4.5" fill="#FBE6C4"/><circle cx="60" cy="52" r="50" fill="#FFD98A" class="wash"/>`),
  pool: P("Pool and garden", 200, svg`
    <circle cx="150" cy="30" r="15" fill="#FBE3AE"/><path d="M4 12Q50 34 100 14T196 12" fill="none" stroke="#E8D3B0" stroke-width="1.5"/><circle cx="26" cy="23" r="9" fill="#FFD98A" class="cone"/>
    <circle cx="26" cy="23" r="3.4" fill="#C9A66B"/><circle cx="26" cy="23" r="3.4" fill="#FFF1C9" class="glow"/><circle cx="54" cy="26" r="9" fill="#FFD98A" class="cone"/>
    <circle cx="54" cy="26" r="3.4" fill="#C9A66B"/><circle cx="54" cy="26" r="3.4" fill="#FFF1C9" class="glow"/><circle cx="82" cy="22" r="9" fill="#FFD98A" class="cone"/>
    <circle cx="82" cy="22" r="3.4" fill="#C9A66B"/><circle cx="82" cy="22" r="3.4" fill="#FFF1C9" class="glow"/><circle cx="114" cy="14" r="9" fill="#FFD98A" class="cone"/>
    <circle cx="114" cy="14" r="3.4" fill="#C9A66B"/><circle cx="114" cy="14" r="3.4" fill="#FFF1C9" class="glow"/><circle cx="146" cy="16" r="9" fill="#FFD98A" class="cone"/>
    <circle cx="146" cy="16" r="3.4" fill="#C9A66B"/><circle cx="146" cy="16" r="3.4" fill="#FFF1C9" class="glow"/><circle cx="176" cy="15" r="9" fill="#FFD98A" class="cone"/>
    <circle cx="176" cy="15" r="3.4" fill="#C9A66B"/><circle cx="176" cy="15" r="3.4" fill="#FFF1C9" class="glow"/><path d="M0 76C30 58 52 70 78 64S140 54 200 70V84H0Z" fill="#3F7868"/>
    <rect x="0" y="80" width="200" height="30" fill="#E3B98A"/><path d="M52 86H188L200 110H36Z" fill="#FBE6C4"/><path d="M58 89H183L195 110H44Z" fill="#3FA4C4"/>
    <path d="M72 96q8-4 16 0t16 0M116 102q8-4 16 0t16 0M136 94q7-3 14 0" fill="none" stroke="#C5EEF6" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="120" cy="98" rx="42" ry="9" fill="#D8FBFF" class="cone"/><path d="M160 98V76a6 6 0 0 1 12 0M174 98V76a6 6 0 0 1 12 0M160 86h14" fill="none" stroke="#F4FBFC" stroke-width="3" stroke-linecap="round"/>
    <path d="M27 82V44" stroke="#C98B62" stroke-width="4"/><path d="M2 48a25 21 0 0 1 50 0Z" fill="#E2694A"/><path d="M15 48a12 21 0 0 1 24 0Z" fill="#FBE6C4"/>
    <path d="M8 84h32l12-14" fill="none" stroke="#8FD0C3" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 87v9M38 87v9" stroke="#FBE6C4" stroke-width="3" stroke-linecap="round"/>`),
  night: P("Good night", 120, svg`
    <path d="M20 16l2.2 5.8 5.8 2.2-5.8 2.2-2.2 5.8-2.2-5.8-5.8-2.2 5.8-2.2Z" fill="#FFF1C9"/><path d="M100 14l1.7 4.3 4.3 1.7-4.3 1.7-1.7 4.3-1.7-4.3-4.3-1.7 4.3-1.7Z" fill="#FFF1C9"/>
    <path d="M104 50l2.2 5.8 5.8 2.2-5.8 2.2-2.2 5.8-2.2-5.8-5.8-2.2 5.8-2.2Z" fill="#FFF1C9"/><path d="M74 12a40 40 0 1 0 22 58A34 34 0 0 1 74 12Z" fill="#FBE3AE"/>
    <path d="M42 48q4 4 8 0M58 60q4 4 8 0" fill="none" stroke="#8E6B3A" stroke-width="2.4" stroke-linecap="round"/><path d="M50 68q5 4 9 1" fill="none" stroke="#8E6B3A" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M82 40h9l-9 10h9" fill="none" stroke="#BDB0FA" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18 106a13 13 0 0 1 4-25 18 18 0 0 1 33-3 15 15 0 0 1 25 7 11 11 0 0 1 14 10 10 10 0 0 1-4 11Z" fill="#8E9FD6"/><path d="M50 106a10 10 0 0 1 6-18 13 13 0 0 1 22 0 9 9 0 0 1 14 5 8 8 0 0 1 2 13Z" fill="#C6CFE8"/>`),
  leaving: P("Leaving home", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><rect x="8" y="10" width="44" height="92" rx="4" fill="#F0BE85"/><rect x="13" y="15" width="34" height="87" fill="#2E5364"/>
    <circle cx="34" cy="34" r="8" fill="#FBE3AE"/><path d="M13 82c10-10 22-8 34-2v22H13Z" fill="#6FA982"/><path d="M13 15l22 8v84l-22-5Z" fill="#B65A38"/><path d="M17 26l13 4v24l-13-2ZM17 62l13 2v28l-13-3Z" fill="#9A472B"/>
    <circle cx="31" cy="61" r="2.6" fill="#FBE6C4"/><path d="M76 58v-8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v8" fill="none" stroke="#FBE6C4" stroke-width="4"/><rect x="60" y="58" width="52" height="42" rx="7" fill="#6E8FE0"/>
    <path d="M72 58v42M100 58v42" stroke="#4E6CBF" stroke-width="4"/><path d="M70 102h6M96 102h6" stroke="#3A2630" stroke-width="5" stroke-linecap="round"/>`),
  sunrise: P("Good morning", 120, svg`
    <rect x="14" y="10" width="92" height="84" rx="6" fill="#FBE6C4"/><rect x="20" y="16" width="80" height="72" fill="#8CC5EA"/>
    <path d="M60 26v-6M37 35l-4-4M83 35l4-4M28 58h-6M92 58h6" stroke="#FFE9A8" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="22" fill="#FFC45E"/><circle cx="60" cy="60" r="15" fill="#FFE09A"/>
    <path d="M20 70c14-12 26-2 40-4s26-8 40 2v20H20Z" fill="#6FA982"/><path d="M60 16v72" stroke="#FBE6C4" stroke-width="3"/><path d="M12 12h26c0 26-6 44-24 52ZM108 12H82c0 26 6 44 24 52Z" fill="#E39AA9"/>
    <path d="M14 62c-2 12-2 22 0 34h8c2-12 0-24-6-34ZM106 62c2 12 2 22 0 34h-8c-2-12 0-24 6-34Z" fill="#E39AA9"/><path d="M6 11h108" stroke="#C98B62" stroke-width="5" stroke-linecap="round"/>
    <path d="M10 97h100" stroke="#E9B08A" stroke-width="6" stroke-linecap="round"/>`),
  lamps: P("Lamps", 120, svg`
    <path d="M24 0V22" stroke="#E8D3B0" stroke-width="1.8"/><path d="M11 36a13 14 0 0 1 26 0Z" fill="#E2694A"/><path d="M11 36H37L49 72H-1Z" fill="#FFD98A" class="cone"/><circle cx="24" cy="38" r="6" fill="#C9A66B"/>
    <circle cx="24" cy="38" r="6" fill="#FFF1C9" class="glow"/><path d="M60 0V44" stroke="#E8D3B0" stroke-width="1.8"/><path d="M47 58a13 14 0 0 1 26 0Z" fill="#F3B45C"/><path d="M47 58H73L85 94H35Z" fill="#FFD98A" class="cone"/>
    <circle cx="60" cy="60" r="6" fill="#C9A66B"/><circle cx="60" cy="60" r="6" fill="#FFF1C9" class="glow"/><path d="M96 0V16" stroke="#E8D3B0" stroke-width="1.8"/><path d="M83 30a13 14 0 0 1 26 0Z" fill="#6DB9AE"/>
    <path d="M83 30H109L121 66H71Z" fill="#FFD98A" class="cone"/><circle cx="96" cy="32" r="6" fill="#C9A66B"/><circle cx="96" cy="32" r="6" fill="#FFF1C9" class="glow"/>`),
  ac: P("Air conditioner", 120, svg`
    <rect x="10" y="18" width="100" height="34" rx="9" fill="#F4FBFC"/><path d="M10 40h100v3a9 9 0 0 1-9 9H19a9 9 0 0 1-9-9Z" fill="#C9DCE8"/><path d="M22 46h76" stroke="#7E9BB5" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M20 28h30" stroke="#DCE7EA" stroke-width="3" stroke-linecap="round"/><circle cx="98" cy="28" r="2.6" fill="#8FA3B5"/><circle cx="98" cy="28" r="2.6" fill="#6BE3A4" class="glow"/>
    <path d="M32 62c-6 8 6 14 0 24M60 62c-6 10 6 18 0 32M88 62c-6 8 6 14 0 24" fill="none" stroke="#5E86A8" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M32 62c-6 8 6 14 0 24M60 62c-6 10 6 18 0 32M88 62c-6 8 6 14 0 24" fill="none" stroke="#A9E1FF" stroke-width="4.5" stroke-linecap="round" class="glow"/>`),
  ac_kids: P("Air conditioner (kids)", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><rect x="10" y="8" width="100" height="34" rx="9" fill="#F4FBFC"/>
    <path d="M10 30h100v3a9 9 0 0 1-9 9H19a9 9 0 0 1-9-9Z" fill="#C9DCE8"/><path d="M22 36h76" stroke="#7E9BB5" stroke-width="3.5" stroke-linecap="round"/><path d="M20 18h30" stroke="#DCE7EA" stroke-width="3" stroke-linecap="round"/>
    <circle cx="98" cy="18" r="2.6" fill="#8FA3B5"/><circle cx="98" cy="18" r="2.6" fill="#6BE3A4" class="glow"/>
    <path d="M36 50c-4 6 4 10 0 17M84 50c-4 6 4 10 0 17" fill="none" stroke="#8FC4E6" stroke-width="4" stroke-linecap="round"/><rect x="18" y="78" width="25" height="25" rx="4" fill="#8E7BE0"/>
    <circle cx="30.5" cy="90.5" r="6" fill="#FBE6C4"/><rect x="47" y="78" width="25" height="25" rx="4" fill="#E2694A"/><path d="M59.5 83.5l7 13h-14Z" fill="#FBE6C4"/><rect x="33" y="53" width="25" height="25" rx="4" fill="#F3B45C"/>
    <path d="M39.5 59.5h12v12h-12Z" fill="#FBE6C4"/><circle cx="93" cy="89" r="14" fill="#6DB9AE"/><path d="M80 85q13 8 26 0" fill="none" stroke="#FBE6C4" stroke-width="4"/>`),
  ac_off: P("Air conditioner, asleep", 120, svg`
    <rect x="10" y="44" width="100" height="34" rx="9" fill="#F4FBFC"/><path d="M10 66h100v3a9 9 0 0 1-9 9H19a9 9 0 0 1-9-9Z" fill="#C9DCE8"/><path d="M22 72h76" stroke="#7E9BB5" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M20 54h30" stroke="#DCE7EA" stroke-width="3" stroke-linecap="round"/><circle cx="98" cy="54" r="2.6" fill="#8FA3B5"/><circle cx="98" cy="54" r="2.6" fill="#6BE3A4" class="glow"/>
    <path d="M34 92v6M60 92v8M86 92v6" stroke="#7E9BB5" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 24h12L58 38h12M78 6h15L78 24h15M44 34h7l-7 7h7" fill="none" stroke="#BDB0FA" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
  shutters: P("Shutters", 120, svg`
    <rect x="12" y="12" width="96" height="86" rx="5" fill="#FBE6C4"/><rect x="19" y="20" width="82" height="72" fill="#29486A"/><circle cx="82" cy="72" r="7" fill="#FBE3AE"/>
    <path d="M19 86c16-12 28 0 42-5s26-4 40 1v10H19Z" fill="#4C8577"/><rect x="19" y="18" width="82" height="44" fill="#A9BBCB"/><path d="M19 26h82M19 35h82M19 44h82M19 53h82" stroke="#7E93A8" stroke-width="2.6"/>
    <rect x="17" y="60" width="86" height="6" rx="3" fill="#DCE7EA"/><rect x="8" y="6" width="104" height="15" rx="6" fill="#E9B08A"/><path d="M8 100h104" stroke="#E9B08A" stroke-width="7" stroke-linecap="round"/>`),
  floor_basement: P("House, basement lit", 120, svg`
    <path d="M2 82H118" stroke="#6FA982" stroke-width="5" stroke-linecap="round"/><path d="M10 40L60 6L110 40Z" fill="#C9583F"/><rect x="18" y="38" width="84" height="68" rx="3" fill="#FBE6C4"/>
    <rect x="22" y="40" width="76" height="18" rx="2" fill="#6F83B5"/><rect x="22" y="62" width="76" height="18" rx="2" fill="#6F83B5"/><rect x="22" y="84" width="76" height="18" rx="2" fill="#F6A95B"/>
    <rect x="22" y="84" width="76" height="18" rx="2" fill="#FFE09A" class="shade"/><path d="M34 58V48M34 54h20v4M66 58V46h12v12M66 52h12" fill="none" stroke="#33416B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M32 80V70h10v10M56 80v-6h28v6M56 74v-4h28v4" fill="none" stroke="#33416B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30 102V92h12v10M42 102v-6h10v6M70 102V88h18v14M70 95h18" fill="none" stroke="#8E4660" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
  floor_entrance: P("House, ground floor lit", 120, svg`
    <path d="M2 82H118" stroke="#6FA982" stroke-width="5" stroke-linecap="round"/><path d="M10 40L60 6L110 40Z" fill="#C9583F"/><rect x="18" y="38" width="84" height="68" rx="3" fill="#FBE6C4"/>
    <rect x="22" y="40" width="76" height="18" rx="2" fill="#6F83B5"/><rect x="22" y="62" width="76" height="18" rx="2" fill="#F6A95B"/><rect x="22" y="62" width="76" height="18" rx="2" fill="#FFE09A" class="shade"/>
    <rect x="22" y="84" width="76" height="18" rx="2" fill="#4A5A86"/><path d="M34 58V48M34 54h20v4M66 58V46h12v12M66 52h12" fill="none" stroke="#33416B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M32 80V70h10v10M56 80v-6h28v6M56 74v-4h28v4" fill="none" stroke="#8E4660" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30 102V92h12v10M42 102v-6h10v6M70 102V88h18v14M70 95h18" fill="none" stroke="#33416B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
  floor_bedrooms: P("House, upper floor lit", 120, svg`
    <path d="M2 82H118" stroke="#6FA982" stroke-width="5" stroke-linecap="round"/><path d="M10 40L60 6L110 40Z" fill="#C9583F"/><rect x="18" y="38" width="84" height="68" rx="3" fill="#FBE6C4"/>
    <rect x="22" y="40" width="76" height="18" rx="2" fill="#F6A95B"/><rect x="22" y="40" width="76" height="18" rx="2" fill="#FFE09A" class="shade"/><rect x="22" y="62" width="76" height="18" rx="2" fill="#6F83B5"/>
    <rect x="22" y="84" width="76" height="18" rx="2" fill="#4A5A86"/><path d="M34 58V48M34 54h20v4M66 58V46h12v12M66 52h12" fill="none" stroke="#8E4660" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M32 80V70h10v10M56 80v-6h28v6M56 74v-4h28v4" fill="none" stroke="#33416B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30 102V92h12v10M42 102v-6h10v6M70 102V88h18v14M70 95h18" fill="none" stroke="#33416B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
  garden: P("Garden", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M42 104V62" stroke="#B97850" stroke-width="8" stroke-linecap="round"/>
    <path d="M42 80l12-12" stroke="#B97850" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="46" r="18" fill="#4C8577"/><circle cx="60" cy="46" r="18" fill="#5C9A80"/><circle cx="42" cy="28" r="22" fill="#6FA982"/>
    <circle cx="34" cy="24" r="3.4" fill="#F29A78"/><circle cx="52" cy="38" r="3.4" fill="#F29A78"/><circle cx="22" cy="48" r="3.4" fill="#F29A78"/><circle cx="94" cy="54" r="24" fill="#FFD98A" class="cone"/>
    <path d="M94 104V64" stroke="#C6CFE8" stroke-width="4"/><path d="M84 46h20l-3 18H87Z" fill="#F3B45C"/><path d="M84 46h20l-3 18H87Z" fill="#FFF1C9" class="shade"/><path d="M81 46l13-10 13 10Z" fill="#C6CFE8"/>
    <path d="M68 104c0-8 4-10 6-14 2 4 6 6 6 14Z" fill="#6FA982"/>`),
  heater: P("Heater", 120, svg`
    <path d="M4 104H114" stroke="#0B1020" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>
    <path d="M36 34c-6-7 6-11 0-20M60 34c-6-7 6-11 0-20M84 34c-6-7 6-11 0-20" fill="none" stroke="#9A6A5A" stroke-width="4" stroke-linecap="round"/>
    <path d="M36 34c-6-7 6-11 0-20M60 34c-6-7 6-11 0-20M84 34c-6-7 6-11 0-20" fill="none" stroke="#FFB36A" stroke-width="4" stroke-linecap="round" class="glow"/>
    <path d="M14 54h92M14 86h92" stroke="#E8C9A2" stroke-width="6" stroke-linecap="round"/><path d="M26 48v44M43 48v44M60 48v44M77 48v44M94 48v44" stroke="#FBEBD3" stroke-width="12" stroke-linecap="round"/>
    <path d="M26 96v8M94 96v8" stroke="#C98B62" stroke-width="5"/><circle cx="60" cy="68" r="46" fill="#FFB36A" class="wash"/>`),
  towels: P("Towel warmer", 120, svg`
    <path d="M20 8v96M100 8v96" stroke="#DCE7EA" stroke-width="6" stroke-linecap="round"/><path d="M20 18h80M20 36h80M20 54h80M20 72h80M20 90h80" stroke="#A9BBCB" stroke-width="5"/><path d="M28 14h32v52H28Z" fill="#E39AA9"/>
    <path d="M28 52h32v5H28Z" fill="#FBE6C4"/><path d="M66 32h26v50H66Z" fill="#6DB9AE"/><path d="M66 68h26v5H66Z" fill="#FBE6C4"/><path d="M28 14h32v5H28ZM66 32h26v5H66Z" fill="#fff" fill-opacity=".3"/>
    <circle cx="60" cy="54" r="50" fill="#FFB36A" class="wash"/>`),
} satisfies Record<string, Picture>;

export type PictureName = keyof typeof PICTURES;
/** `house` is a whole scene with a sky, for the title banner; the rest are objects for any card. */
export type TitlePicture = PictureName | "house";
export const isPicture = (v: unknown): v is PictureName => typeof v === "string" && Object.hasOwn(PICTURES, v);

export const pictureSvg = (name: PictureName) => {
  const { width, art } = PICTURES[name];
  return html`<svg class="pic" viewBox="0 0 ${width} 110" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${art}</svg>`;
};

interface PictureConfig { picture?: unknown; picture_image?: string; picture_image_on?: string }

/** A built-in picture, else the user's own image; undefined when the card has neither. */
export function pictureFor(c: PictureConfig, lit: boolean): TemplateResult | undefined {
  if (isPicture(c.picture)) return pictureSvg(c.picture);
  if (!c.picture_image) return undefined;
  // Both versions stay in the page, so switching the light fades between them without a loading gap.
  return c.picture_image_on
    ? html`<img class="pic own plain ${lit ? "out" : ""}" src=${c.picture_image} alt="" draggable="false" />
        <img class="pic own plain ${lit ? "" : "out"}" src=${c.picture_image_on} alt="" draggable="false" />`
    : html`<img class="pic own" src=${c.picture_image} alt="" draggable="false" />`;
}
export const hasPicture = (c: PictureConfig) => isPicture(c.picture) || !!c.picture_image;

const STARS: [number, number][] = [[18, 18], [52, 34], [92, 12], [176, 26], [206, 10], [238, 38], [272, 16], [312, 30], [352, 14], [420, 30], [488, 12], [560, 34], [636, 18], [712, 28]];
const pine = (x: number, y: number, s: number) => svg`
  <g transform="translate(${x} ${y}) scale(${s})"><path class="trunk" d="M-3 0H3V12H-3Z"/><path class="pine" d="M0-58L16-32H9L21-12H12L24 4H-24L-12-12H-21L-9-32H-16Z"/></g>`;

const stars = (n: number, opacity: number) => svg`${STARS.slice(0, n).map(([x, y]) => svg`<circle cx=${x} cy=${y} r="1.3" fill="#fff" opacity=${opacity}/>`)}`;
const cloud = (x: number, y: number, s: number, fill: string) => svg`
  <g transform="translate(${x} ${y}) scale(${s})" fill=${fill}><ellipse rx="24" ry="7"/><circle cx="-7" cy="-5" r="9"/><circle cx="7" cy="-4" r="7"/></g>`;

const SKY: Record<DayPart, TemplateResult> = {
  morning: svg`<circle cx="42" cy="80" r="46" fill="#FFD9A0" opacity=".28"/><circle cx="42" cy="80" r="33" fill="#FFD9A0" opacity=".4"/><circle cx="42" cy="80" r="21" fill="#FFE3A3"/>
    ${cloud(190, 28, 0.9, "#F7C4B4")}${cloud(400, 22, 1.1, "#D9A3B4")}
    <path d="M150 50q4-5 8 0q4-5 8 0M172 60q3-4 6 0q3-4 6 0" fill="none" stroke="#3B3F73" stroke-width="1.8" stroke-linecap="round"/>`,
  noon: svg`<path d="M42 4v-6M42 60v8M14 32H6M70 32h8M22 12l-5-5M62 12l5-5M22 52l-5 5M62 52l5 5" stroke="#FFE08A" stroke-width="3" stroke-linecap="round"/>
    <circle cx="42" cy="32" r="26" fill="#FFE9A8" opacity=".35"/><circle cx="42" cy="32" r="17" fill="#FFD56B"/>${cloud(186, 34, 0.9, "#ffffffbf")}${cloud(420, 26, 1.2, "#ffffff80")}`,
  afternoon: svg`<circle cx="40" cy="56" r="38" fill="#FFCB73" opacity=".3"/><circle cx="40" cy="56" r="27" fill="#FFCB73" opacity=".4"/><circle cx="40" cy="56" r="18" fill="#FFB648"/>
    ${cloud(192, 30, 0.9, "#FBD9A8")}${cloud(410, 24, 1.1, "#E9BE97")}`,
  evening: svg`${stars(6, 0.6)}<path d="M44 20a17 17 0 1 0 14 26A15 15 0 0 1 44 20Z" fill="#FBE3AE"/>${cloud(200, 40, 1, "#8A5A8C")}${cloud(430, 30, 1.2, "#6A4C88")}`,
  night: svg`${stars(STARS.length, 0.8)}
    <circle cx="42" cy="36" r="17" fill="#FBE3AE"/><circle cx="36" cy="31" r="3" fill="#E9CB8C"/><circle cx="48" cy="41" r="4" fill="#E9CB8C"/>`,
};

/** The house at the end of the path, under the sky of that part of the day. Drawn for RTL (house on the left). */
export const houseScene = (part: DayPart) => html`
  <svg class="scene ${part}" viewBox="0 0 760 150" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
    ${SKY[part]}
    <path class="hill-back" d="M0 104C60 74 120 92 180 84S310 70 380 96S560 60 640 84S730 92 760 84V150H0Z"/>
    <path class="hill" d="M0 122C70 98 150 112 220 112S330 104 380 118S560 96 640 112S740 116 760 110V150H0Z"/>
    ${pine(20, 118, 0.9)}${pine(172, 114, 0.8)}${pine(196, 118, 0.55)}${pine(700, 114, 0.7)}
    <path d="M58 72H142V122H58Z" fill="#F0BE85"/><path d="M106 72H142V122H106Z" fill="#DDA468"/>
    <path d="M120 40H131V62H120Z" fill="#B65A38"/>
    <path d="M48 76L98 36L152 76L145 83L98 48L55 83Z" fill="#C9583F"/>
    <path d="M90 122V96a9 9 0 0 1 18 0V122Z" fill="#7A3B2C"/><circle cx="103" cy="110" r="1.6" fill="#FBE6C4"/>
    <path class="window" d="M66 88H82V104H66ZM118 88H134V104H118ZM92 62H105V75H92Z"/>
    <path d="M74 88V104M66 96H82M126 88V104M118 96H134M98.5 62V75" stroke="#B65A38" stroke-width="1.8"/>
    <path class="path" d="M90 122H108C116 132 134 138 160 150H104C100 140 92 132 90 122Z"/>
    <circle class="bush" cx="62" cy="122" r="8"/><circle class="bush" cx="74" cy="124" r="6"/><circle class="bush" cx="136" cy="122" r="8"/>
  </svg>`;
