<?php

namespace Tests\Feature;

use App\Models\PublicContact;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicContactManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_existing_contacts_are_available_to_public_pages(): void
    {
        $this->get(route('contact'))->assertOk()->assertInertia(fn (Assert $page) => $page
            ->where('publicContacts.site.0.email', 'info@slfa.org.in')
            ->where('publicContacts.site.0.phones.0', '+91 98840 88808'));
        $this->get(route('services.hospital'))->assertOk()->assertInertia(fn (Assert $page) => $page
            ->where('publicContacts.medical.0.name', 'Sadanandha Prakash'));
        $this->get(route('services.travel'))->assertOk()->assertInertia(fn (Assert $page) => $page
            ->has('publicContacts.travel', 4)
            ->where('publicContacts.travel.2.email', 'srinivasan.c@goed.in'));
    }

    public function test_only_admin_can_manage_contacts(): void
    {
        $this->get(route('admin.public-contacts.index'))->assertRedirect(route('login'));
        $member = User::factory()->create(['role' => 'member']);
        $contact = PublicContact::where('category', 'site')->firstOrFail();
        $this->actingAs($member)->get(route('admin.public-contacts.index'))->assertForbidden();
        $this->post(route('admin.public-contacts.store'), [])->assertForbidden();
        $this->put(route('admin.public-contacts.update', $contact), [])->assertForbidden();
        $this->delete(route('admin.public-contacts.destroy', $contact))->assertForbidden();
        $admin = User::factory()->create(['role' => 'admin']);
        $this->actingAs($admin)->get(route('admin.public-contacts.index'))->assertOk();
    }

    public function test_admin_can_add_edit_hide_reorder_and_remove_contacts(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $values = [
            'category' => 'travel', 'name' => 'Another provider', 'person' => 'Example person',
            'address' => "First line\nSecond line", 'phones' => ['+91 98765 43210', '+94 11 234 5678'],
            'whatsapp' => '+91 98765 43210', 'email' => 'travel@example.com',
            'website' => 'https://example.com', 'website_label' => 'Visit website',
            'display_order' => 0, 'is_visible' => true,
        ];
        $this->actingAs($admin)->post(route('admin.public-contacts.store'), $values)->assertRedirect()->assertSessionHasNoErrors();
        $contact = PublicContact::where('name', 'Another provider')->firstOrFail();
        $this->get(route('services.travel'))->assertInertia(fn (Assert $page) => $page
            ->where('publicContacts.travel.0.name', 'Another provider')
            ->where('publicContacts.travel.0.phones.1', '+94 11 234 5678'));
        $this->put(route('admin.public-contacts.update', $contact), array_replace($values, ['category' => 'medical', 'name' => 'Updated provider', 'display_order' => 42, 'is_visible' => false]))->assertRedirect()->assertSessionHasNoErrors();
        $this->assertDatabaseHas('public_contacts', ['id' => $contact->id, 'category' => 'medical', 'name' => 'Updated provider', 'is_visible' => false]);
        $this->get(route('services.hospital'))->assertInertia(fn (Assert $page) => $page->has('publicContacts.medical', 1));
        $this->delete(route('admin.public-contacts.destroy', $contact))->assertRedirect();
        $this->assertDatabaseMissing('public_contacts', ['id' => $contact->id]);
    }

    public function test_contact_validation_rejects_unsafe_links_and_invalid_data(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $this->actingAs($admin)->post(route('admin.public-contacts.store'), [
            'category' => 'other', 'name' => '', 'phones' => ['abc'], 'whatsapp' => '123',
            'email' => 'not-an-email', 'website' => 'javascript:alert(1)', 'display_order' => -1, 'is_visible' => true,
        ])->assertSessionHasErrors(['category', 'name', 'phones.0', 'whatsapp', 'email', 'website', 'display_order']);
    }

    public function test_visible_site_contacts_and_social_metadata_follow_admin_changes(): void
    {
        $this->get(route('home'))->assertSee('www.facebook.com');
        $contact = PublicContact::where('category', 'site')->firstOrFail();
        $contact->update(['is_visible' => false]);
        PublicContact::create(['category' => 'site', 'name' => 'General enquiries', 'email' => 'new@example.com', 'phones' => ['+91 98765 43210'], 'display_order' => 1, 'is_visible' => true]);
        PublicContact::create(['category' => 'site', 'name' => 'Second office', 'email' => 'office@example.com', 'display_order' => 2, 'is_visible' => true]);
        $this->get(route('contact'))->assertOk()->assertDontSee('www.facebook.com')->assertInertia(fn (Assert $page) => $page
            ->has('publicContacts.site', 2)
            ->where('publicContacts.site.0.email', 'new@example.com')
            ->where('publicContacts.site.1.email', 'office@example.com'));
    }
}
