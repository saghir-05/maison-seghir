<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::query()->with('category')->orderBy('sort_order')->get();
        return view('admin.products.index', compact('products'));
    }

    public function create()
    {
        return view('admin.products.form', [
            'product' => new Product(['currency' => 'MAD', 'is_demo' => true, 'is_active' => true]),
            'categories' => Category::query()->orderBy('sort_order')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        Product::create($data);
        return redirect()->route('admin.products.index')->with('status', 'Product created.');
    }

    public function edit(Product $product)
    {
        return view('admin.products.form', [
            'product' => $product,
            'categories' => Category::query()->orderBy('sort_order')->get(),
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $data = $this->validated($request, $product);
        $product->update($data);
        return redirect()->route('admin.products.index')->with('status', 'Product updated.');
    }

    public function destroy(Product $product)
    {
        $product->delete();
        return redirect()->route('admin.products.index')->with('status', 'Product deleted.');
    }

    private function validated(Request $request, ?Product $product = null): array
    {
        $data = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'slug' => ['required', 'string', 'max:255', Rule::unique('products', 'slug')->ignore($product?->id)],
            'name.ar' => ['required', 'string', 'max:255'],
            'name.fr' => ['required', 'string', 'max:255'],
            'name.en' => ['required', 'string', 'max:255'],
            'name.es' => ['required', 'string', 'max:255'],
            'description.ar' => ['required', 'string'],
            'description.fr' => ['required', 'string'],
            'description.en' => ['required', 'string'],
            'description.es' => ['required', 'string'],
            'materials.ar' => ['required', 'string', 'max:255'],
            'materials.fr' => ['required', 'string', 'max:255'],
            'materials.en' => ['required', 'string', 'max:255'],
            'materials.es' => ['required', 'string', 'max:255'],
            'alt.ar' => ['required', 'string', 'max:255'],
            'alt.fr' => ['required', 'string', 'max:255'],
            'alt.en' => ['required', 'string', 'max:255'],
            'alt.es' => ['required', 'string', 'max:255'],
            'image' => ['required', 'string', 'max:255'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'currency' => ['required', 'string', 'size:3'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'is_demo' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);
        $data['price'] = $data['price'] !== null && $data['price'] !== '' ? $data['price'] : null;
        $data['is_demo'] = $request->boolean('is_demo');
        $data['is_active'] = $request->boolean('is_active');
        $data['currency'] = strtoupper($data['currency']);

        return $data;
    }
}
