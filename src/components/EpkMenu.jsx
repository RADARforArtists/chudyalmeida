import { ChevronIcon, DownloadIcon, ExternalIcon } from './Icons.jsx';

export const EPK_HTML_PATH = '/downloads/chudy-almeida-epk.html';
export const EPK_PDF_PATH = '/downloads/chudy-almeida-epk.pdf';

function closeMenu(event) {
  event.currentTarget.closest('details')?.removeAttribute('open');
}

export function EpkMenu({ compact = false }) {
  return (
    <details className={`epk-menu${compact ? ' epk-menu--compact' : ''}`}>
      <summary className="btn epk-menu__trigger">
        <span>Get the EPK</span>
        <ChevronIcon />
      </summary>
      <div className="epk-menu__options" role="menu" aria-label="EPK formats">
        <a href={EPK_PDF_PATH} download onClick={closeMenu} role="menuitem">
          Download PDF <DownloadIcon />
        </a>
        <a href={EPK_HTML_PATH} download onClick={closeMenu} role="menuitem">
          Download HTML <DownloadIcon />
        </a>
        <a href={EPK_HTML_PATH} target="_blank" rel="noopener noreferrer" onClick={closeMenu} role="menuitem">
          Open HTML in new page <ExternalIcon />
        </a>
      </div>
    </details>
  );
}
