'use client';
import { useState } from 'react';
export default function Home() {
 const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
 return <main className="shell"><header><div className="logo">N</div><div><b>NEXORA</b><small>REAL ESTATE CRM</small></div></header><section className="welcome"><span className="tag">WORKSPACE</span><h1>إدارة عقاراتك،<br/>بشكل أذكى.</h1><p>منصة موحدة للعملاء والعقارات والمتابعات والصفقات.</p></section><section className="panel"><h2>تسجيل الدخول</h2><label>البريد الإلكتروني</label><input type="email" placeholder="name@example.com" value={email} onChange={e=>setEmail(e.target.value)}/><label>كلمة المرور</label><input type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)}/><button onClick={()=>alert('هذه واجهة أولية فقط. سيتم تفعيل تسجيل الدخول بعد إضافة إعدادات Supabase واختبار الصلاحيات.')}>دخول</button><small className="note">نسخة تأسيسية — لم يتم تفعيل تسجيل الدخول أو عمليات قاعدة البيانات بعد.</small></section><footer>© NEXORA CRM</footer></main>;
}
