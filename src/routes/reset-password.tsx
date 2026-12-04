import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Page, meta } from '@/components/legal/workspace';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
export const Route=createFileRoute('/reset-password')({head:()=>meta('Reset Password','Securely update the password for your Legal Compliance AI workspace.'),component:ResetPassword});
function ResetPassword(){const [password,setPassword]=useState(''),[busy,setBusy]=useState(false);return <Page title="Reset Password" description="Choose a new password for your private compliance workspace."><form className="panel panel-body max-w-lg" onSubmit={async e=>{e.preventDefault();setBusy(true);const r=await supabase.auth.updateUser({password});r.error?toast.error(r.error.message):toast.success('Password updated.');setBusy(false);}}><div className="field"><label htmlFor="new-password">New password</label><input id="new-password" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/></div><Button disabled={busy}>Update password</Button></form></Page>;}