export default function YouTubeUrlField({ value, onChange, error }) {
    return <label className="block text-sm font-medium text-gray-700">YouTube video link (optional)
        <input type="url" name="youtube_url" maxLength={2048} value={value} onChange={event => onChange(event.target.value)} placeholder="https://www.youtube.com/watch?v=…" className="mt-1 block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-[#1B7A4A] focus:ring-[#1B7A4A]" />
        <span className="mt-1 block text-xs font-normal text-gray-600">Paste a YouTube watch, share, Shorts or live video link. Leave blank to remove it.</span>
        {error && <span className="mt-1 block text-sm text-red-700">{error}</span>}
    </label>;
}
