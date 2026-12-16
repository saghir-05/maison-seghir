@extends('admin.layout')

@section('title', 'Categories')

@section('content')
    <div class="row" style="justify-content:space-between; margin-bottom:16px;">
        <h1>Categories</h1>
        <a class="btn" href="{{ route('admin.categories.create') }}">New category</a>
    </div>

    <div class="card">
        <table>
            <thead>
            <tr>
                <th>Order</th>
                <th>Slug</th>
                <th>Name (EN)</th>
                <th>Products</th>
                <th>Active</th>
                <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            @forelse($categories as $category)
                <tr>
                    <td>{{ $category->sort_order }}</td>
                    <td>{{ $category->slug }}</td>
                    <td>{{ $category->name['en'] ?? '' }}</td>
                    <td>{{ $category->products_count }}</td>
                    <td>{{ $category->is_active ? 'Yes' : 'No' }}</td>
                    <td>
                        <div class="row">
                            <a class="btn btn--ghost" href="{{ route('admin.categories.edit', $category) }}">Edit</a>
                            <form method="POST" action="{{ route('admin.categories.destroy', $category) }}" onsubmit="return confirm('Delete this category?')">
                                @csrf
                                @method('DELETE')
                                <button class="btn btn--danger" type="submit">Delete</button>
                            </form>
                        </div>
                    </td>
                </tr>
            @empty
                <tr><td colspan="6" class="muted">No categories yet.</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>
@endsection
