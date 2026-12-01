import { useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';

export function useNewsSave({ data, setData, setError, clearErrors, initialId = null }) {
    const savedId = useRef(initialId);
    const [busy, setBusy] = useState(false);
    const [progress, setProgress] = useState('');
    const submit = async event => {
        event.preventDefault();
        if (busy) return;
        if (data.gallery_images.length > 50) { setError('gallery_images', 'Choose no more than 50 images at a time.'); return; }
        clearErrors();
        setBusy(true);
        try {
            const form = new FormData();
            Object.entries(data).forEach(([key, value]) => {
                if (key !== 'gallery_images' && key !== '_method' && value !== null) form.append(key, value);
            });
            if (savedId.current) form.append('_method', 'put');
            const result = await axios.post(savedId.current ? route('admin.news.update', savedId.current) : route('admin.news.store'), form, { headers: { Accept: 'application/json' } });
            savedId.current = result.data.id;
            const failed = [];
            for (const [index, file] of data.gallery_images.entries()) {
                setProgress(`Uploading ${index + 1} of ${data.gallery_images.length}…`);
                const photo = new FormData();
                photo.append('file', file);
                try { await axios.post(route('admin.news.photos.store', savedId.current), photo, { headers: { Accept: 'application/json' } }); }
                catch { failed.push(file); }
            }
            if (failed.length) {
                setData(previous => ({ ...previous, gallery_images: failed, cover_image: null, og_image: null }));
                setError('gallery_images', `The post was saved, but ${failed.length} image(s) failed: ${failed.map(file => file.name).join(', ')}. Press Save to retry only those images.`);
                setProgress('');
            } else router.visit(route('admin.news.index'));
        } catch (error) {
            const errors = error.response?.data?.errors;
            if (errors) Object.entries(errors).forEach(([key, messages]) => setError(key, messages[0]));
            else setError('gallery_images', 'The post could not be saved. Check the connection and try again.');
            setProgress('');
        } finally { setBusy(false); }
    };
    return { submit, busy, progress };
}
