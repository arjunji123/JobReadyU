import Logo from './Logo.jsx';
import TechIcon from './TechIcon.jsx';
import { Check, Flag } from './Icons.jsx';
import ThemeToggle from './ThemeToggle.jsx';

// Centered card on an aurora backdrop, with small product previews floating around it on wide screens.
export default function AuthShell({ children, wide }) {
  return (
    <div className="authx">
      <div className="authx-bg" aria-hidden><i /><i /><b /></div>

      <div className="floats" aria-hidden>
        <div className="float f1">
          <small>closures.js</small>
          <pre><span className="t-kw">const</span> next = <span className="t-fn">makeCounter</span>();{'\n'}<span className="t-fn">next</span>(); <span className="t-cm">// 1</span>{'\n'}<span className="t-fn">next</span>(); <span className="t-cm">// 2</span></pre>
          <em>It remembers the count</em>
        </div>
        <div className="float f2">
          <small>Quick check</small>
          <p>Which one is block scoped?</p>
          <span>var</span><span className="ok"><Check size={13} /> let</span>
        </div>
        <div className="float f3">
          <small>Full Stack roadmap</small>
          <ul>
            <li><TechIcon name="javascript" size={15} /> JavaScript <Check size={13} /></li>
            <li><TechIcon name="react" size={15} /> React <Check size={13} /></li>
            <li><TechIcon name="nodedotjs" size={15} /> Node.js</li>
          </ul>
        </div>
        <div className="float f4"><Flag size={16} /><div><b>Checkpoint</b><p>Ready for fresher roles</p></div></div>
      </div>

      <header className="authx-top"><Logo size={22} /><ThemeToggle /></header>
      <main className="authx-main">
        <div className={`authx-card ${wide ? 'wide' : ''}`}>{children}</div>
      </main>
      <footer className="authx-foot">
        <span>In-depth notes</span><span>Visual diagrams</span><span>Career roadmaps</span>
      </footer>
    </div>
  );
}
