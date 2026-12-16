<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = Category::query()->withCount('products')->orderBy('sort_order')->get();
        return view('admin.categories.index', compact('categories'));
    }

    public function create()
    {
        return view('admin.categories.form', ['category' => new Category()]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        Category::create($data);
        return redirect()->route('admin.categories.index')->with('status', 'Category created.');
    }

    public function edit(Category $category)
    {
        return view('admin.categories.form', compact('category'));
    }

    public function update(Request $request, Category $category)
    {
        $data = $this->validated($request, $category);
        $category->update($data);
        return redirect()->route('admin.categories.index')->with('status', 'Category updated.');
    }

    public function destroy(Category $category)
    {
        if ($category->products()->exists()) {
            return back()->withErrors(['category' => 'Cannot delete a category that has products.']);
        }

        $category->delete();
        return redirect()->route('admin.categories.index')->with('status', 'Category deleted.');
    }

    private function validated(Request $request, ?Category $category = null): array
    {
        $data = $request->validate([
            'slug' => ['required', 'string', 'max:255', Rule::unique('categories', 'slug')->ignore($category?->id)],
            'name.ar' => ['required', 'string', 'max:255'],
            'name.fr' => ['required', 'string', 'max:255'],
            'name.en' => ['required', 'string', 'max:255'],
            'name.es' => ['required', 'string', 'max:255'],
            'latin.ar' => ['required', 'string', 'max:255'],
            'latin.fr' => ['required', 'string', 'max:255'],
            'latin.en' => ['required', 'string', 'max:255'],
            'latin.es' => ['required', 'string', 'max:255'],
            'description.ar' => ['required', 'string'],
            'description.fr' => ['required', 'string'],
            'description.en' => ['required', 'string'],
            'description.es' => ['required', 'string'],
            'alt.ar' => ['required', 'string', 'max:255'],
            'alt.fr' => ['required', 'string', 'max:255'],
            'alt.en' => ['required', 'string', 'max:255'],
            'alt.es' => ['required', 'string', 'max:255'],
            'image' => ['required', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);
        $data['is_active'] = $request->boolean('is_active');

        return $data;
    }
}
