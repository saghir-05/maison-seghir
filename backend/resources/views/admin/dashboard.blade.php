@extends('admin.layout')

@section('title', 'Dashboard')

@section('content')
    <h1>Dashboard</h1>
    <div class="grid stats">
        <div class="card stat"><span class="muted">Categories</span><strong>{{ $categoriesCount }}</strong></div>
        <div class="card stat"><span class="muted">Products</span><strong>{{ $productsCount }}</strong></div>
        <div class="card stat"><span class="muted">Active products</span><strong>{{ $activeProductsCount }}</strong></div>
        <div class="card stat"><span class="muted">Demo products</span><strong>{{ $demoProductsCount }}</strong></div>
    </div>
    <div class="row">
        <a class="btn" href="{{ route('admin.products.create') }}">New product</a>
        <a class="btn btn--ghost" href="{{ route('admin.categories.create') }}">New category</a>
    </div>
@endsection
