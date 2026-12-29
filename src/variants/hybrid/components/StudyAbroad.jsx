import React, { useState } from 'react';
import AsciiCanvas from '../ascii/AsciiCanvas';
import { usa, uk } from '../ascii/country';

const MAPS = { usa, uk };

function Place({ map, country, school, city }) {
  const [on, setOn] = useState(false);
  return (
    <li
      className="abroad__card card"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOn(false)}
      onClick={(e) => e.nativeEvent.pointerType !== 'mouse' && setOn((v) => !v)}
    >
      <AsciiCanvas className="abroad__map" scene={MAPS[map]} live={{ on }} size={7} />
      <p className="meta"><span className="pill">{country}</span><span>{city}</span></p>
      <p className="abroad__school">{school}</p>
    </li>
  );
}

// The two universities abroad, each on a map of its country.
export default function StudyAbroad({ places }) {
  return <ul className="abroad">{places.map((p) => <Place key={p.map} {...p} />)}</ul>;
}
