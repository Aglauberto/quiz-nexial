import { config } from '../lib/config';

export function Header() {
  return (
    <header className="site-header">
      <div className="wordmark">
        {config.logoUrl ? (
          <img src={config.logoUrl} alt="Instituto Nexial" className="logo" />
        ) : (
          <span>
            Instituto <strong>Nexial</strong>
          </span>
        )}
      </div>
    </header>
  );
}
