<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\PaymentSubmission;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminPaymentController extends Controller
{
    public function index(Request $request)
    {
        $query = Payment::with('member')->latest();

        if ($request->filled('purpose')) {
            $query->where('purpose', $request->purpose);
        }
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        return Inertia::render('Admin/Payments/Index', [
            'payments' => $query->paginate(20)->withQueryString(),
            'submissions' => PaymentSubmission::latest()->paginate(20, ['id', 'name', 'email', 'purpose', 'amount', 'reference', 'screenshot_path', 'status', 'created_at'], 'submissions_page')->withQueryString()->through(fn ($item) => [...$item->only(['id', 'name', 'email', 'purpose', 'amount', 'reference', 'status', 'created_at']), 'has_screenshot' => (bool) $item->screenshot_path]),
            'filters' => $request->only(['purpose', 'status']),
        ]);
    }
    public function screenshot(PaymentSubmission $submission)
    {
        abort_unless($submission->screenshot_path && Storage::disk('local')->exists($submission->screenshot_path), 404);
        return Storage::disk('local')->download($submission->screenshot_path, 'payment-screenshot.'.pathinfo($submission->screenshot_path, PATHINFO_EXTENSION));
    }

    public function updateSubmission(Request $request, PaymentSubmission $submission)
    {
        $data = $request->validate(['status' => ['required', Rule::in(['pending', 'confirmed', 'rejected'])]]);
        $submission->update($data);
        return back()->with('success', 'Payment submission updated.');
    }
}
