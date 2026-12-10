import { useMemo, useState } from 'react';
import Reveal from '@/components/common/Reveal/Reveal';
import { initials, pad2 } from '@/utils/format';
import './TeamCard.css';

function Roots({ seed }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map((k) => {
        const x = 10 + k * 14, y = 60 + ((k * 37 + seed * 11) % 30);
        return (
          <g key={k}>
            <path d={`M50 50 L${x} ${y} V95`} stroke="#0F766E" strokeWidth=".5" fill="none" opacity=".45" />
            <circle cx={x} cy="95" r="1.2" fill="#0F766E" opacity=".5" />
          </g>
        );
      })}
    </svg>
  );
}

/** Team member card: photo (or initials), name, role and a short bio. */
export default function TeamCard({ member, index }) {
  const [photoOk, setPhotoOk] = useState(Boolean(member.photo));
  const num = pad2(index + 1);
  const ini = useMemo(() => initials(member.name), [member.name]);

  return (
    <Reveal as="article" className="member" delay={(index % 4) * 70}>
      <div className="card">
        <div className="ph">
          <Roots seed={index} />
          <span className="ini" aria-hidden="true">{ini}</span>
          {photoOk && (
            <img
              src={member.photo} alt={`Portrait of ${member.name}`} loading="lazy" width="560" height="640"
              onError={() => setPhotoOk(false)}
            />
          )}
        </div>
        <div className="body">
          <span className="num">{num}</span>
          <h3>{member.name}</h3>
          <div className="roles">{member.roles.map((r) => <span key={r}>{r}</span>)}</div>
          <p className="about">{member.about}</p>
        </div>
      </div>
    </Reveal>
  );
}
