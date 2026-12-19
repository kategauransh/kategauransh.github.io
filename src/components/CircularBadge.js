export default function CircularBadge() {
  return (
    <div className="badge" aria-hidden="true">
      <svg className="badgeSpin" viewBox="0 0 132 132" width="132" height="132">
        <defs>
          <path d="M66,66 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" id="badgeCircle" />
        </defs>
        <text fontSize="11.5" letterSpacing="2.4" fill="currentColor" fontWeight="600">
          <textPath href="#badgeCircle" startOffset="0">
            PRODUCT ASSOCIATE · FULL-STACK BUILDER · PUNE ·
          </textPath>
        </text>
      </svg>
      <span className="badgeCenter">GK</span>
    </div>
  );
}
