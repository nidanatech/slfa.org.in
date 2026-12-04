import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Index({ auth, payments, submissions }) {
    return (
        <AdminLayout user={auth.user}>
            <Head title="Payment records" />
            <h1 className="mb-6 text-2xl font-normal">Payment records</h1>
            <section className="mb-10"><h2 className="mb-2 text-xl">Payment submissions</h2><p className="mb-4 text-sm text-gray-600">Verify payment with the bank before marking a submission as confirmed.</p><div className="overflow-x-auto rounded-lg bg-white shadow"><table className="w-full text-left text-sm"><thead className="border-b bg-gray-50"><tr><th className="p-4">Contact</th><th className="p-4">Purpose / amount</th><th className="p-4">Reference / screenshot</th><th className="p-4">Status</th></tr></thead><tbody>{submissions.data.map(item => <tr key={item.id} className="border-b"><td className="p-4">{item.name}<br /><a href={`mailto:${item.email}`} className="text-green-700">{item.email}</a></td><td className="p-4">{item.purpose}{item.amount && <> · ₹{item.amount}</>}<br /><span className="text-gray-500">{new Date(item.created_at).toLocaleDateString()}</span></td><td className="p-4">{item.reference || 'No reference'}{item.has_screenshot && <><br /><a className="text-green-700 underline" href={route('admin.payment-submissions.screenshot', item.id)}>Download screenshot</a></>}</td><td className="p-4"><select aria-label={`Status for ${item.name}`} value={item.status} onChange={event => router.patch(route('admin.payment-submissions.update', item.id), { status: event.target.value }, { preserveScroll: true })}><option value="pending">Pending review</option><option value="confirmed">Confirmed</option><option value="rejected">Rejected</option></select></td></tr>)}</tbody></table>{submissions.data.length === 0 && <p className="p-6 text-gray-600">No payment submissions yet.</p>}</div><div className="mt-4 flex gap-4">{submissions.prev_page_url && <a href={submissions.prev_page_url}>Previous</a>}{submissions.next_page_url && <a href={submissions.next_page_url}>Next</a>}</div></section>
            <h2 className="mb-4 text-xl">Online payment records</h2>
            <div className="overflow-x-auto rounded-lg bg-white shadow">
                <table className="w-full text-left text-sm">
                    <thead className="border-b bg-gray-50 text-gray-600"><tr>
                        <th className="p-4">Member</th><th className="p-4">Purpose</th>
                        <th className="p-4">Amount</th><th className="p-4">Status</th><th className="p-4">Date</th>
                    </tr></thead>
                    <tbody>{payments.data.map(payment => <tr key={payment.id} className="border-b">
                        <td className="p-4">{payment.member?.full_name || 'Unknown member'}</td>
                        <td className="p-4">{payment.purpose}</td><td className="p-4">₹{payment.amount}</td>
                        <td className="p-4">{payment.status}</td><td className="p-4">{new Date(payment.created_at).toLocaleDateString()}</td>
                    </tr>)}</tbody>
                </table>
                {payments.data.length === 0 && <p className="p-6 text-gray-600">No payment records yet.</p>}
            </div>
            <div className="mt-5 flex gap-4">
                {payments.prev_page_url && <a href={payments.prev_page_url}>Previous</a>}
                {payments.next_page_url && <a href={payments.next_page_url}>Next</a>}
            </div>
        </AdminLayout>
    );
}
