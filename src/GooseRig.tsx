const InkStroke = { stroke: '#13130f', strokeWidth: 10, strokeLinejoin: 'round' as const }

export function GooseRig() {
  return (
    <svg className="goose-svg" viewBox="0 0 760 700" aria-label="A furious Canadian goose">
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#b89367" />
          <stop offset=".52" stopColor="#765337" />
          <stop offset="1" stopColor="#3c291d" />
        </linearGradient>
        <linearGradient id="black" x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#36362f" />
          <stop offset="1" stopColor="#080907" />
        </linearGradient>
        <linearGradient id="bill" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffbc43" />
          <stop offset="1" stopColor="#ed5d19" />
        </linearGradient>
        <filter id="ink">
          <feTurbulence baseFrequency=".025" numOctaves="2" seed="9" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" />
        </filter>
        <filter id="goose-shadow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>

      <ellipse className="goose-shadow" cx="380" cy="635" rx="195" ry="25" fill="#090b08" opacity=".38" filter="url(#goose-shadow)" />

      <g className="leg leg-back" style={{ transformOrigin: '390px 520px' }}>
        <path d="M410 510 Q407 570 423 618" fill="none" stroke="#d97820" strokeWidth="18" strokeLinecap="round" />
        <path d="M423 615 Q393 628 369 645 M425 616 Q435 638 466 649 M423 616 Q416 645 424 659" fill="none" stroke="#d97820" strokeWidth="13" strokeLinecap="round" />
      </g>
      <g className="leg leg-front" style={{ transformOrigin: '310px 520px' }}>
        <path d="M320 510 Q309 572 319 619" fill="none" stroke="#f39b28" strokeWidth="19" strokeLinecap="round" />
        <path d="M319 616 Q287 629 262 646 M321 616 Q337 639 365 647 M320 616 Q312 648 320 660" fill="none" stroke="#f39b28" strokeWidth="13" strokeLinecap="round" />
      </g>

      <g className="body-bone">
        <path d="M189 429 Q226 338 349 332 Q492 312 580 397 Q631 451 577 524 Q515 592 371 580 Q233 586 181 516 Q153 478 189 429Z" fill="url(#body)" {...InkStroke} />
        <path d="M205 416 Q273 369 366 375 Q286 400 220 471" fill="none" stroke="#d5b887" strokeWidth="15" strokeLinecap="round" opacity=".6" />
        <path d="M278 551 Q401 574 517 526" fill="none" stroke="#20160f" strokeWidth="14" strokeLinecap="round" opacity=".55" />
        <path d="M558 390 Q642 383 687 346 Q657 414 592 451Z" fill="#29271f" {...InkStroke} />
        <path d="M610 393 L670 367 M625 414 L683 394" stroke="#c7b080" strokeWidth="8" strokeLinecap="round" />
      </g>

      <g className="wing wing-left" style={{ transformOrigin: '285px 410px' }}>
        <path d="M295 424 Q162 331 62 206 Q183 222 326 334 Q349 366 335 411Z" fill="url(#body)" {...InkStroke} />
        <path d="M291 393 Q171 287 96 245 M278 420 Q169 352 86 315 M250 428 Q165 402 89 385" fill="none" stroke="#1a1712" strokeWidth="18" strokeLinecap="round" />
        <path d="M267 379 Q171 303 112 266 M242 401 Q158 353 106 333 M221 423 Q150 407 108 398" fill="none" stroke="#d1b588" strokeWidth="8" strokeLinecap="round" />
      </g>

      <g className="wing wing-right" style={{ transformOrigin: '470px 402px' }}>
        <path d="M463 415 Q559 277 686 189 Q650 326 521 449 Q491 459 463 415Z" fill="url(#body)" {...InkStroke} />
        <path d="M495 410 Q586 290 654 230 M510 430 Q588 352 671 303 M519 452 Q593 414 673 378" fill="none" stroke="#191611" strokeWidth="18" strokeLinecap="round" />
        <path d="M512 395 Q582 315 633 266 M532 416 Q596 363 648 332 M543 438 Q605 412 649 398" fill="none" stroke="#d1b588" strokeWidth="8" strokeLinecap="round" />
      </g>

      <g className="neck-bone" style={{ transformOrigin: '300px 410px' }}>
        <path d="M330 427 Q258 388 258 306 Q258 232 310 168 Q347 125 401 148 Q435 169 406 212 Q358 278 378 365 Q389 408 365 437Z" fill="url(#black)" {...InkStroke} />
        <path d="M279 349 Q313 374 378 361 Q390 391 366 438 Q309 426 281 397Z" fill="#f4ead7" {...InkStroke} />

        <g className="head-bone" style={{ transformOrigin: '364px 178px' }}>
          <path d="M305 187 Q294 117 360 83 Q436 56 485 115 Q516 151 482 197 Q438 237 366 223 Q325 218 305 187Z" fill="url(#black)" {...InkStroke} />
          <path d="M314 181 Q348 194 388 163 Q403 208 447 211 Q398 243 345 216Z" fill="#f5edda" stroke="#13130f" strokeWidth="8" />
          <path className="brow" d="M364 128 Q398 105 430 121" fill="none" stroke="#090a08" strokeWidth="16" strokeLinecap="round" />
          <path d="M369 133 Q397 120 419 138 Q416 170 390 174 Q368 166 369 133Z" fill="#fff6dc" stroke="#0b0b08" strokeWidth="8" />
          <ellipse className="pupil" cx="394" cy="148" rx="8" ry="12" fill="#0a0a08" />
          <circle cx="397" cy="144" r="2.6" fill="white" />

          <g className="beak-bone" style={{ transformOrigin: '450px 174px' }}>
            <path className="beak-top" d="M435 154 Q509 135 571 177 Q513 203 443 194Z" fill="url(#bill)" {...InkStroke} />
            <path className="beak-bottom" d="M443 194 Q511 188 565 182 Q526 233 453 218Z" fill="#e95f1c" {...InkStroke} />
            <path className="mouth" d="M448 192 Q516 185 563 182" fill="none" stroke="#220d09" strokeWidth="9" strokeLinecap="round" />
            <path d="M467 207 L482 193 L494 211 L508 190 L522 205" fill="#fff4d7" stroke="#17120d" strokeWidth="5" strokeLinejoin="round" />
            <ellipse cx="531" cy="169" rx="5" ry="3" fill="#76210d" />
          </g>
        </g>
      </g>

      <g className="chest-ruff" fill="#eee4cf" stroke="#171711" strokeWidth="7" strokeLinejoin="round">
        <path d="M268 389 l-29 29 38 1-19 34 41-9-3 38 36-25 16 32 24-38 31 21 3-46 31 4-25-39-65 29Z" />
      </g>
    </svg>
  )
}
