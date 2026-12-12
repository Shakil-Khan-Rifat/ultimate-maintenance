import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { MODE } from '../lib/data';

export default function Setup() {
  const live = MODE === 'live';
  const mailOn = !!import.meta.env.VITE_WEB3FORMS_KEY;
  return (
    <div className="setup">
      <div className="adm-top"><div><h1>Setup</h1><p>How the website stores leads, reviews and photos.</p></div></div>
      <div style={{ display: 'grid', gap: 18, maxWidth: 820 }}>
        <div className="panel">
          <h3>{live ? <CheckCircle2 color="#16a34a" size={20} /> : <AlertTriangle color="#d97706" size={20} />} Database: {live ? 'Live (Supabase)' : 'Demo mode'}</h3>
          {live ? (
            <p>Leads from the contact form, testimonials and work posts are stored in your Supabase database and shared by every visitor and admin.</p>
          ) : (
            <>
              <p style={{ marginBottom: 12 }}>Right now everything is saved <b>only in this browser</b>, which is perfect for previewing. Before launch, connect a free Supabase project so real form submissions reach this dashboard:</p>
              <ol>
                <li>Create a free project at <b>supabase.com</b>.</li>
                <li>Open <b>SQL Editor</b>, paste the contents of <code>supabase/schema.sql</code> and click Run.</li>
                <li>Go to <b>Authentication → Users → Add user</b> and create the login for the team (email + password).</li>
                <li>Copy <b>Project URL</b> and <b>anon public key</b> from <b>Project Settings → API</b> into a <code>.env</code> file (or your host's environment variables):</li>
              </ol>
              <pre>{`VITE_SUPABASE_URL=https://xxxx.supabase.co\nVITE_SUPABASE_ANON_KEY=eyJhbGciOi...`}</pre>
              <p style={{ marginTop: 12 }}>Rebuild / redeploy and this page will show <b>Live</b>.</p>
            </>
          )}
        </div>
        <div className="panel">
          <h3>{mailOn ? <CheckCircle2 color="#16a34a" size={20} /> : <AlertTriangle color="#d97706" size={20} />} Instant email alerts: {mailOn ? 'On' : 'Off'}</h3>
          <p>Optional. Get an email to your inbox for every new lead using the free Web3Forms service: create an access key at <b>web3forms.com</b> with the business email and add <code>VITE_WEB3FORMS_KEY=…</code> to your environment.</p>
        </div>
        <div className="panel">
          <h3>Lead scoring</h3>
          <p>Each quote request gets a score out of 100 from property type, size, cleaning frequency, timeline and how much detail they shared. <b>70+ = Hot</b>, <b>45–69 = Warm</b>, <b>under 45 = Cold</b>. You can override the temperature on any lead.</p>
        </div>
      </div>
    </div>
  );
}
