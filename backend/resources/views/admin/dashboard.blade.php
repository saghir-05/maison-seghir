@extends('admin.layout')

@section('title', 'Dashboard')

@section('content')
    <div class="dashboard-hero" style="background-image: linear-gradient(120deg, rgba(41,39,34,.72), rgba(41,39,34,.35)), url('{{ asset('images/hero-poster.webp') }}');">
        <p class="dashboard-hero__eyebrow">Maison Seghir</p>
        <h1 class="dashboard-hero__title">Dashboard</h1>
        <p class="dashboard-hero__text">Manage your categories and products from one place.</p>
    </div>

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
