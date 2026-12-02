import { Phone, Mail, MessageCircle, ExternalLink } from 'lucide-react';

export default function PublicContactDetails({ contact, icons = true }) {
    const digitOnly = value => value.replace(/\D/g, '');
    return <>
        {contact.person && <p>{contact.person}</p>}
        {contact.address && <p className="public-contact-address">{contact.address}</p>}
        <div className="public-contact-links">
            {(contact.phones || []).map((phone, index) => <a key={`${phone}-${index}`} href={`tel:${phone.startsWith('+') ? '+' : ''}${digitOnly(phone)}`}>{icons && <Phone size={16} aria-hidden="true" />}{phone}</a>)}
            {contact.whatsapp && <a href={`https://wa.me/${digitOnly(contact.whatsapp)}`} target="_blank" rel="noopener noreferrer">{icons && <MessageCircle size={16} aria-hidden="true" />}WhatsApp {contact.whatsapp}</a>}
            {contact.email && <a href={`mailto:${contact.email}`}>{icons && <Mail size={16} aria-hidden="true" />}{contact.email}</a>}
            {contact.website && <a href={contact.website} target="_blank" rel="noopener noreferrer">{icons && <ExternalLink size={16} aria-hidden="true" />}{contact.website_label || contact.website.replace(/^https?:\/\//i, '').replace(/\/$/, '')}</a>}
        </div>
    </>;
}
