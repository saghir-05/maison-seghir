@extends('admin.layout')

@section('title', 'Products')

@section('content')
    <div class="page-hero" style="background-image: linear-gradient(120deg, rgba(41,39,34,.74), rgba(41,39,34,.34)), url('{{ asset('images/hero-poster.webp') }}');">
        <div>
            <p class="page-hero__eyebrow">Maison Seghir</p>
            <h1 class="page-hero__title">Products</h1>
            <p class="page-hero__text">Manage the products displayed in the catalog.</p>
        </div>
        <a class="btn" href="{{ route('admin.products.create') }}">New product</a>
    </div>

    <div class="card">
        <table>
            <thead>
            <tr>
                <th>Order</th>
                <th>Slug</th>
                <th>Name (EN)</th>
                <th>Category</th>
                <th>Price</th>
                <th>Demo</th>
                <th>Active</th>
                <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            @forelse($products as $product)
                <tr>
                    <td>{{ $product->sort_order }}</td>
                    <td>{{ $product->slug }}</td>
                    <td>{{ $product->name['en'] ?? '' }}</td>
                    <td>{{ $product->category?->name['en'] ?? '-' }}</td>
                    <td>{{ $product->price !== null ? $product->price.' '.$product->currency : 'On request' }}</td>
                    <td>{{ $product->is_demo ? 'Yes' : 'No' }}</td>
                    <td>{{ $product->is_active ? 'Yes' : 'No' }}</td>
                    <td>
                        <div class="row">
                            <a class="btn btn--ghost" href="{{ route('admin.products.edit', $product) }}">Edit</a>
                            <form method="POST" action="{{ route('admin.products.destroy', $product) }}" onsubmit="return confirm('Delete this product?')">
                                @csrf
                                @method('DELETE')
                                <button class="btn btn--danger" type="submit">Delete</button>
                            </form>
                        </div>
                    </td>
                </tr>
            @empty
                <tr><td colspan="8" class="muted">No products yet.</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>
@endsection
