@extends('admin.layout')

@section('title', $product->exists ? 'Edit Product' : 'New Product')

@section('content')
    <div class="page-hero" style="background-image: linear-gradient(120deg, rgba(41,39,34,.74), rgba(41,39,34,.34)), url('{{ asset('images/hero-poster.webp') }}');">
        <div>
            <p class="page-hero__eyebrow">Maison Seghir</p>
            <h1 class="page-hero__title">{{ $product->exists ? 'Edit Product' : 'New Product' }}</h1>
            <p class="page-hero__text">Fill in the product details in all languages.</p>
        </div>
        <a class="btn btn--ghost" href="{{ route('admin.products.index') }}">Back to list</a>
    </div>

    <div class="card">
        <form method="POST" action="{{ $product->exists ? route('admin.products.update', $product) : route('admin.products.store') }}">
            @csrf
            @if($product->exists)
                @method('PUT')
            @endif

            <div class="cols">
                <div class="field">
                    <label for="category_id">Category</label>
                    <select id="category_id" name="category_id" required>
                        <option value="">Select category</option>
                        @foreach($categories as $category)
                            <option value="{{ $category->id }}" @selected((string) old('category_id', $product->category_id) === (string) $category->id)>
                                {{ $category->name['en'] ?? $category->slug }}
                            </option>
                        @endforeach
                    </select>
                </div>
                <div class="field">
                    <label for="slug">Slug</label>
                    <input id="slug" type="text" name="slug" value="{{ old('slug', $product->slug) }}" required>
                </div>
                <div class="field">
                    <label for="image">Image path</label>
                    <input id="image" type="text" name="image" value="{{ old('image', $product->image) }}" required>
                </div>
                <div class="field">
                    <label for="sort_order">Sort order</label>
                    <input id="sort_order" type="number" name="sort_order" value="{{ old('sort_order', $product->sort_order ?? 0) }}" min="0">
                </div>
                <div class="field">
                    <label for="price">Price (leave empty for "on request")</label>
                    <input id="price" type="number" step="0.01" name="price" value="{{ old('price', $product->price) }}" min="0">
                </div>
                <div class="field">
                    <label for="currency">Currency</label>
                    <input id="currency" type="text" name="currency" value="{{ old('currency', $product->currency ?? 'MAD') }}" maxlength="3" required>
                </div>
            </div>

            @foreach(['name' => 'Name', 'description' => 'Description', 'materials' => 'Materials', 'alt' => 'Alt text'] as $field => $label)
                <h2>{{ $label }}</h2>
                <div class="cols">
                    @foreach(['ar' => 'Arabic', 'fr' => 'French', 'en' => 'English', 'es' => 'Spanish'] as $locale => $localeLabel)
                        <div class="field">
                            <label for="{{ $field }}_{{ $locale }}">{{ $localeLabel }}</label>
                            @if($field === 'description')
                                <textarea id="{{ $field }}_{{ $locale }}" name="{{ $field }}[{{ $locale }}]" required>{{ old($field.'.'.$locale, data_get($product, $field.'.'.$locale)) }}</textarea>
                            @else
                                <input id="{{ $field }}_{{ $locale }}" type="text" name="{{ $field }}[{{ $locale }}]" value="{{ old($field.'.'.$locale, data_get($product, $field.'.'.$locale)) }}" required>
                            @endif
                        </div>
                    @endforeach
                </div>
            @endforeach

            <div class="row" style="margin-top:10px;">
                <div class="field check">
                    <input id="is_demo" type="checkbox" name="is_demo" value="1" @checked(old('is_demo', $product->is_demo ?? true))>
                    <label for="is_demo" style="margin:0;">Demo product</label>
                </div>
                <div class="field check">
                    <input id="is_active" type="checkbox" name="is_active" value="1" @checked(old('is_active', $product->is_active ?? true))>
                    <label for="is_active" style="margin:0;">Active</label>
                </div>
            </div>

            <div class="row" style="margin-top:18px;">
                <button class="btn" type="submit">Save</button>
                <a class="btn btn--ghost" href="{{ route('admin.products.index') }}">Cancel</a>
            </div>
        </form>
    </div>
@endsection
