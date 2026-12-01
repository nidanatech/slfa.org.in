import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Heart, Map, HeartPulse, Phone, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import SLFAWebsiteLayout from '@/Layouts/SLFAWebsiteLayout';

const travelTypes = [
    [Heart, 'Destination weddings', 'Venue selection, hotel stays, guest transfers, catering coordination and local experiences.'],
    [Map, 'Sightseeing & holidays', 'Explore beaches, heritage cities, hill country, wildlife and tailor-made multi-city tours.'],
    [HeartPulse, 'Medical travel', 'Assistance with hospital enquiries, appointment coordination, accommodation and local transfers.'],
];
const destinations = [
    { name: 'Sri Lanka', image: '/images/services/sigiriya.webp', alt: 'Illustrative view of Sigiriya and the surrounding countryside', intro: 'Golden beaches, green tea hills, ancient heritage and warm hospitality.', items: ['Colombo, Galle and southern beaches', 'Sigiriya, Kandy and cultural heritage', 'Ella, Nuwara Eliya and scenic rail journeys', 'Wildlife safaris and ocean experiences', 'Resort weddings and private celebrations', 'Meetings, incentives, conferences and exhibitions'] },
    { name: 'India', image: '/images/services/taj-mahal.webp', alt: 'Illustrative view of the Taj Mahal and its gardens', intro: 'Timeless monuments, spiritual traditions, landscapes and modern cities.', items: ['Delhi, Agra and the Taj Mahal', 'Rajasthan forts, palaces and heritage stays', 'Kerala backwaters and wellness retreats', 'Goa beaches and cultural experiences', 'Major cities and specialist medical centres', 'Meetings, incentives, conferences and exhibitions'] },
];
const contacts = [
    { name: 'Tour Solutions Lanka Pvt Ltd', address: 'No 128 Vauxhall Street, Colombo 02', phones: ['+94 11 437 7190'], whatsapp: '+94 77 384 3989', email: 'toursolutions@sltnet.lk' },
    { name: 'Tour Travels LK Pvt Ltd', person: 'Mahinda Rathnayake', address: '138 1, 6 Old Kesbewa Rd, Boralesgamuwa, Sri Lanka', phones: ['+94 77 738 2107'], whatsapp: '+94 77 738 2107', email: 'tourtravels@sltnet.lk', website: 'www.toutravelspvtltd.com' },
    { name: 'Goed Travels', whatsapp: '+91 99418 43344' },
    { name: 'TRIPLE R HOLIDAYS (PVT) LTD', phones: ['+94 77 666 1272', '+94 77 384 3989'], email: 'hello@triplerholidays.com', website: 'www.triplerholidays.com' },
];
const inspiration = [
    ['Ella, Sri Lanka', '/images/services/ella.webp', 'Illustrative view of a train crossing a bridge among green hills'],
    ['Galle, Sri Lanka', '/images/services/galle.webp', 'Illustrative view of Galle Fort and the coast'],
    ['Kerala, India', '/images/services/kerala.webp', 'Illustrative view of a houseboat on the Kerala backwaters'],
    ['Rajasthan, India', '/images/services/rajasthan.webp', 'Illustrative view of a Rajasthan fort and surrounding hills'],
];
const digits = value => value.replace(/\D/g, '');

export default function TravelServices({ auth }) {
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
        <section id="destinations" className="service-band travel-destinations-section scroll-mt-24"><div className="service-section cream-container"><div className="travel-destinations-heading"><div><p className="cream-eyebrow">Two remarkable destinations</p><h2 className="cream-title">Find your next <em>experience.</em></h2></div><p>Two countries, countless ways to make a journey your own.</p></div><div className="service-destinations">{destinations.map(place => <article key={place.name}><div className="service-destination-image"><img src={place.image} alt={place.alt} loading="lazy" width="1440" height="960" /><span aria-hidden="true">{place.name}</span></div><div className="travel-destination-copy"><p className="cream-eyebrow">Discover {place.name}</p><h3>{place.name}</h3><p>{place.intro}</p><h4>Ideas for your journey</h4><ul>{place.items.map(item => <li key={item}>{item}</li>)}</ul><a href="#travel-contacts" className="cream-link">Plan your journey <ArrowRight size={16} aria-hidden="true" /></a></div></article>)}</div><div className="service-inspiration"><p className="cream-eyebrow">A little inspiration</p><h3>Places to inspire your journey</h3><div>{inspiration.map(([name, image, alt]) => <figure key={name}><div><img src={image} alt={alt} loading="lazy" width="1000" height="563" /></div><figcaption>{name}</figcaption></figure>)}</div></div><p className="service-image-note">Destination images are illustrative.</p></div></section>
        <section id="travel-contacts" className="service-section cream-container scroll-mt-24"><p className="cream-eyebrow">Plan your journey</p><h2 className="cream-title">Travel <em>contacts.</em></h2><p className="service-intro">Contact these independent travel companies directly to discuss availability, arrangements and costs.</p><div className="service-providers">{contacts.map(company => <article key={company.name}><h3>{company.name}</h3>{company.person && <p>{company.person}</p>}{company.address && <p>{company.address}</p>}<div className="service-provider-links">{company.phones?.map(phone => <a key={phone} href={`tel:+${digits(phone)}`}><Phone size={15} aria-hidden="true" />{phone}</a>)}{company.whatsapp && <a href={`https://wa.me/${digits(company.whatsapp)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} aria-hidden="true" />WhatsApp {company.whatsapp}</a>}{company.email && <a href={`mailto:${company.email}`}><Mail size={15} aria-hidden="true" />{company.email}</a>}{company.website && <a href={`https://${company.website}`} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} aria-hidden="true" />{company.website}</a>}</div></article>)}</div><p className="service-note">The providers listed are independent. Please confirm services, fees and arrangements directly with them.</p></section>
    </SLFAWebsiteLayout>;
}
