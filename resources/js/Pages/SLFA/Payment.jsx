import { Head, useForm, usePage } from '@inertiajs/react';
import { useRef } from 'react';
import SLFAWebsiteLayout from '@/Layouts/SLFAWebsiteLayout';
import SLFAPageHero from '@/Components/SLFAPageHero';

export default function Payment({ auth }) {
    const { flash } = usePage().props;
    const fileInput = useRef(null);
    const { data, setData, post, processing, errors, reset } = useForm({ name: '', email: '', purpose: '', amount: '', reference: '', screenshot: null });
    const fieldClass = 'mt-2 block w-full border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-[#1B7A4A] focus:ring-[#1B7A4A]';
    const submit = event => { event.preventDefault(); post(route('payment.submit'), { forceFormData: true, onSuccess: () => { reset(); if (fileInput.current) fileInput.current.value = ''; } }); };
    return <SLFAWebsiteLayout user={auth.user} cream>
        <Head title="Payment details" />
        <SLFAPageHero eyebrow="Payment details" title={<>Pay with <em>BharatQR.</em></>} description="Scan the QR code and share your payment details with SLFA for review." />
        <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
            <div><p className="cream-eyebrow">Step 01</p><h2 className="mt-3 text-3xl">Scan and pay</h2><p className="mt-4 max-w-lg leading-relaxed text-gray-600">Use a compatible payment app to scan the code. Check the recipient and amount before paying. On a phone, you may need to open this page on another device to scan.</p><img src="/images/payment-sticker.png" alt="SLFA BharatQR payment sticker" className="mt-8 w-full max-w-sm border border-gray-200" width="932" height="1323" /></div>
            <div><p className="cream-eyebrow">Step 02</p><h2 className="mt-3 text-3xl">Share your payment details</h2><p className="mt-4 leading-relaxed text-gray-600">After payment, enter your reference number or attach a screenshot. SLFA will review your submission; this does not automatically confirm payment.</p>
                {flash?.success && <p role="status" className="mt-6 border border-green-200 bg-green-50 p-4 text-green-800">{flash.success}</p>}
                <form onSubmit={submit} className="mt-8 space-y-5" encType="multipart/form-data">
                    {[['name', 'Your name', 'text'], ['email', 'Email address', 'email'], ['purpose', 'Payment purpose', 'text'], ['amount', 'Amount paid (₹, optional)', 'number'], ['reference', 'Payment reference number', 'text']].map(([key, label, type]) => <label key={key} className="block text-sm text-gray-700">{label}<input className={fieldClass} type={type} value={data[key]} onChange={event => setData(key, event.target.value)} required={['name', 'email', 'purpose'].includes(key)} {...(key === 'amount' ? { min: '0.01', max: '99999999', step: '0.01' } : { maxLength: 255 })} />{errors[key] && <span role="alert" className="mt-1 block text-red-700">{errors[key]}</span>}</label>)}
                    <label className="block text-sm text-gray-700">Payment screenshot (optional; JPG, PNG or WebP, up to 5 MB)<input ref={fileInput} className={fieldClass} type="file" accept="image/jpeg,image/png,image/webp" onChange={event => setData('screenshot', event.target.files[0] || null)} />{errors.screenshot && <span role="alert" className="mt-1 block text-red-700">{errors.screenshot}</span>}</label>
                    <p className="text-sm text-gray-600">Provide at least a reference number or a screenshot. Please do not include card details or passwords.</p>
                    <button disabled={processing} className="bg-[#1B7A4A] px-6 py-3 text-white disabled:opacity-50">{processing ? 'Sending…' : 'Send payment details'}</button>
                </form>
            </div>
        </section>
    </SLFAWebsiteLayout>;
}
