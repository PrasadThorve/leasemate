/** One-line credit footer shown at the bottom of every page. */
export function Footer() {
  return (
    <footer className="footer">
      Built with{' '}
      <span className="footer-heart" aria-label="love">
        ♥
      </span>{' '}
      by Prasad Thorve <span aria-hidden="true">·</span>{' '}
      <a href="https://prasadthorve.com" target="_blank" rel="noopener noreferrer">
        Portfolio
      </a>{' '}
      <span aria-hidden="true">·</span>{' '}
      <a href="https://github.com/PrasadThorve/leasemate" target="_blank" rel="noopener noreferrer">
        Source on GitHub
      </a>
    </footer>
  )
}
