@extends('admin.layout')

@section('title', $category->exists ? 'Edit Category' : 'New Category')

@section('content')
    <div class="page-hero" style="background-image: linear-gradient(120deg, rgba(41,39,34,.74), rgba(41,39,34,.34)), url('{{ asset('images/hero-poster.webp') }}');">
        <div>
            <p class="page-hero__eyebrow">Maison Seghir</p>
            <h1 class="page-hero__title">{{ $category->exists ? 'Edit Category' : 'New Category' }}</h1>
            <p class="page-hero__text">Fill in the category details in all languages.</p>
        </div>
        <a class="btn btn--ghost" href="{{ route('admin.categories.index') }}">Back to list</a>
    </div>

    <div class="card">
        <form method="POST" action="{{ $category->exists ? route('admin.categories.update', $category) : route('admin.categories.store') }}">
            @csrf
            @if($category->exists)
                @method('PUT')
            @endif

            <div class="cols">
                <div class="field">
                    <label for="slug">Slug</label>
                    <input id="slug" type="text" name="slug" value="{{ old('slug', $category->slug) }}" required>
                </div>
                <div class="field">
                    <label for="image">Image path</label>
                    <input id="image" type="text" name="image" value="{{ old('image', $category->image) }}" required>
                </div>
                <div class="field">
                    <label for="sort_order">Sort order</label>
                    <input id="sort_order" type="number" name="sort_order" value="{{ old('sort_order', $category->sort_order ?? 0) }}" min="0">
                </div>
            </div>

            @foreach(['name' => 'Name', 'latin' => 'Latin label', 'description' => 'Description', 'alt' => 'Alt text'] as $field => $label)
                <h2>{{ $label }}</h2>
                <div class="cols">
                    @foreach(['ar' => 'Arabic', 'fr' => 'French', 'en' => 'English', 'es' => 'Spanish'] as $locale => $localeLabel)
                        <div class="field">
                            <label for="{{ $field }}_{{ $locale }}">{{ $localeLabel }}</label>
                            @if($field === 'description')
                                <textarea id="{{ $field }}_{{ $locale }}" name="{{ $field }}[{{ $locale }}]" required>{{ old($field.'.'.$locale, data_get($category, $field.'.'.$locale)) }}</textarea>
                            @else
                                <input id="{{ $field }}_{{ $locale }}" type="text" name="{{ $field }}[{{ $locale }}]" value="{{ old($field.'.'.$locale, data_get($category, $field.'.'.$locale)) }}" required>
                            @endif
                        </div>
                    @endforeach
                </div>
            @endforeach

            <div class="field check" style="margin-top:10px;">
                <input id="is_active" type="checkbox" name="is_active" value="1" @checked(old('is_active', $category->is_active ?? true))>
                <label for="is_active" style="margin:0;">Active</label>
            </div>

            <div class="row" style="margin-top:18px;">
                <button class="btn" type="submit">Save</button>
                <a class="btn btn--ghost" href="{{ route('admin.categories.index') }}">Cancel</a>
            </div>
        </form>
    </div>
@endsection
