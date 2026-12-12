import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, Images, MapPin, Star } from 'lucide-react';
import { db } from '../lib/data';
import { WORK_CATEGORIES, asset } from '../lib/config';
import { useRows, Modal, Toggle, useToast, confirmDelete, ImagePicker } from './ui';

const BLANK = { title: '', category: 'Office', location: '', description: '', image_url: '', published: true, featured: false };

export default function WorksAdmin() {
  const { rows, error } = useRows('works');
  const [edit, setEdit] = useState(null);
  const toast = useToast();

  const save = async (w) => {
    try {
      const { id, created_at, ...data } = w; // eslint-disable-line no-unused-vars
      if (id) await db.works.update(id, { ...data, sample: false });
      else await db.works.create({ ...data, sample: false });
      toast(id ? 'Project updated' : 'Project posted to the website');
      setEdit(null);
    } catch (e) { toast(e.message, 'err'); }
  };
  const del = async (w) => { if (!confirmDelete(`"${w.title}"`)) return; await db.works.remove(w.id); toast('Project deleted'); };

  return (
    <>
      <div className="adm-top">
        <div><h1>Our Work</h1><p>Post photos of recent jobs. They appear in the "Our Recent Work" gallery on the website.</p></div>
        <button className="abtn sky" onClick={() => setEdit(BLANK)}><Plus size={17} /> Post new work</button>
      </div>
      {error && <p className="form-error">{error}</p>}
      {rows && rows.length === 0 && <div className="empty"><Images size={40} /><h3>No projects yet</h3><p>Post your first before/after or finished job photo.</p></div>}
      <div className="cards-grid">
        <AnimatePresence>
          {(rows || []).map((w) => (
            <motion.div layout key={w.id} className="wcard" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <div className="img">
                {w.image_url && <img src={asset(w.image_url)} alt={w.title} />}
                <div className="badges">
                  {w.category && <span className="badge status">{w.category}</span>}
                  {w.featured && <span className="badge warm"><Star size={11} /> Featured</span>}
                  {w.sample && <span className="badge sample">Sample</span>}
                </div>
              </div>
              <div className="body">
                <h4>{w.title}</h4>
                {w.location && <small style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}><MapPin size={13} /> {w.location}</small>}
              </div>
              <div className="foot">
                <Toggle on={!!w.published} onChange={(v) => db.works.update(w.id, { published: v }).then(() => toast(v ? 'Now showing on website' : 'Hidden from website'))} label={w.published ? 'Published' : 'Hidden'} />
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="abtn sm" onClick={() => setEdit(w)}><Pencil size={14} /> Edit</button>
                  <button className="abtn sm danger" onClick={() => del(w)} aria-label="Delete"><Trash2 size={14} /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? 'Edit project' : 'Post new work'} width="min(680px, 100%)">
        {edit && <Form key={edit.id || 'new'} initial={edit} onSave={save} onClose={() => setEdit(null)} />}
      </Modal>
    </>
  );
}

function Form({ initial, onSave, onClose }) {
  const [w, setW] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const set = (k) => (e) => setW({ ...w, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (!w.image_url) return setErr('Please add a photo.');
    setBusy(true); await onSave(w); setBusy(false);
  };
  return (
    <form onSubmit={submit}>
      <div className="mgrid">
        <div className="mfield full"><label>Photo *</label><ImagePicker value={w.image_url} onChange={(url) => { setW((p) => ({ ...p, image_url: url })); setErr(''); }} /></div>
        <div className="mfield full"><label>Project title *</label><input className="ainput" required value={w.title} onChange={set('title')} placeholder="Medical office nightly cleaning" /></div>
        <div className="mfield"><label>Category</label><select className="aselect" style={{ width: '100%' }} value={w.category} onChange={set('category')}>{WORK_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div className="mfield"><label>Location</label><input className="ainput" value={w.location} onChange={set('location')} placeholder="Meridian, ID" /></div>
        <div className="mfield full"><label>Description</label><textarea className="atextarea" rows={3} value={w.description} onChange={set('description')} placeholder="What did the job involve?" /></div>
        <div className="mfield"><Toggle on={!!w.published} onChange={(v) => setW({ ...w, published: v })} label="Show on website" /></div>
        <div className="mfield"><Toggle on={!!w.featured} onChange={(v) => setW({ ...w, featured: v })} label="Feature (large tile)" /></div>
      </div>
      {err && <p className="form-error">{err}</p>}
      <div className="modal-foot">
        <button type="button" className="abtn" onClick={onClose}>Cancel</button>
        <button className="abtn primary" disabled={busy}>{busy ? 'Saving…' : initial.id ? 'Save changes' : 'Post project'}</button>
      </div>
    </form>
  );
}
