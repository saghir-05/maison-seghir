<?php

namespace Tests\Feature\Api;

use Database\Seeders\CatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CatalogApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(CatalogSeeder::class);
    }

    public function test_category_list_returns_localized_catalog_shape(): void
    {
        $response = $this->getJson('/api/v1/categories');

        $response->assertOk()
            ->assertJsonCount(6, 'data')
            ->assertJsonPath('data.0.slug', 'decor')
            ->assertJsonPath('data.0.name.en', 'Décor')
            ->assertJsonPath('data.0.href', '/category/decor')
            ->assertJsonPath('data.0.productsCount', 3);
    }

    public function test_category_detail_returns_its_active_products(): void
    {
        $response = $this->getJson('/api/v1/categories/tableware');

        $response->assertOk()
            ->assertJsonPath('data.slug', 'tableware')
            ->assertJsonCount(4, 'data.products')
            ->assertJsonPath('data.products.0.slug', 'ceramic-set')
            ->assertJsonPath('data.products.0.price', null);
    }

    public function test_product_detail_returns_demo_safe_fields(): void
    {
        $response = $this->getJson('/api/v1/products/ceramic-set');

        $response->assertOk()
            ->assertJsonPath('data.slug', 'ceramic-set')
            ->assertJsonPath('data.categoryId', 'tableware')
            ->assertJsonPath('data.isDemo', true)
            ->assertJsonPath('data.price', null)
            ->assertJsonPath('data.currency', 'MAD');
    }

    public function test_search_returns_latin_and_arabic_matches(): void
    {
        $latin = $this->getJson('/api/v1/search?q=ceramic');

        $latin->assertOk()
            ->assertJsonCount(3, 'data.products')
            ->assertJsonPath('data.products.0.slug', 'ceramic-set');

        $arabicQuery = rawurlencode('فخار');
        $arabic = $this->getJson('/api/v1/search?q='.$arabicQuery);

        $arabic->assertOk()
            ->assertJsonCount(1, 'data.products')
            ->assertJsonPath('data.products.0.slug', 'vase');
    }

    public function test_unknown_slug_returns_404(): void
    {
        $this->getJson('/api/v1/products/does-not-exist')->assertNotFound();
        $this->getJson('/api/v1/categories/does-not-exist')->assertNotFound();
    }
}
