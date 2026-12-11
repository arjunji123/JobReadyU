export const ROLES = [['default', 'Software developer (general)'], ['fullstack', 'Full Stack Developer'], ['ai-fullstack', 'AI Full Stack Developer'], ['software-developer', 'Software Developer'], ['software-engineer', 'Software Engineer'], ['mern-stack', 'MERN Stack Developer'], ['mean-stack', 'MEAN Stack Developer'], ['java-fullstack', 'Java Full Stack Developer'], ['devops-engineer', 'DevOps Engineer'], ['forward-deployed', 'Forward Deployed Engineer']];
export const tone = (score, max = 100) => { const r = score / max; return r >= 0.85 ? 'good' : r >= 0.6 ? 'mid' : 'bad'; };
// A signed-out visitor who checks a resume and then signs up lands back on their full report.
export const AFTER = 'jru_after', STASH = 'jru_resume_stash';
export const stash = (o) => { try { sessionStorage.setItem(STASH, JSON.stringify(o)); sessionStorage.setItem(AFTER, '/app/resume'); } catch { /* private mode */ } };
export const takeStash = () => { try { const v = JSON.parse(sessionStorage.getItem(STASH) || 'null'); sessionStorage.removeItem(STASH); return v; } catch { return null; } };
export const afterLogin = () => { try { const a = sessionStorage.getItem(AFTER); sessionStorage.removeItem(AFTER); return a; } catch { return null; } };
export const peekAfter = () => { try { return sessionStorage.getItem(AFTER); } catch { return null; } };
