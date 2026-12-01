import { Head, Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { useRef, useState } from 'react';
import axios from 'axios';

function MediaEditor({ item, album, programmeItems, remove }) {
    const [programmeItemId, setProgrammeItemId] = useState(item.programme_item_id || '');
    const [caption, setCaption] = useState(item.caption || '');
    return <div className="bg-white p-3 shadow">
        {item.type === 'video' ? <video controls src={`/storage/${item.path}`} className="aspect-square w-full object-cover" /> : <img src={`/storage/${item.path}`} alt={caption || album.title} loading="lazy" className="aspect-square w-full object-cover" />}
        <label className="mt-3 block text-xs font-normal">Programme section<select className="mt-1 w-full rounded-md border-gray-300 text-sm" value={programmeItemId} onChange={event => setProgrammeItemId(event.target.value)}><option value="">Other moments</option>{programmeItems.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
        <label className="mt-3 block text-xs font-normal">Caption<input className="mt-1 w-full rounded-md border-gray-300 text-sm" value={caption} onChange={event => setCaption(event.target.value)} /></label>
        <div className="mt-3 flex gap-3"><button type="button" className="text-sm font-normal text-[#1B7A4A]" onClick={() => router.patch(route('admin.media.update', item.id), { programme_item_id: programmeItemId || null, caption })}>Save details</button><button type="button" className="text-sm text-red-700" disabled={remove.processing} onClick={() => { if (confirm('Delete this media item?')) remove.delete(route('admin.media.destroy', item.id)); }}>Delete</button></div>
    </div>;
}

export default function Show({ auth, album, events = [] }) {
    const details = useForm({ title: album.title, description: album.description || '', date: album.date || '', event_id: album.event_id || '' });
    const [files, setFiles] = useState([]);
    const [programmeItemId, setProgrammeItemId] = useState('');
    const [caption, setCaption] = useState('');
    const [uploading, setUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState('');
    const fileInput = useRef(null);
    const remove = useForm({});

    const uploadMedia = async event => {
        event.preventDefault();
        if (uploading) return;
        if (!files.length || files.length > 50) { setUploadStatus('Choose between 1 and 50 files.'); return; }
        if (files.length > 1 && files.some(file => file.type.startsWith('video/'))) { setUploadStatus('Upload videos one at a time; photo batches can include up to 50 images.'); return; }
        setUploading(true);
        const failed = [];
        for (const [index, file] of files.entries()) {
            setUploadStatus(`Uploading ${index + 1} of ${files.length}…`);
            const form = new FormData();
            form.append('file', file);
            form.append('programme_item_id', programmeItemId);
            form.append('caption', caption);
            try { await axios.post(route('admin.albums.upload', album.id), form, { headers: { Accept: 'application/json' } }); }
            catch (error) { failed.push(`${file.name}: ${error.response?.data?.message || 'Upload failed'}`); }
        }
        setUploading(false);
        setFiles([]);
        if (fileInput.current) fileInput.current.value = '';
        setUploadStatus(failed.length ? `Some files failed. Select these to retry: ${failed.join('; ')}` : 'Upload complete.');
        router.reload({ only: ['album'], preserveScroll: true });
    };

    return (
        <AdminLayout user={auth.user}>
            <Head title={`Manage ${album.title}`} />
            <Link href={route('admin.albums.index')} className="text-sm text-[#1B7A4A]">Back to gallery</Link>
            <h1 className="my-6 text-2xl font-normal">{album.title}</h1>
            <form className="mb-8 max-w-xl space-y-4" onSubmit={event => {
                event.preventDefault();
                details.put(route('admin.albums.update', album.id));
            }}>
                <label className="flex-1">Album title
                    <input className="mt-1 w-full rounded-md border-gray-300" value={details.data.title}
                        onChange={event => details.setData('title', event.target.value)} required />
                    {details.errors.title && <span className="text-red-600">{details.errors.title}</span>}
                </label>
                <label className="block">Description
                    <textarea className="mt-1 w-full rounded-md border-gray-300" value={details.data.description}
                        onChange={event => details.setData('description', event.target.value)} />
                </label>
                <label className="block">Event date
                    <input type="date" className="mt-1 block rounded-md border-gray-300" value={details.data.date}
                        onChange={event => details.setData('date', event.target.value)} />
                </label>
                <label className="block">Linked event
                    <select className="mt-1 block w-full rounded-md border-gray-300" value={details.data.event_id} onChange={event => details.setData('event_id', event.target.value)} required><option value="">Choose an event</option>{events.map(event => <option key={event.id} value={event.id}>{event.title}</option>)}</select>
                </label>
                <button disabled={details.processing} className="rounded-md bg-[#1B7A4A] px-4 py-2 text-white">Save</button>
            </form>
            <form className="mb-8 flex flex-wrap items-end gap-3" onSubmit={uploadMedia}>
                <label>Upload photos or video
                    <input ref={fileInput} type="file" multiple accept="image/jpeg,image/png,image/gif,image/webp,image/avif,video/mp4" className="block mt-1" disabled={uploading}
                        onChange={event => { setFiles(Array.from(event.target.files)); setUploadStatus(''); }} required />
                    <span className="block text-xs text-gray-500">Up to 50 photos at a time, or one video. Files are uploaded individually.</span>
                </label>
                <label>Programme section<select disabled={uploading} className="mt-1 block rounded-md border-gray-300" value={programmeItemId} onChange={event => setProgrammeItemId(event.target.value)}><option value="">Other moments</option>{(album.event?.programme_items || []).map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
                <label>Caption for all selected files<input disabled={uploading} className="mt-1 block rounded-md border-gray-300" value={caption} onChange={event => setCaption(event.target.value)} /></label>
                <button disabled={uploading} className="rounded-md bg-[#1B7A4A] px-4 py-2 text-white disabled:opacity-50">{uploading ? 'Uploading…' : 'Upload'}</button>
                {uploadStatus && <p role="status" className="w-full text-sm text-gray-700">{uploadStatus}</p>}
            </form>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {album.media.map(item => <MediaEditor key={item.id} item={item} album={album} programmeItems={album.event?.programme_items || []} remove={remove} />)}
            </div>
        </AdminLayout>
    );
}
