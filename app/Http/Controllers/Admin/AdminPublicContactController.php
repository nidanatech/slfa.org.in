<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PublicContact;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminPublicContactController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/PublicContacts/Index', [
            'contacts' => PublicContact::orderBy('category')->orderBy('display_order')->orderBy('id')->get(),
        ]);
    }

    public function store(Request $request)
    {
        PublicContact::create($this->validated($request));
        return back()->with('success', 'Contact added.');
    }

    public function update(Request $request, PublicContact $publicContact)
    {
        $publicContact->update($this->validated($request));
        return back()->with('success', 'Contact updated.');
    }

    public function destroy(PublicContact $publicContact)
    {
        $publicContact->delete();
        return back()->with('success', 'Contact removed.');
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'category' => ['required', Rule::in(['site', 'travel', 'medical'])],
            'country' => ['nullable', Rule::in(['india', 'sri_lanka'])],
            'name' => 'required|string|max:255',
            'person' => 'nullable|string|max:255',
            'address' => 'nullable|string|max:2000',
            'phones' => 'nullable|array|max:50',
            'phones.*' => ['required', 'string', 'max:30', 'regex:/^\+?[0-9][0-9\s().-]{5,28}$/'],
            'whatsapp' => ['nullable', 'string', 'max:30', 'regex:/^\+[1-9][0-9\s().-]{7,28}$/'],
            'email' => 'nullable|email|max:255',
            'website' => 'nullable|url:http,https|max:2048',
            'website_label' => 'nullable|string|max:255',
            'display_order' => 'required|integer|min:0|max:999999',
            'is_visible' => 'required|boolean',
        ]);
        $data['phones'] = array_values($data['phones'] ?? []);
        return $data;
    }
}
