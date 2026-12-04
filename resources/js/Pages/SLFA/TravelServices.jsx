import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Heart, Map, HeartPulse, ChevronLeft, ChevronRight, Pause, Play, BriefcaseBusiness } from 'lucide-react';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import SLFAWebsiteLayout from '@/Layouts/SLFAWebsiteLayout';
import PublicContactDetails from '@/Components/PublicContactDetails';

const travelTypes = [
    [Heart, 'Destination weddings', 'Venue selection, hotel stays, guest transfers, catering coordination and local experiences.'],
    [Map, 'Sightseeing & holidays', 'Explore beaches, heritage cities, hill country, wildlife and tailor-made multi-city tours.'],
    [HeartPulse, 'Medical travel', 'Assistance with hospital enquiries, appointment coordination, accommodation and local transfers.'],
    [BriefcaseBusiness, 'MICE', 'Meetings, incentives, conferences and exhibitions, with support for planning and travel arrangements.'],
];
const destinations = [
    { name: 'Sri Lanka', images: [['/images/services/sigiriya.webp', 'Sigiriya'], ['/images/services/ella.webp', 'Ella'], ['/images/services/galle.webp', 'Galle']], intro: 'Golden beaches, green tea hills, ancient heritage and warm hospitality.', items: ['Colombo, Galle and southern beaches', 'Sigiriya, Kandy and cultural heritage', 'Ella, Nuwara Eliya and scenic rail journeys', 'Wildlife safaris and ocean experiences', 'Resort weddings and private celebrations', 'Meetings, incentives, conferences and exhibitions'] },
    { name: 'India', images: [['/images/services/taj-mahal.webp', 'Agra'], ['/images/services/kerala.webp', 'Kerala'], ['/images/services/rajasthan.webp', 'Rajasthan']], intro: 'Timeless monuments, spiritual traditions, landscapes and modern cities.', items: ['Delhi, Agra and the Taj Mahal', 'Rajasthan forts, palaces and heritage stays', 'Kerala backwaters and wellness retreats', 'Goa beaches and cultural experiences', 'Major cities and specialist medical centres', 'Meetings, incentives, conferences and exhibitions'] },
];
const inspiration = [
    ['Ella, Sri Lanka', '/images/services/ella.webp', 'Illustrative view of a train crossing a bridge among green hills'],
    ['Galle, Sri Lanka', '/images/services/galle.webp', 'Illustrative view of Galle Fort and the coast'],
    ['Kerala, India', '/images/services/kerala.webp', 'Illustrative view of a houseboat on the Kerala backwaters'],
    ['Rajasthan, India', '/images/services/rajasthan.webp', 'Illustrative view of a Rajasthan fort and surrounding hills'],
];

function DestinationPanel({ place, reducedMotion }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    useEffect(() => {
        if (reducedMotion || paused) return undefined;
        const timer = window.setInterval(() => {
            if (!document.hidden) setIndex(current => (current + 1) % place.images.length);
        }, 6500);
        return () => window.clearInterval(timer);
    }, [place.images.length, paused, reducedMotion]);
    const move = offset => {
        setPaused(true);
        setIndex(current => (current + offset + place.images.length) % place.images.length);
    };

    return <article className="travel-destination-panel" aria-labelledby={`destination-${place.name.replace(/\s+/g, '-').toLowerCase()}`}>
        <div className="travel-destination-slides" aria-hidden="true"><AnimatePresence initial={false}><motion.img key={place.images[index][0]} src={place.images[index][0]} alt="" loading="lazy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 1.2 }} /></AnimatePresence></div>
        <div className="travel-destination-veil" aria-hidden="true" />
        <div className="travel-destination-copy"><p className="cream-eyebrow">Discover {place.name}</p><h3 id={`destination-${place.name.replace(/\s+/g, '-').toLowerCase()}`}>{place.name}</h3><p>{place.intro}</p><h4>Ideas for your journey</h4><ul>{place.items.map(item => <li key={item}>{item}</li>)}</ul><a href="#travel-contacts" className="cream-link">Plan your journey <ArrowRight size={16} aria-hidden="true" /></a>
            <div className="cream-culture-controls travel-destination-controls" role="group" aria-label={`${place.name} slideshow controls`}><span>{place.images[index][1]} <small>{index + 1} / {place.images.length}</small></span><button type="button" onClick={() => move(-1)} aria-label={`Previous ${place.name} image`}><ChevronLeft size={18} /></button>{!reducedMotion && <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? `Play ${place.name} slideshow` : `Pause ${place.name} slideshow`}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}<button type="button" onClick={() => move(1)} aria-label={`Next ${place.name} image`}><ChevronRight size={18} /></button></div>
        </div>
    </article>;
}

export default function TravelServices({ auth }) {
    const contacts = usePage().props.publicContacts?.travel || [];
    const reducedMotion = useReducedMotion();
    const [videoFailed, setVideoFailed] = useState(false);
    return <SLFAWebsiteLayout user={auth.user} cream transparentNav>
        <Head title="Travel & Tourism"><link rel="preload" as="image" href="/images/hero/srilanka-poster.webp" /></Head>
        <section className="travel-hero" aria-labelledby="travel-hero-title">
            {!reducedMotion && !videoFailed && <video className="travel-hero-video" autoPlay muted loop playsInline preload="metadata" poster="/images/hero/srilanka-poster.webp" onError={() => setVideoFailed(true)} aria-hidden="true"><source src="/images/hero/srilanka.mp4" type="video/mp4" /></video>}
            <div className="travel-hero-content cream-container"><p>Sri Lanka & India · One memorable journey</p><h1 id="travel-hero-title">Discover more.<br />Experience more.</h1><p className="travel-hero-intro">From celebrations and holidays to coordinated medical travel, discover two remarkable destinations.</p><div className="travel-hero-actions"><a href="#destinations">Discover destinations <ArrowRight size={17} aria-hidden="true" /></a><a href="#travel-contacts">Travel contacts <ArrowRight size={17} aria-hidden="true" /></a></div></div>
            <a href="#destinations" className="travel-hero-scroll" aria-label="Explore destinations"><span aria-hidden="true" /></a>
        </section>
        <section className="service-section cream-container"><p className="cream-eyebrow">Travel for every reason</p><h2 className="cream-title">Journeys made <em>personal.</em></h2><p className="service-intro">Independent travel providers can help coordinate the details of your visit.</p><div className="service-specialties service-travel-types">{travelTypes.map(([Icon, title, description]) => <article key={title}><Icon size={24} strokeWidth={1.4} aria-hidden="true" /><h3>{title}</h3><p>{description}</p>{title === 'Medical travel' && <Link className="cream-link" href={route('services.hospital')}>Hospital services <ArrowRight size={15} aria-hidden="true" /></Link>}</article>)}</div></section>
        <section id="destinations" className="service-band travel-destinations-section scroll-mt-24"><div className="service-section cream-container"><div className="travel-destinations-heading"><div><p className="cream-eyebrow">Two remarkable destinations</p><h2 className="cream-title">Find your next <em>experience.</em></h2></div><p>Two countries, countless ways to make a journey your own.</p></div><div className="travel-destination-panels">{destinations.map(place => <DestinationPanel key={place.name} place={place} reducedMotion={reducedMotion} />)}</div><div className="service-inspiration"><p className="cream-eyebrow">A little inspiration</p><h3>Places to inspire your journey</h3><div>{inspiration.map(([name, image, alt]) => <figure key={name}><div><img src={image} alt={alt} loading="lazy" width="1000" height="563" /></div><figcaption>{name}</figcaption></figure>)}</div></div><p className="service-image-note">Destination images are illustrative.</p></div></section>
        <section id="travel-contacts" className="service-section cream-container scroll-mt-24"><p className="cream-eyebrow">Plan your journey</p><h2 className="cream-title">Travel <em>contacts.</em></h2><p className="service-intro">Contact these independent travel companies directly to discuss availability, arrangements and costs.</p>{contacts.length ? <div>{[['sri_lanka', 'Sri Lanka'], ['india', 'India'], [null, 'Other travel contacts']].map(([country, label]) => { const items = contacts.filter(contact => (contact.country || null) === country); return items.length ? <div key={label} className="mt-10"><h3 className="text-2xl text-[#1B7A4A]">{label}</h3><div className="service-providers">{items.map(company => <article key={company.id}><h3>{company.name}</h3><PublicContactDetails contact={company} /></article>)}</div></div> : null; })}</div> : <p className="service-note">Travel contacts are currently unavailable. Please <Link className="cream-link" href={route('contact')}>contact SLFA</Link> for assistance.</p>}<p className="service-note">The providers listed are independent. Please confirm services, fees and arrangements directly with them.</p></section>
    </SLFAWebsiteLayout>;
}
