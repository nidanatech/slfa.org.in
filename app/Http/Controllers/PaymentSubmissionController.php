<?php

namespace App\Http\Controllers;

use App\Models\PaymentSubmission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class PaymentSubmissionController extends Controller
{
    public function show() { return Inertia::render('SLFA/Payment'); }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'purpose' => 'required|string|max:255',
            'amount' => 'nullable|numeric|gt:0|max:99999999',
            'reference' => 'nullable|string|max:255',
            'screenshot' => 'nullable|file|image|mimes:jpg,jpeg,png,webp|max:5120',
        ]);
        if (empty($data['reference']) && !$request->hasFile('screenshot')) {
            throw ValidationException::withMessages(['reference' => 'Please enter a payment reference or attach a screenshot.']);
        }
        $path = $request->file('screenshot')?->store('payment-submissions', 'local');
        if ($request->hasFile('screenshot') && !$path) {
            throw ValidationException::withMessages(['screenshot' => 'The screenshot could not be saved. Please try again.']);
        }
        unset($data['screenshot']);
        try { PaymentSubmission::create([...$data, 'screenshot_path' => $path]); }
        catch (\Throwable $e) { if ($path) Storage::disk('local')->delete($path); throw $e; }
        return back()->with('success', 'Your payment details have been sent to SLFA for review.');
    }
}
