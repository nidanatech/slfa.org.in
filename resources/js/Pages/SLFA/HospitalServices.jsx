import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, HeartPulse, Brain, Ribbon, Bone, Stethoscope, Activity, Baby, ScanLine } from 'lucide-react';
import SLFAWebsiteLayout from '@/Layouts/SLFAWebsiteLayout';
import SLFAPageHero from '@/Components/SLFAPageHero';
import PublicContactDetails from '@/Components/PublicContactDetails';

const specialties = [
    [HeartPulse, 'Cardiology & cardiac sciences', 'Heart health assessment, interventional cardiology, cardiac surgery and rehabilitation.'],
    [Brain, 'Neurology & neurosurgery', 'Assessment and treatment for brain, spine, nerve and neurological conditions.'],
    [Ribbon, 'Oncology', 'Multidisciplinary cancer care, including surgical, medical and radiation oncology.'],
    [Bone, 'Orthopaedics', 'Joint care, sports injuries, fracture management, spine care and replacement procedures.'],
    [Stethoscope, 'Gastroenterology & liver care', 'Digestive health, endoscopy, hepatobiliary care and selected liver procedures.'],
    [Activity, 'Urology & nephrology', 'Kidney and urinary tract conditions, prostate care, dialysis and transplant assessment.'],
    [Baby, 'Women & children’s health', 'Obstetrics, gynaecology, paediatrics, neonatal care and fertility-related services.'],
    [ScanLine, 'Diagnostics & preventive care', 'Health checks, imaging, laboratory testing and preventive screening programmes.'],
];
const steps = [
    ['Send an enquiry', 'Tell the representative which speciality or hospital interests you.'],
    ['Share basic details', 'The representative can contact you to understand your request.'],
    ['Connect with a hospital', 'Receive guidance to the hospital’s official appointment or patient desk.'],
    ['Consult the hospital', 'The hospital team advises on tests, treatment, costs and next steps.'],
];

export default function HospitalServices({ auth }) {
    const contacts = usePage().props.publicContacts?.medical || [];
    return <SLFAWebsiteLayout user={auth.user} cream>
        <Head title="Hospital Services" />
        <SLFAPageHero eyebrow="Hospital services" title={<>A helping hand on your <em>care journey.</em></>} description="Explore hospital information, specialist departments and common treatment options in India. An independent patient relations representative can assist with enquiries and hospital coordination.">
            <a href="#medical-contact" className="cream-button">Contact the representative <ArrowRight size={17} aria-hidden="true" /></a>
            <Link href={route('services.travel')} className="cream-link">Explore travel services <ArrowRight size={16} aria-hidden="true" /></Link>
        </SLFAPageHero>
        <section className="service-section cream-container" aria-labelledby="care-categories">
            <p className="cream-eyebrow">Care categories</p><h2 id="care-categories" className="cream-title">Medical services across <em>key specialities.</em></h2>
            <p className="service-intro">Departments, specialists and treatment options vary by hospital and individual assessment.</p>
            <div className="service-specialties">{specialties.map(([Icon, title, description]) => <article key={title}><Icon size={23} strokeWidth={1.4} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
        </section>
        <section className="service-band"><div className="cream-container service-section"><p className="cream-eyebrow">The next step</p><h2 className="cream-title">How coordination <em>works.</em></h2><p className="service-intro">The representative assists with administrative enquiries. Clinical decisions remain with the hospital and treating doctor.</p><ol className="service-steps">{steps.map(([title, description], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol></div></section>
        <section id="medical-contact" className="service-section cream-container service-contact scroll-mt-24"><div><p className="cream-eyebrow">Patient relations & hospital coordination</p><h2 className="cream-title">Speak with a <em>representative.</em></h2><p className="service-intro">Independent medical representatives can help with hospital information, appointment enquiries and patient coordination.</p><p className="service-note">Please share only basic contact details and the speciality or hospital you are interested in. Do not send medical records in an initial enquiry.</p></div>{contacts.length ? <div className="service-medical-contacts">{contacts.map(contact => <article key={contact.id}><h3>{contact.name}</h3><PublicContactDetails contact={contact} /></article>)}</div> : <p className="service-note">Medical contacts are currently unavailable. Please <Link className="cream-link" href={route('contact')}>contact SLFA</Link> for assistance.</p>}</section>
    </SLFAWebsiteLayout>;
}
