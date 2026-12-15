// Each unit is one pixel on the illustration's original grid.
export function TerminalArt() {
  return (
    <svg viewBox="0 0 160 128" fill="currentColor" shapeRendering="crispEdges"
      className="w-full max-w-[540px] justify-self-center" aria-hidden="true">
      <defs>
        <pattern id="dots" width="2" height="2" patternUnits="userSpaceOnUse">
          <path d="M0 0h1v1H0zM1 1h1v1H1z" />
        </pattern>
        <pattern id="sparse" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0h1v1H0zM2 2h1v1H2z" />
        </pattern>
        <path id="star" d="M0-6h1v4h1v1h1v1h3v1H3v1H2v1H1v4H0V3h-1V2h-1V1h-4V0h4v-1h1v-1h1z" />
        <pattern id="keys" width="5" height="4" patternUnits="userSpaceOnUse" x="24" y="102">
          <path d="M0 0h4v2H0z" />
        </pattern>
      </defs>
      <use href="#star" x="17" y="43" />
      <use href="#star" x="136" y="68" />
      <use href="#star" x="43" y="12" transform="translate(17 5) scale(.6)" />
      <path d="M18 72h2v2h-2zM143 51h2v2h-2zM128 76h2v2h-2z" />
      <path fill="url(#sparse)" d="M5 102h14v-4h12v-5h85v4h16v5h15v5h8v4h-10v5h-25v4H21v-3H9v-4H2v-6h3z" />
      {/* Cable and base */}
      <path fill="none" stroke="currentColor" strokeWidth="2" d="M39 80H24v2h-3v3h-2v6h2v3h5v2h7v9M109 87h17v-2h14v2h4v3h2v6h-2v3h-5v2h-13v5" />
      <path d="M36 85h77v10h-6v3H98v2H36z" />
      <path fill="url(#dots)" className="text-bg" d="M39 90h58v7H39z" />
      {/* Case */}
      <path d="M35 19h72v2h6v2h5v3h3v57h-2v3h-5v2h-6v2h-7v2H34v-2h-3v-3h-2V24h2v-3h4z" />
      <path className="fill-bg" d="M36 21h60v2h3v2h2v61h-2v3H35v-2h-3V25h2v-2h2z" />
      <path className="fill-bg" d="M101 22h5v1h6v2h4v2h2v54h-3v2h-5v2h-6V25h-3z" />
      <path fill="url(#dots)" d="M101 22h5v1h6v2h4v2h2v54h-3v2h-5v2h-6V25h-3z" />
      <path d="M106 62h2v17h-2zM110 61h2v17h-2zM114 60h2v17h-2zM33 83h67v1H33zM68 74h25v3H68zM38 74h5v4h-5z" />
      <path fill="url(#dots)" d="M33 84h67v4H33zM38 28h58v40H38z" />
      {/* CRT and face */}
      <path d="M40 27h52v2h3v3h2v30h-2v3h-3v2H40v-2h-3v-3h-2V32h2v-3h3z" />
      <path className="fill-bg" d="M43 31h46v1h3v3h1v24h-1v3h-3v1H43v-1h-3v-3h-1V35h1v-3h3z" />
      <path fill="url(#sparse)" d="M43 31h46v1h3v3H44v3h-3v21h-2V35h1v-3h3z" />
      <path className="terminal-eyes" d="M55 40h4v9h-4zM73 40h4v9h-4z" />
      <path d="M56 52h3v2h3v2h8v-2h3v-2h3v3h-2v2h-3v2H61v-2h-3v-2h-2z" />
      {/* Keyboard and mouse */}
      <path d="M23 97h73v3h2v4h2v4h2v4h2v6H13v-7h2v-3h2v-4h2v-3h2v-2h2z" />
      <path className="fill-bg" d="M24 99h70v3h2v4h2v4h2v2H17v-2h2v-4h2v-3h2v-2h1zM16 114h85v1H16z" />
      <path fill="url(#keys)" d="M24 101h69v4h2v4h2v2H21v-5h3z" />
      <path d="M39 110h34v2H39zM117 103h15v2h3v3h2v7h-2v2h-21v-2h-2v-7h2v-3h3z" />
      <path className="fill-bg" d="M118 105h5v3h-7v-1h2zM125 105h6v2h2v1h-8zM115 110h19v4h-19z" />
      {/* Completed task */}
      <path d="M105 5h34v2h4v4h2v23h-2v4h-4v2h-19v2h-3v2h-3v2h-3v2h-5V40h-3v-2h-3v-4h-2V11h2V7h5z" />
      <path className="fill-bg" d="M106 8h32v2h3v3h1v19h-2v3h-3v2h-19v2h-3v2h-3v2h-3v-6h-4v-2h-3V12h1v-2h3z" />
      <path d="M110 22h3v-2h2v2h2v2h2v2h2v-3h2v-2h2v-2h2v-2h2v-2h2v-2h2v2h2v2h-2v2h-2v2h-2v2h-2v2h-2v2h-2v2h-2v2h-4v-2h-2v-2h-2v-2h-2z" />
    </svg>
  )
}
