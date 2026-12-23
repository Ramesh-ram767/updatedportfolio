/*
 * From Uiverse.io by Smit-Prajapati - https://uiverse.io/Smit-Prajapati/smart-liger-5
 * MIT License, Copyright (c) Smit-Prajapati (Smit Prajapati)
 */

export function LigerCard3D({
  title = 'UIVERSE (3D UI)',
  text = 'Create, share, and use beautiful custom elements made with CSS',
  actionLabel = 'View more',
  onAction,
  logoIcon,
  socialLinks = [],
  className = '',
}) {
  return (
    <div className={`uiverse-liger-parent ${className}`}>
      <div className="uiverse-liger-card">
        <div className="uiverse-liger-logo" aria-hidden="true">
          <span className="uiverse-liger-circle uiverse-liger-circle1" />
          <span className="uiverse-liger-circle uiverse-liger-circle2" />
          <span className="uiverse-liger-circle uiverse-liger-circle3" />
          <span className="uiverse-liger-circle uiverse-liger-circle4" />
          <span className="uiverse-liger-circle uiverse-liger-circle5">
            {logoIcon ? (
              logoIcon
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29.667 31.69" className="uiverse-liger-circle5-svg">
                <path d="M12.827,1.628A1.561,1.561,0,0,1,14.31,0h2.964a1.561,1.561,0,0,1,1.483,1.628v11.9a9.252,9.252,0,0,1-2.432,6.852q-2.432,2.409-6.963,2.409T2.4,20.452Q0,18.094,0,13.669V1.628A1.561,1.561,0,0,1,1.483,0h2.98A1.561,1.561,0,0,1,5.947,1.628V13.191a5.635,5.635,0,0,0,.85,3.451,3.153,3.153,0,0,0,2.632,1.094,3.032,3.032,0,0,0,2.582-1.076,5.836,5.836,0,0,0,.816-3.486Z" />
                <path d="M75.207,20.857a1.561,1.561,0,0,1-1.483,1.628h-2.98a1.561,1.561,0,0,1-1.483-1.628V1.628A1.561,1.561,0,0,1,70.743,0h2.98a1.561,1.561,0,0,1,1.483,1.628Z" transform="translate(-45.91 0)" />
                <path d="M0,80.018A1.561,1.561,0,0,1,1.483,78.39h26.7a1.561,1.561,0,0,1,1.483,1.628v2.006a1.561,1.561,0,0,1-1.483,1.628H1.483A1.561,1.561,0,0,1,0,82.025Z" transform="translate(0 -51.963)" />
              </svg>
            )}
          </span>
        </div>

        <div className="uiverse-liger-glass" aria-hidden="true" />

        <div className="uiverse-liger-content">
          <span className="uiverse-liger-title">{title}</span>
          <span className="uiverse-liger-text">{text}</span>
        </div>

        <div className="uiverse-liger-bottom">
          <div className="uiverse-liger-socials">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="uiverse-liger-social-btn"
              >
                {item.icon}
              </a>
            ))}
          </div>

          <div className="uiverse-liger-view-more">
            <button
              type="button"
              onClick={onAction}
              className="uiverse-liger-view-more-btn"
            >
              {actionLabel}
            </button>
            <svg className="uiverse-liger-view-more-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
