import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertTriangle, Flame, Thermometer, Snowflake, ImagePlus } from 'lucide-react';
import { db, uploadImage } from '../lib/data';
import { asset } from '../lib/config';

/** Loads a table and reloads when anything changes. */
export function useRows(name) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const load = useCallback(() => db[name].list().then((r) => { setRows(r); setError(''); }).catch((e) => setError(e.message)), [name]);
  useEffect(() => { load(); window.addEventListener('um-data', load); return () => window.removeEventListener('um-data', load); }, [load]);
  return { rows, error, reload: load };
}

const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);
export function ToastProvider({ children }) {
  const [t, setT] = useState(null);
  const timer = useRef();
  const show = useCallback((msg, kind = 'ok') => { setT({ msg, kind, id: Date.now() }); clearTimeout(timer.current); timer.current = setTimeout(() => setT(null), 2800); }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <AnimatePresence>
        {t && (
          <motion.div key={t.id} className="toast" style={{ background: t.kind === 'err' ? '#b91c1c' : undefined }} initial={{ opacity: 0, y: 30, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 30, x: '-50%' }}>
            {t.kind === 'err' ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />} {t.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </ToastCtx.Provider>
  );
}

export function Modal({ open, onClose, title, children, width }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-bg" onMouseDown={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="modal" style={{ width }} onMouseDown={(e) => e.stopPropagation()} initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 10 }} transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
            <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
            <h2>{title}</h2>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toggle({ on, onChange, label }) {
  return (
    <label className={`toggle ${on ? 'on' : ''}`} onClick={(e) => { e.preventDefault(); onChange(!on); }}>
      <span className="sw" role="switch" aria-checked={on} /> {label}
    </label>
  );
}

export const TEMP_ICON = { hot: Flame, warm: Thermometer, cold: Snowflake };
export function TempBadge({ t }) {
  const I = TEMP_ICON[t] || Thermometer;
  return <span className={`badge ${t}`}><I size={12} /> {t}</span>;
}

export function confirmDelete(what) {
  return window.confirm(`Delete ${what}? This cannot be undone.`);
}

export function ImagePicker({ value, onChange }) {
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const input = useRef();
  const handle = async (file) => {
    if (!file) return;
    setBusy(true); setErr('');
    try { onChange(await uploadImage(file)); } catch (e) { setErr(e.message); }
    setBusy(false);
  };
  return (
    <>
      <div className={`dropzone ${drag ? 'drag' : ''}`} onClick={() => input.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files[0]); }}>
        {busy ? 'Uploading…' : value ? <img src={asset(value)} alt="Preview" /> : <><ImagePlus size={30} style={{ margin: '0 auto 8px', display: 'block', color: 'var(--sky-500)' }} />Click or drop a photo here</>}
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => handle(e.target.files[0])} />
      </div>
      {value && !busy && <button type="button" className="abtn sm" style={{ marginTop: 8 }} onClick={() => input.current.click()}>Replace photo</button>}
      {err && <p className="form-error">{err}</p>}
    </>
  );
}

export const timeAgo = (iso) => {
  const s = (Date.now() - new Date(iso)) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 604800) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString();
};
