<?php

namespace Tests\Feature;

use App\Models\PaymentSubmission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PaymentSubmissionTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_can_submit_a_reference_or_a_screenshot_but_not_neither(): void
    {
        Storage::fake('local');
        $data = ['name' => 'Example Person', 'email' => 'person@example.com', 'purpose' => 'Event'];
        $this->post(route('payment.submit'), $data)->assertSessionHasErrors('reference');
        $this->post(route('payment.submit'), [...$data, 'reference' => 'TX123'])->assertSessionHasNoErrors();
        $this->post(route('payment.submit'), [...$data, 'screenshot' => UploadedFile::fake()->image('receipt.png')])->assertSessionHasNoErrors();
        $this->assertDatabaseHas('payment_submissions', ['reference' => 'TX123', 'status' => 'pending']);
        $submission = PaymentSubmission::whereNotNull('screenshot_path')->firstOrFail();
        Storage::disk('local')->assertExists($submission->screenshot_path);
        $this->get(route('admin.payment-submissions.screenshot', $submission))->assertRedirect(route('login'));
        $this->actingAs(User::factory()->create(['role' => 'member']))->get(route('admin.payment-submissions.screenshot', $submission))->assertForbidden();
        $this->actingAs(User::factory()->create(['role' => 'admin']))->get(route('admin.payment-submissions.screenshot', $submission))->assertOk();
        $this->patch(route('admin.payment-submissions.update', $submission), ['status' => 'confirmed'])->assertSessionHasNoErrors();
        $this->assertDatabaseHas('payment_submissions', ['id' => $submission->id, 'status' => 'confirmed']);
    }
}
