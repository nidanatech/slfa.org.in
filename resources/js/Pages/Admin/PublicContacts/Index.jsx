import { Head, router, useForm } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';

const groups = [
    ['site', 'Website contacts', 'Shown on the contact page and in the website footer.'],
    ['travel', 'Travel & tourism contacts', 'Independent travel companies shown on the travel page.'],
    ['medical', 'Hospital services contacts', 'Independent representatives shown on the hospital services page.'],
];
const fieldClass = 'mt-1 block w-full rounded-md border-gray-300 text-sm focus:border-[#1B7A4A] focus:ring-[#1B7A4A]';

function ContactForm({ contact, onClose }) {
    const { data, setData, post, put, processing, errors, transform } = useForm({
        category: contact.category || 'site', country: contact.country || '', name: contact.name || '', person: contact.person || '', address: contact.address || '',
        phones_text: (contact.phones || []).join('\n'), whatsapp: contact.whatsapp || '', email: contact.email || '',
        website: contact.website || '', website_label: contact.website_label || '', display_order: contact.display_order ?? 0,
        is_visible: contact.is_visible ?? true,
    });
    transform(({ phones_text, ...values }) => ({ ...values, phones: phones_text.split('\n').map(phone => phone.trim()).filter(Boolean) }));
    const submit = event => {
        event.preventDefault();
        const options = { preserveScroll: true, onSuccess: onClose };
        if (contact.id) put(route('admin.public-contacts.update', contact.id), options);
        else post(route('admin.public-contacts.store'), options);
    };
    const field = (key, label, type = 'text', extra = {}) => <label className="block text-sm text-gray-700">{label}<input type={type} className={fieldClass} value={data[key]} onChange={event => setData(key, event.target.value)} {...extra} />{errors[key] && <span className="mt-1 block text-red-700">{errors[key]}</span>}</label>;
    const phoneError = Object.keys(errors).find(key => key === 'phones' || key.startsWith('phones.'));
    return <form onSubmit={submit} className="mb-8 space-y-5 rounded-lg border border-[#d8ded2] bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-normal">{contact.id ? 'Edit contact' : 'Add contact'}</h2><button type="button" onClick={onClose} className="text-sm text-gray-600 underline">Cancel</button></div>
        <label className="block text-sm text-gray-700">Where to show this contact<select className={fieldClass} value={data.category} onChange={event => setData('category', event.target.value)}>{groups.map(([id, title]) => <option key={id} value={id}>{title}</option>)}</select>{errors.category && <span className="text-red-700">{errors.category}</span>}</label>
        {data.category === 'travel' && <label className="block text-sm text-gray-700">Country<select className={fieldClass} value={data.country} onChange={event => setData('country', event.target.value)}><option value="">Other / not specified</option><option value="sri_lanka">Sri Lanka</option><option value="india">India</option></select>{errors.country && <span className="text-red-700">{errors.country}</span>}</label>}
        <div className="grid gap-4 sm:grid-cols-2">{field('name', 'Name or organisation', 'text', { required: true, maxLength: 255 })}{field('person', 'Contact person (optional)', 'text', { maxLength: 255 })}</div>
        <label className="block text-sm text-gray-700">Address (optional)<textarea className={fieldClass} rows="2" maxLength={2000} value={data.address} onChange={event => setData('address', event.target.value)} />{errors.address && <span className="text-red-700">{errors.address}</span>}</label>
        <div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm text-gray-700">Phone numbers, one per line (optional)<textarea className={fieldClass} rows="3" value={data.phones_text} onChange={event => setData('phones_text', event.target.value)} placeholder="+91 98840 88808" />{phoneError && <span className="mt-1 block text-red-700">{errors[phoneError]}</span>}</label>{field('whatsapp', 'WhatsApp, include country code (optional)', 'tel', { placeholder: '+91 98765 43210' })}</div>
        <div className="grid gap-4 sm:grid-cols-2">{field('email', 'Email (optional)', 'email', { maxLength: 255 })}{field('website', 'Website or social link (optional)', 'url', { placeholder: 'https://example.com', maxLength: 2048 })}</div>
        <div className="grid gap-4 sm:grid-cols-2">{field('website_label', 'Website link label (optional)', 'text', { maxLength: 255, placeholder: 'e.g. Follow us on Facebook' })}{field('display_order', 'Display order (lower appears first)', 'number', { min: 0, max: 999999, required: true })}</div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={data.is_visible} onChange={event => setData('is_visible', event.target.checked)} /> Show this contact on the website</label>
        <button type="submit" disabled={processing} className="rounded-md bg-[#1B7A4A] px-5 py-3 text-sm text-white disabled:opacity-50">{processing ? 'Saving…' : 'Save contact'}</button>
    </form>;
}

export default function Index({ auth, contacts = [] }) {
    const [editing, setEditing] = useState(null);
    const formTop = useRef(null);
    useEffect(() => { if (editing) formTop.current?.scrollIntoView({ block: 'start' }); }, [editing]);
    return <AdminLayout user={auth.user}>
        <Head title="Website contacts" />
        <div className="mb-8"><h1 className="text-3xl font-normal">Website contacts</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">Manage public website, travel and medical contacts. Lower display numbers appear first; hidden contacts are only visible to administrators.</p></div>
        <div ref={formTop}>{editing && <ContactForm key={editing.id || `new-${editing.category}`} contact={editing} onClose={() => setEditing(null)} />}</div>
        <div className="space-y-10">{groups.map(([category, title, description]) => {
            const items = contacts.filter(contact => contact.category === category);
            return <section key={category} className="rounded-lg border border-[#d8ded2] bg-white p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e2e9e2] pb-5"><div><h2 className="text-xl font-normal">{title}</h2><p className="mt-1 text-sm text-gray-600">{description}</p></div><button type="button" onClick={() => setEditing({ category })} className="inline-flex items-center gap-1 text-sm text-[#1B7A4A]"><Plus size={17} /> Add contact</button></div>
                {items.length ? <ul>{items.map(contact => <li key={contact.id} className="flex flex-wrap items-start justify-between gap-4 border-b border-[#edf1ed] py-5 last:border-0"><div className="min-w-0"><h3 className="text-lg font-normal">{contact.name} {!contact.is_visible && <span className="ml-2 text-xs text-gray-500">Hidden</span>}</h3>{contact.person && <p className="text-sm text-gray-600">{contact.person}</p>}{contact.address && <p className="mt-1 max-w-xl whitespace-pre-wrap text-sm text-gray-600">{contact.address}</p>}<p className="mt-2 break-words text-sm text-gray-600">{[...(contact.phones || []), contact.whatsapp && `WhatsApp ${contact.whatsapp}`, contact.email, contact.website].filter(Boolean).join(' · ')}</p><p className="mt-1 text-xs text-gray-500">Order: {contact.display_order}</p></div><div className="flex gap-4 text-sm"><button type="button" onClick={() => setEditing(contact)} className="inline-flex items-center gap-1 text-[#1B7A4A]"><Pencil size={15} /> Edit</button><button type="button" onClick={() => { if (window.confirm(`Remove ${contact.name}?`)) router.delete(route('admin.public-contacts.destroy', contact.id), { preserveScroll: true }); }} className="inline-flex items-center gap-1 text-red-700"><Trash2 size={15} /> Remove</button></div></li>)}</ul> : <p className="pt-5 text-sm text-gray-600">No contacts in this section yet.</p>}
            </section>;
        })}</div>
    </AdminLayout>;
}
