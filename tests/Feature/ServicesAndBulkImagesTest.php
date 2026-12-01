<?php

namespace Tests\Feature;

use App\Models\Event;
use App\Models\GalleryAlbum;
use App\Models\NewsPost;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ServicesAndBulkImagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_service_pages_have_their_own_routes_and_metadata(): void
    {
        $this->get(route('services.hospital'))->assertOk()->assertSee('Hospital Services in India')->assertInertia(fn (Assert $page) => $page->component('SLFA/HospitalServices'));
        $this->get(route('services.travel'))->assertOk()->assertSee('India and Sri Lanka Travel &amp; Tourism', false)->assertInertia(fn (Assert $page) => $page->component('SLFA/TravelServices'));
        $this->get('/sitemap.xml')->assertSee(route('services.hospital'))->assertSee(route('services.travel'));
    }

    public function test_news_accepts_50_photos_and_rejects_51(): void
    {
        Storage::fake('public');
        $admin = User::factory()->create(['role' => 'admin']);
        $photos = array_map(fn ($i) => UploadedFile::fake()->image("photo-$i.jpg", 2, 2), range(1, 50));
        $this->actingAs($admin)->post(route('admin.news.store'), ['title' => 'Fifty photos', 'body' => 'Story', 'gallery_images' => $photos])->assertSessionHasNoErrors();
        $post = NewsPost::where('title', 'Fifty photos')->firstOrFail();
        $this->assertSame(50, $post->photos()->count());
        $this->assertSame($post->photos()->orderBy('sort_order')->first()->path, $post->cover_image_path);
        $photos[] = UploadedFile::fake()->image('extra.jpg', 2, 2);
        $this->post(route('admin.news.store'), ['title' => 'Too many', 'body' => 'Story', 'gallery_images' => $photos])->assertSessionHasErrors('gallery_images');
    }

    public function test_individual_photo_uploads_are_authorised_and_attach_to_the_right_content(): void
    {
        Storage::fake('public');
        $admin = User::factory()->create(['role' => 'admin']);
        $post = NewsPost::create(['title' => 'News', 'body' => 'Story']);
        $event = Event::create(['title' => 'Gathering', 'event_type' => 'Other', 'start_at' => now()->addDay()]);
        $programme = $event->programmeItems()->create(['time' => '18:30', 'title' => 'Arrivals', 'sort_order' => 0]);
        $album = GalleryAlbum::create(['event_id' => $event->id, 'title' => 'Moments']);
        $this->postJson(route('admin.news.photos.store', $post), [])->assertUnauthorized();
        $this->actingAs($admin)->postJson(route('admin.news.photos.store', $post), ['file' => UploadedFile::fake()->image('news.jpg')])->assertCreated();
        $this->assertSame(1, $post->photos()->count());
        for ($index = 2; $index <= 50; $index++) {
            $this->postJson(route('admin.news.photos.store', $post), ['file' => UploadedFile::fake()->image("news-$index.jpg", 2, 2)])->assertCreated();
        }
        $this->assertSame(50, $post->photos()->count());
        $this->assertSame(range(1, 50), $post->photos()->pluck('sort_order')->all());
        $this->postJson(route('admin.albums.upload', $album), ['file' => UploadedFile::fake()->image('event.jpg'), 'programme_item_id' => $programme->id])->assertCreated();
        $this->assertDatabaseHas('gallery_media', ['album_id' => $album->id, 'programme_item_id' => $programme->id]);
        for ($index = 2; $index <= 50; $index++) {
            $this->postJson(route('admin.albums.upload', $album), ['file' => UploadedFile::fake()->image("event-$index.jpg", 2, 2), 'programme_item_id' => $programme->id])->assertCreated();
        }
        $this->assertSame(50, $album->media()->count());
        $this->assertSame(range(1, 50), $album->media()->pluck('sort_order')->all());
    }

    public function test_news_can_be_saved_before_the_individual_photo_uploads(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $response = $this->actingAs($admin)->postJson(route('admin.news.store'), ['title' => 'Batch story', 'body' => 'Story']);
        $response->assertCreated()->assertJsonStructure(['id']);
        $post = NewsPost::findOrFail($response->json('id'));
        $this->putJson(route('admin.news.update', $post), ['title' => 'Updated story', 'body' => 'Story'])->assertOk()->assertJson(['id' => $post->id]);
    }
}
