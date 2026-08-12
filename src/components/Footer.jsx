import { site } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>Built with React, Vite & framer-motion</span>
      </div>
    </footer>
  )
}
