import { IPhoneDuo } from './IPhoneDuo'

const APP_STYLES = `
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #171816;
  color: #d9dbd4;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

.page {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 64px 24px 100px;
  background: #171816;
  color: #d9dbd4;
  -webkit-font-smoothing: antialiased;
}

.follow-link {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  border: 1px solid #6b6fff;
  border-radius: 999px;
  background: #6b6fff;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  transition: background-color 160ms ease, transform 160ms ease;
}

.follow-link:hover {
  background: #595dea;
  transform: translateY(-1px);
}

.follow-link:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

@media (max-width: 600px) {
  .follow-link {
    top: 16px;
    right: 16px;
  }
}
`

export default function main() {
  return (
    <>
      <style>{APP_STYLES}</style>
      <main className="page dark">
        <a
          className="follow-link"
          href="https://www.zenora-ui.in/"
          target="_blank"
          rel="noreferrer"
        >
          Follow for more <span aria-hidden="true">↗</span>
        </a>
        <IPhoneDuo />
      </main>
    </>
  )
}

