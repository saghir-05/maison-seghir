<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function __invoke(Request $request)
    {
        $query = trim((string) $request->query('q', ''));
        if ($query === '') {
            return response()->json(['data' => ['products' => [], 'categories' => []]]);
        }

        $needle = $this->normalize($query);

        $products = Product::query()
            ->where('is_active', true)
            ->with('category')
            ->orderBy('sort_order')
            ->get()
            ->filter(function (Product $product) use ($needle) {
                $category = $product->category;
                $haystacks = [
                    ...$this->localizedValues($product->name),
                    ...$this->localizedValues($product->description),
                    ...$this->localizedValues($product->materials),
                    ...($category ? $this->localizedValues($category->name) : []),
                ];

                foreach ($haystacks as $value) {
                    if (str_contains($this->normalize($value), $needle)) {
                        return true;
                    }
                }

                return false;
            })
            ->take(8)
            ->values();

        $categories = Category::query()
            ->where('is_active', true)
            ->withCount(['products' => fn ($q) => $q->where('is_active', true)])
            ->orderBy('sort_order')
            ->get()
            ->filter(function (Category $category) use ($needle) {
                $haystacks = [
                    ...$this->localizedValues($category->name),
                    ...$this->localizedValues($category->description),
                    ...$this->localizedValues($category->latin),
                ];

                foreach ($haystacks as $value) {
                    if (str_contains($this->normalize($value), $needle)) {
                        return true;
                    }
                }

                return false;
            })
            ->take(6)
            ->values();

        return response()->json([
            'data' => [
                'products' => ProductResource::collection($products)->resolve(),
                'categories' => CategoryResource::collection($categories)->resolve(),
            ],
        ]);
    }

    private function localizedValues(mixed $value): array
    {
        if (! is_array($value)) {
            return [is_string($value) ? $value : ''];
        }

        return array_values(array_filter($value, fn ($v) => is_string($v)));
    }

    private function normalize(string $value): string
    {
        $value = mb_strtolower($value);
        $value = preg_replace('/[\x{064B}-\x{065F}\x{0670}]/u', '', $value) ?? $value;
        $value = strtr($value, [
            'أ' => 'ا', 'إ' => 'ا', 'آ' => 'ا', 'ة' => 'ه', 'ى' => 'ي',
        ]);
        if (class_exists(\Normalizer::class)) {
            $normalized = \Normalizer::normalize($value, \Normalizer::FORM_D);
            if (is_string($normalized)) {
                $value = preg_replace('/\p{Mn}+/u', '', $normalized) ?? $value;
            }
        }

        return trim($value);
    }
}
